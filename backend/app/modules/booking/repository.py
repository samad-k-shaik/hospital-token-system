"""Database queries for public token availability."""
from datetime import date
from sqlalchemy import func, select
from sqlalchemy.orm import Session
from .models import Patient, Token
from app.modules.doctors.models import Doctor
def booked_count(db:Session, doctor_id:int, token_date:date)->int:
    return db.scalar(select(func.count()).select_from(Token).where(Token.doctor_ref==doctor_id,Token.token_date==token_date,Token.status=="booked")) or 0
def next_token_number(db:Session, doctor_id:int, token_date:date)->int:
    value=db.scalar(select(func.max(Token.token_number)).where(Token.doctor_ref==doctor_id,Token.token_date==token_date))
    return (value or 0)+1
def create_patient_and_token(db, hospital_ref, doctor_ref, patient_data, token_date):
    patient=Patient(**patient_data); db.add(patient); db.flush()
    token=Token(hospital_ref=hospital_ref,doctor_ref=doctor_ref,patient_ref=patient.id,token_date=token_date,token_number=next_token_number(db,doctor_ref,token_date),status="booked")
    db.add(token); db.flush(); return token
def summary_for_hospital(db, hospital_ref, token_date):
    rows=db.execute(select(Doctor.id,Doctor.name,func.count(Token.id).filter(Token.status=="booked"),func.count(Token.id).filter(Token.status=="done"),func.count(Token.id).filter(Token.status=="cancelled")).outerjoin(Token,(Token.doctor_ref==Doctor.id)&(Token.token_date==token_date)&(Token.hospital_ref==hospital_ref)).where(Doctor.hospital_ref==hospital_ref).group_by(Doctor.id,Doctor.name)).all()
    return rows
def list_for_doctor(db,hospital_ref,doctor_id,token_date):
    return list(db.scalars(select(Token).where(Token.hospital_ref==hospital_ref,Token.doctor_ref==doctor_id,Token.token_date==token_date).order_by(Token.token_number)))
def get_token_for_hospital(db,hospital_ref,token_id): return db.scalar(select(Token).where(Token.hospital_ref==hospital_ref,Token.id==token_id))
def get_public_token(db, token_id, cancellation_code):
    return db.scalar(select(Token).where(Token.id==token_id, Token.cancellation_code==cancellation_code))
def patient_for_token(db, token): return db.get(Patient, token.patient_ref)
