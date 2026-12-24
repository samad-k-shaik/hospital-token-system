"""Shared SQLAlchemy engine, declarative base, and database-session dependency.

What goes here:
- engine = create_engine(settings.database_url)
- SessionLocal = sessionmaker(bind=engine)
- class Base(DeclarativeBase): every module's models.py inherits from this
- def get_db(): FastAPI dependency that yields a session and always closes it

Tables are NOT defined here: each module defines its own in models.py.
"""

from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.core.config import settings


connect_args = {"check_same_thread": False} if settings.database_url.startswith("sqlite") else {}
engine = create_engine(settings.database_url, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
