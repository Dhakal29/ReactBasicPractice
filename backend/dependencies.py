from datetime import datetime, timezone
from typing import Annotated

from fastapi import Cookie, Depends, HTTPException
from sqlmodel import Session, select

from database import get_session
from models import LoginSession, User
from security import hash_session_token

SessionDep = Annotated[Session, Depends(get_session)]


def get_current_user(
    session: SessionDep,
    session_token: Annotated[str | None, Cookie()] = None,
) -> User:
    if session_token:
        login_session = session.exec(
            select(LoginSession).where(
                LoginSession.token_hash == hash_session_token(session_token),
                LoginSession.expires_at > datetime.now(timezone.utc),
            )
        ).first()
        if login_session:
            user = session.get(User, login_session.user_id)
            if user:
                return user
    raise HTTPException(status_code=401, detail="Please sign in to view your profile.")


CurrentUser = Annotated[User, Depends(get_current_user)]
