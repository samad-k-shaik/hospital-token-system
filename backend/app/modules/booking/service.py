"""Public doctor availability rules for booking."""
from datetime import date, datetime
import secrets
from zoneinfo import ZoneInfo
from app.modules.doctors import service as doctor_service
from app.modules.hospitals import service as hospital_service
from . import repository
from .schemas import PublicDoctor
from .schemas import BookingCreate, BookingOut
from app.modules.doctors.models import Doctor
from app.modules.hospitals.models import Hospital
from fastapi import HTTPException
def list_public_doctors(db, hospital_id:int):
    now=datetime.now(ZoneInfo("Asia/Kolkata")); today=now.date(); result=[]
    for doctor in doctor_service.list_doctors_for_hospital(db,hospital_id):
        booked=repository.booked_count(db,doctor.id,today); left=max(doctor.daily_token_limit-booked,0)
        open_now=doctor.is_available and doctor.available_from <= now.time().replace(tzinfo=None) <= doctor.available_to and left>0
        reason=None if open_now else ("Doctor unavailable" if not doctor.is_available else "No tokens left" if left==0 else "Booking is closed")
        result.append(PublicDoctor.model_validate({**doctor.__dict__,"booking_open":open_now,"tokens_left":left,"closed_reason":reason}))
    return result

def book_token(db, hospital_id: int, data: BookingCreate):
    doctor = doctor_service.get_doctor(db, hospital_id, data.doctor_id)
    if doctor is None: raise HTTPException(status_code=404, detail="Doctor not found")
    now = datetime.now(ZoneInfo("Asia/Kolkata")); today = now.date()
    booked = repository.booked_count(db, doctor.id, today)
    if not doctor.is_available or not (doctor.available_from <= now.time().replace(tzinfo=None) <= doctor.available_to):
        raise HTTPException(status_code=409, detail="Doctor is not accepting bookings")
    if booked >= doctor.daily_token_limit: raise HTTPException(status_code=409, detail="Doctor has no tokens left")
    try:
        token = repository.create_patient_and_token(db, hospital_id, doctor.id, {"name":data.patient_name,"phone":data.phone,"age":data.age}, today)
        token.cancellation_code = secrets.token_urlsafe(12)
        db.commit(); return BookingOut(token_id=token.id,token_number=token.token_number,hospital_name=hospital_service.get_hospital_by_id(db,hospital_id).name,doctor_name=doctor.name,token_date=str(today),cancellation_code=token.cancellation_code)
    except Exception:
        db.rollback(); raise

def hospital_summary(db, hospital_ref, token_date=None):
    token_date=token_date or datetime.now(ZoneInfo("Asia/Kolkata")).date(); result=[]
    for doctor_id,name,booked,done,cancelled in repository.summary_for_hospital(db,hospital_ref,token_date):
        doctor=doctor_service.get_doctor(db,hospital_ref,doctor_id)
        result.append({"doctor_id":doctor_id,"doctor_name":name,"booked":booked,"done":done,"cancelled":cancelled,"remaining":max(doctor.daily_token_limit-booked-done,0)})
    return result
def doctor_tokens(db,hospital_ref,doctor_id,token_date=None):
    token_date=token_date or datetime.now(ZoneInfo("Asia/Kolkata")).date(); result=[]
    for token in repository.list_for_doctor(db,hospital_ref,doctor_id,token_date):
        patient=repository.patient_for_token(db,token); result.append({"id":token.id,"token_number":token.token_number,"patient_name":patient.name,"phone":patient.phone,"created_at":str(token.created_at),"status":token.status})
    return result
def update_token_status(db,hospital_ref,token_id,status):
    if status not in {"done","cancelled"}: raise HTTPException(status_code=422,detail="status must be done or cancelled")
    token=repository.get_token_for_hospital(db,hospital_ref,token_id)
    if token is None: raise HTTPException(status_code=404,detail="Token not found")
    if token.status != "booked": raise HTTPException(status_code=409,detail="Only booked tokens can change status")
    token.status=status; db.commit(); return token
def cancel_public_token(db, token_id, cancellation_code):
    token = repository.get_public_token(db, token_id, cancellation_code)
    if token is None: raise HTTPException(status_code=404, detail="Token or cancellation code not found")
    if token.status != "booked": raise HTTPException(status_code=409, detail="Only booked tokens can be cancelled")
    token.status = "cancelled"
    token.cancelled_at = datetime.now(ZoneInfo("Asia/Kolkata"))
    db.commit()
    return token
def now_serving(db,hospital_ref):
    rows=repository.summary_for_hospital(db,hospital_ref,datetime.now(ZoneInfo("Asia/Kolkata")).date())
    return {"hospital_id":hospital_ref,"doctors":[{"doctor_id":r[0],"doctor_name":r[1],"current_token":None} for r in rows]}
