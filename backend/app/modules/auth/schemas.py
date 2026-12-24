"""Authentication request and response models."""
from pydantic import BaseModel, EmailStr, Field
class StaffRegister(BaseModel): hospital_id:str; email:EmailStr; password:str=Field(min_length=8,max_length=128)
class LoginRequest(BaseModel): email:EmailStr; password:str
class TokenResponse(BaseModel): access_token:str; token_type:str="bearer"; hospital_id:str
