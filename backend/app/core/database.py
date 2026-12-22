"""Database connection.  Issue: BE-1 (#3), DB-1 (#1)

What goes here:
- engine = create_engine(settings.database_url)
- SessionLocal = sessionmaker(bind=engine)
- class Base(DeclarativeBase): every module's models.py inherits from this
- def get_db(): FastAPI dependency that yields a session and always closes it

Tables are NOT defined here: each module defines its own in models.py.
"""
