"""Public doctor availability route for BE-5."""
from datetime import date
import asyncio, json
from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.modules.hospitals import service as hospital_service
from app.modules.auth.dependencies import get_current_staff_hospital
from . import service
from .schemas import BookingCreate, BookingOut, CancellationRequest, DoctorSummary, PublicDoctor, TokenOut, TokenUpdate
router=APIRouter(prefix="/public",tags=["public"])
@router.get("/hospitals/{hospital_id}/doctors",response_model=list[PublicDoctor])
def public_doctors(hospital_id:int,db:Session=Depends(get_db)):
    hospital=hospital_service.get_hospital_by_id(db,hospital_id)
    if hospital is None: return []
    return service.list_public_doctors(db,hospital.id)

@router.post("/tokens", response_model=BookingOut, status_code=201)
def book(data: BookingCreate, db: Session = Depends(get_db)):
    from app.modules.doctors import service as doctor_service
    found = doctor_service.get_doctor(db, data.doctor_id)
    if found is None: return service.book_token(db, 0, data)
    return service.book_token(db, found.hospital_ref, data)

@router.post("/tokens/{token_id}/cancel", response_model=TokenOut)
def cancel(token_id: int, data: CancellationRequest, db: Session = Depends(get_db)):
    token = service.cancel_public_token(db, token_id, data.cancellation_code)
    patient = service.repository.patient_for_token(db, token)
    return {"id": token.id, "token_number": token.token_number, "patient_name": patient.name, "phone": patient.phone, "created_at": str(token.created_at), "status": token.status}

staff_router=APIRouter(prefix="/hospital",tags=["booking"])
@router.get("/hospitals/{hospital_id}/now-serving")
def now_serving(hospital_id:int,db:Session=Depends(get_db)):
    return service.now_serving(db,hospital_id)

@router.get("/hospitals/{hospital_id}/now-serving/stream")
async def now_serving_stream(hospital_id:int,db:Session=Depends(get_db)):
    async def events():
        for _ in range(60):
            yield f"data: {json.dumps(service.now_serving(db,hospital_id))}\n\n"
            await asyncio.sleep(2)
    return StreamingResponse(events(),media_type="text/event-stream",headers={"Cache-Control":"no-cache","Connection":"keep-alive"})
@staff_router.get("/summary",response_model=list[DoctorSummary])
def summary(hospital=Depends(get_current_staff_hospital),db:Session=Depends(get_db)): return service.hospital_summary(db,hospital.id)
@staff_router.get("/doctors/{doctor_id}/tokens",response_model=list[TokenOut])
def tokens(doctor_id:int,hospital=Depends(get_current_staff_hospital),db:Session=Depends(get_db)): return service.doctor_tokens(db,hospital.id,doctor_id)
@staff_router.patch("/tokens/{token_id}",response_model=TokenOut)
def update(token_id:int,data:TokenUpdate,hospital=Depends(get_current_staff_hospital),db:Session=Depends(get_db)):
    token=service.update_token_status(db,hospital.id,token_id,data.status); patient=__import__("app.modules.booking.repository",fromlist=["patient_for_token"]).patient_for_token(db,token)
    return {"id":token.id,"token_number":token.token_number,"patient_name":patient.name,"phone":patient.phone,"created_at":str(token.created_at),"status":token.status}
