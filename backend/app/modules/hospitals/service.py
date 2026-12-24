"""Hospital business rules, including private ID generation."""
import secrets
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from . import repository
from .schemas import HospitalCreate
from app.core.security import hash_password
from app.modules.auth import repository as staff_repository

ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
def generate_hospital_id() -> str: return "HSP-" + "".join(secrets.choice(ALPHABET) for _ in range(6))
def register_hospital(db: Session, data: HospitalCreate):
    for _ in range(5):
        hospital_id = generate_hospital_id()
        if repository.get_by_code(db, hospital_id) is not None: continue
        try:
            hospital = repository.create(db, data.model_dump(), hospital_id); db.commit(); db.refresh(hospital); return hospital
        except IntegrityError: db.rollback()
    raise RuntimeError("could not create a unique Hospital ID")

def register_hospital_with_staff(db: Session, data):
    if staff_repository.get_by_email(db, data.email):
        from fastapi import HTTPException
        raise HTTPException(409, "Email is already registered")
    for _ in range(5):
        hospital_id = generate_hospital_id()
        if repository.get_by_code(db, hospital_id) is not None: continue
        try:
            hospital = repository.create(db, {"name": data.name, "city": data.city, "phone": data.phone}, hospital_id)
            staff_repository.create(db, hospital.id, data.email, hash_password(data.password))
            db.commit(); db.refresh(hospital); return hospital
        except IntegrityError:
            db.rollback()
    raise RuntimeError("could not create a unique Hospital ID")
def find_by_code(db: Session, hospital_id: str): return repository.get_by_code(db, hospital_id)
def get_hospital_by_id(db: Session, id: int): return repository.get_by_id(db, id)
