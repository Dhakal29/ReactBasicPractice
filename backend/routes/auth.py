from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.exc import IntegrityError
from sqlmodel import Session, select

from database import get_session
from models import User
from schemas import SignupRequest, UserResponse , LoginRequest
from security import hash_password , verify_password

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
def login(data: LoginRequest, session: SessionDep):
    email = str(data.email).lower()
    user = session.exec(select(User).where(User.email == email)).first()
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    return user