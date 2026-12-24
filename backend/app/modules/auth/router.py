"""Staff authentication routes."""
from fastapi import APIRouter,Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from . import service
from .schemas import LoginRequest,StaffRegister,TokenResponse
router=APIRouter(prefix="/auth",tags=["auth"])
@router.post("/register-staff",status_code=201)
def register(data:StaffRegister,db:Session=Depends(get_db)): return service.register(db,data)
@router.post("/login",response_model=TokenResponse)
def login(data:LoginRequest,db:Session=Depends(get_db)): return service.login(db,data)
