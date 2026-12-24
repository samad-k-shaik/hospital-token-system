"""FastAPI dependency that identifies the calling hospital from its header."""
from fastapi import Depends, Header, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from . import service

def get_current_hospital(x_hospital_id: str | None = Header(default=None), db: Session = Depends(get_db)):
    if not x_hospital_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="X-Hospital-ID header is required")
    hospital = service.find_by_code(db, x_hospital_id)
    if hospital is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Hospital ID")
    return hospital
