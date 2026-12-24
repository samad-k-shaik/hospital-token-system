"""Pydantic request and response models for hospital registration."""
import re
from pydantic import BaseModel, Field, field_validator

class HospitalCreate(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    city: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=30)
    @field_validator("phone")
    @classmethod
    def phone_must_be_valid(cls, value: str) -> str:
        if not re.fullmatch(r"[+0-9][0-9 ()-]{6,28}", value):
            raise ValueError("phone must contain a valid phone number")
        return value

class HospitalRegistration(HospitalCreate):
    email: str
    password: str = Field(min_length=8, max_length=128)

class HospitalRegistered(BaseModel):
    id: int
    hospital_id: str
    name: str

class HospitalMe(BaseModel):
    name: str
    city: str

class PublicHospital(BaseModel):
    id: int
    name: str
    city: str
