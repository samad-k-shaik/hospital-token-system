"""Public booking response shapes for BE-5."""
from datetime import time
from pydantic import BaseModel
class PublicDoctor(BaseModel):
    id:int; name:str; department:str; available_from:time; available_to:time; daily_token_limit:int; booking_open:bool; tokens_left:int; closed_reason:str|None=None

class BookingCreate(BaseModel):
    doctor_id: int
    patient_name: str
    phone: str
    age: int

class BookingOut(BaseModel):
    token_id: int
    token_number: int
    hospital_name: str
    doctor_name: str
    token_date: str
    cancellation_code: str

class CancellationRequest(BaseModel):
    cancellation_code: str
class DoctorSummary(BaseModel):
    doctor_id:int; doctor_name:str; booked:int; done:int; cancelled:int; remaining:int
class TokenOut(BaseModel):
    id:int; token_number:int; patient_name:str; phone:str; created_at:str; status:str
class TokenUpdate(BaseModel):
    status:str
