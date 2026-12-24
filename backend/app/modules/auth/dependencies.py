"""JWT dependency that identifies the staff member's hospital."""
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import decode_access_token
from app.modules.hospitals import service as hospital_service

bearer=HTTPBearer(auto_error=False)
def get_current_staff_hospital(credentials: HTTPAuthorizationCredentials|None=Depends(bearer),db:Session=Depends(get_db)):
    if credentials is None: raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Bearer token is required")
    try: claims=decode_access_token(credentials.credentials); hospital_ref=int(claims["hospital_ref"])
    except Exception: raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid or expired token")
    hospital=hospital_service.get_hospital_by_id(db,hospital_ref)
    if hospital is None: raise HTTPException(status_code=401,detail="Hospital no longer exists")
    return hospital
