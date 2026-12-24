"""Doctor business rules; every staff operation is scoped to one hospital."""
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from . import repository
from app.modules.hospitals import repository as hospital_repository
def add_doctor(db, hospital_ref, data):
    if repository.count_by_hospital(db, hospital_ref) >= 5: raise HTTPException(status_code=409, detail="A hospital can have at most 5 doctors")
    doctor=repository.create(db,hospital_ref,data.model_dump()); db.commit(); db.refresh(doctor); return doctor
def list_doctors_for_hospital(db, hospital_ref): return repository.list_by_hospital(db,hospital_ref)
def get_doctor(db, hospital_ref, doctor_id=None):
    if doctor_id is None:
        doctor_id, hospital_ref = hospital_ref, None
    return repository.get_for_hospital(db,hospital_ref,doctor_id) if hospital_ref is not None else db.get(__import__("app.modules.doctors.models", fromlist=["Doctor"]).Doctor, doctor_id)
def update_doctor(db, hospital_ref, doctor_id, data):
    doctor=repository.get_for_hospital(db,hospital_ref,doctor_id)
    if doctor is None: raise HTTPException(status_code=404, detail="Doctor not found")
    doctor=repository.update(db,doctor,data.model_dump(exclude_unset=True)); db.commit(); db.refresh(doctor); return doctor
def list_public_hospitals(db):
    hospitals=[]
    for hospital in hospital_repository.list_all(db):
        if repository.count_by_hospital(db,hospital.id) >= 3: hospitals.append(hospital)
    return hospitals
