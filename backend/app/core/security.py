"""Password hashing and JWT helpers for staff authentication."""
from datetime import datetime, timedelta, timezone
import bcrypt, jwt
from app.core.config import settings

def hash_password(plain: str) -> str:
    return bcrypt.hashpw(plain.encode(), bcrypt.gensalt()).decode()
def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode(), hashed.encode())
def create_access_token(staff_id: int, hospital_ref: int) -> str:
    now=datetime.now(timezone.utc)
    return jwt.encode({"sub":str(staff_id),"hospital_ref":hospital_ref,"exp":now+timedelta(hours=settings.jwt_expire_hours),"iat":now},settings.jwt_secret,algorithm="HS256")
def decode_access_token(token: str) -> dict:
    return jwt.decode(token, settings.jwt_secret, algorithms=["HS256"])
