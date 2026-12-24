"""Staff registration and login rules."""
from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError
from app.core.security import hash_password,verify_password,create_access_token
from app.modules.hospitals import service as hospital_service
from . import repository
def register(db,data):
    hospital=hospital_service.find_by_code(db,data.hospital_id)
    if hospital is None: raise HTTPException(401,"Invalid Hospital ID")
    if repository.get_by_email(db,str(data.email)): raise HTTPException(409,"Email is already registered")
    try: user=repository.create(db,hospital.id,str(data.email),hash_password(data.password)); db.commit(); return {"id":user.id,"email":user.email}
    except IntegrityError: db.rollback(); raise HTTPException(409,"Email is already registered")
def login(db,data):
    user=repository.get_by_email(db,str(data.email))
    if user is None or not verify_password(data.password,user.password_hash): raise HTTPException(401,"Invalid email or password")
    hospital=hospital_service.get_hospital_by_id(db,user.hospital_ref)
    return {"access_token":create_access_token(user.id,user.hospital_ref),"token_type":"bearer","hospital_id":hospital.hospital_id}
