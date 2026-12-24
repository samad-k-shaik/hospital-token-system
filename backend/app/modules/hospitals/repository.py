"""Database queries for the hospitals table."""
from sqlalchemy import select
from sqlalchemy.orm import Session
from .models import Hospital

def create(db: Session, data: dict, hospital_id: str) -> Hospital:
    hospital = Hospital(**data, hospital_id=hospital_id)
    db.add(hospital); db.flush(); return hospital
def get_by_code(db: Session, hospital_id: str) -> Hospital | None:
    return db.scalar(select(Hospital).where(Hospital.hospital_id == hospital_id))
def get_by_id(db: Session, id: int) -> Hospital | None: return db.get(Hospital, id)
def list_all(db: Session) -> list[Hospital]: return list(db.scalars(select(Hospital).order_by(Hospital.name)))
