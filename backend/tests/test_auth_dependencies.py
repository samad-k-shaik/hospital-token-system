"""JWT staff-authentication hardening tests."""
from datetime import datetime,timedelta,timezone
import jwt
from app.core.config import settings
from app.core.security import create_access_token

def test_token_contains_hospital_claim():
    claims=jwt.decode(create_access_token(4,9),settings.jwt_secret,algorithms=["HS256"])
    assert claims["hospital_ref"]==9

def test_expired_token_is_rejected():
    token=jwt.encode({"sub":"4","hospital_ref":9,"exp":datetime.now(timezone.utc)-timedelta(minutes=1)},settings.jwt_secret,algorithm="HS256")
    try:
        jwt.decode(token,settings.jwt_secret,algorithms=["HS256"])
        assert False
    except jwt.ExpiredSignatureError:
        assert True
