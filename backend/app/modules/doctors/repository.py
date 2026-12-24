"""Hospital-filtered database queries for doctors."""
from sqlalchemy import func, select
from sqlalchemy.orm import Session
from .models import Doctor
def create(db, hospital_ref, data): doctor=Doctor(hospital_ref=hospital_ref, **data); db.add(doctor); db.flush(); return doctor
def list_by_hospital(db: Session, hospital_ref: int): return list(db.scalars(select(Doctor).where(Doctor.hospital_ref == hospital_ref).order_by(Doctor.name)))
def get_for_hospital(db: Session, hospital_ref: int, doctor_id: int): return db.scalar(select(Doctor).where(Doctor.hospital_ref == hospital_ref, Doctor.id == doctor_id))
def count_by_hospital(db: Session, hospital_ref: int): return db.scalar(select(func.count()).select_from(Doctor).where(Doctor.hospital_ref == hospital_ref)) or 0
def update(db, doctor, data):
    for key, value in data.items(): setattr(doctor, key, value)
    db.flush(); return doctor
