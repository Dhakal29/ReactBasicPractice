"""SQLite connection and database sessions for the FastAPI backend."""

from collections.abc import Generator
from pathlib import Path

from sqlmodel import Session, SQLModel, create_engine


# Keep the database next to this file, regardless of the working directory.
DATABASE_PATH = Path(__file__).resolve().parent / "database.db"
DATABASE_URL = f"sqlite:///{DATABASE_PATH}"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},
)


def create_db_and_tables() -> None:
    """Create missing tables after importing the application's table models."""
    SQLModel.metadata.create_all(engine)


def get_session() -> Generator[Session, None, None]:
    """Provide a session for one request and close it when the request ends."""
    with Session(engine) as session:
        yield session
