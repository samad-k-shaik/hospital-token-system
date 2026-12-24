"""Pydantic models for doctor management."""
from datetime import time
from pydantic import BaseModel, Field
class DoctorCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120); department: str = Field(min_length=2, max_length=100)
    available_from: time; available_to: time; daily_token_limit: int = Field(ge=1, le=1000)
class DoctorUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=120); department: str | None = Field(default=None, min_length=2, max_length=100)
    available_from: time | None = None; available_to: time | None = None; daily_token_limit: int | None = Field(default=None, ge=1, le=1000); is_available: bool | None = None
class DoctorOut(BaseModel):
    id: int; name: str; department: str; available_from: time; available_to: time; daily_token_limit: int; is_available: bool
class PublicHospital(BaseModel):
    id: int; name: str; city: str
