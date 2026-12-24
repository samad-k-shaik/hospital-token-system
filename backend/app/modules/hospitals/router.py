"""HTTP routes for hospital registration."""
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from . import service
from app.modules.auth.dependencies import get_current_staff_hospital
from .schemas import HospitalCreate, HospitalMe, HospitalRegistered, HospitalRegistration
router = APIRouter(tags=["hospitals"])
@router.post("/hospitals", response_model=HospitalRegistered, status_code=status.HTTP_201_CREATED)
def register(data: HospitalCreate, db: Session = Depends(get_db)): return service.register_hospital(db, data)

@router.post("/hospitals/register", response_model=HospitalRegistered, status_code=status.HTTP_201_CREATED)
def register_with_staff(data: HospitalRegistration, db: Session = Depends(get_db)):
    return service.register_hospital_with_staff(db, data)

@router.get("/hospital/me", response_model=HospitalMe)
def hospital_me(hospital = Depends(get_current_staff_hospital)):
    return hospital
