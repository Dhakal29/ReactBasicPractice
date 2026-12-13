from typing import Annotated
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Cookie, Depends, HTTPException, Response
from sqlalchemy.exc import IntegrityError
from sqlmodel import Session, select

from database import get_session
from models import LoginSession, User
from schemas import SignupRequest, UserResponse , LoginRequest
from security import hash_password , verify_password
from security import COOKIE_SECURE, SESSION_SECONDS, create_session_token, hash_session_token

router = APIRouter(prefix="/auth", tags=["Authentication"])
SessionDep = Annotated[Session, Depends(get_session)]


@router.post("/signup", response_model=UserResponse, status_code=201)
def signup(data: SignupRequest, session: SessionDep):
    email = str(data.email).lower()
    existing_user = session.exec(select(User).where(User.email == email)).first()
    if existing_user:
        raise HTTPException(status_code=409, detail="An account with this email already exists.")

    user = User(
        name=data.name,
        email=email,
        password_hash=hash_password(data.password),
    )
    session.add(user)
    try:
        session.commit()
    except IntegrityError:
        session.rollback()
        raise HTTPException(status_code=409, detail="An account with this email already exists.")

    session.refresh(user)
    return user

@router.post("/login", response_model=UserResponse)
def login(
    data: LoginRequest,
    session: SessionDep,
    response: Response,
    session_token: Annotated[str | None, Cookie()] = None,
):
    email = str(data.email).lower()
    user = session.exec(select(User).where(User.email == email)).first()
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    if session_token:
        old_session = session.exec(
            select(LoginSession).where(LoginSession.token_hash == hash_session_token(session_token))
        ).first()
        if old_session:
            session.delete(old_session)

    token = create_session_token()
    session.add(LoginSession(
        user_id=user.id,
        token_hash=hash_session_token(token),
        expires_at=datetime.now(timezone.utc) + timedelta(seconds=SESSION_SECONDS),
    ))
    session.commit()
    response.set_cookie(
        key="session_token", value=token, httponly=True,
        secure=COOKIE_SECURE, samesite="lax", max_age=SESSION_SECONDS, path="/",
    )
    return user


@router.post("/logout", status_code=204)
def logout(session: SessionDep, session_token: Annotated[str | None, Cookie()] = None):
    if session_token:
        login_session = session.exec(
            select(LoginSession).where(LoginSession.token_hash == hash_session_token(session_token))
        ).first()
        if login_session:
            session.delete(login_session)
            session.commit()
    response = Response(status_code=204)
    response.delete_cookie("session_token", path="/", httponly=True, secure=COOKIE_SECURE, samesite="lax")
    return response
