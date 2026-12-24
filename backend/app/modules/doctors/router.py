"""Staff doctor CRUD and the public hospital list."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.modules.auth.dependencies import get_current_staff_hospital
from . import service
from .schemas import DoctorCreate, DoctorOut, DoctorUpdate, PublicHospital
staff_router=APIRouter(prefix="/hospital/doctors", tags=["doctors"])
@staff_router.post("", response_model=DoctorOut, status_code=201)
def add(data: DoctorCreate, hospital=Depends(get_current_staff_hospital), db: Session=Depends(get_db)): return service.add_doctor(db,hospital.id,data)
@staff_router.get("", response_model=list[DoctorOut])
def list_all(hospital=Depends(get_current_staff_hospital), db: Session=Depends(get_db)): return service.list_doctors_for_hospital(db,hospital.id)
@staff_router.patch("/{doctor_id}", response_model=DoctorOut)
def update(doctor_id: int, data: DoctorUpdate, hospital=Depends(get_current_staff_hospital), db: Session=Depends(get_db)): return service.update_doctor(db,hospital.id,doctor_id,data)
public_router=APIRouter(prefix="/public/hospitals", tags=["public"])
@public_router.get("", response_model=list[PublicHospital])
def public_hospitals(db: Session=Depends(get_db)): return service.list_public_hospitals(db)
