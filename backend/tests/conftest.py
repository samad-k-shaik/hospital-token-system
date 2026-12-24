"""Shared isolated test database and API fixtures for backend tests."""
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app.core.database import Base, get_db
from app.main import app
from app.modules.hospitals.models import Hospital
from app.modules.doctors.models import Doctor
from app.modules.booking.models import Patient, Token

@pytest.fixture()
def client():
    engine=create_engine("sqlite://",connect_args={"check_same_thread":False},poolclass=StaticPool)
    Base.metadata.create_all(engine); Session=sessionmaker(bind=engine)
    def override():
        db=Session()
        try: yield db
        finally: db.close()
    app.dependency_overrides[get_db]=override
    with TestClient(app) as test_client: yield test_client
    app.dependency_overrides.clear(); Base.metadata.drop_all(engine); engine.dispose()

@pytest.fixture()
def hospitals(client):
    result=[]
    for name, city, email in [("Hospital A","Guntur","a@test.example"),("Hospital B","Vijayawada","b@test.example")]:
        hospital=client.post("/hospitals",json={"name":name,"city":city,"phone":"9000000001"}).json()
        client.post("/auth/register-staff",json={"hospital_id":hospital["hospital_id"],"email":email,"password":"Password123"})
        token=client.post("/auth/login",json={"email":email,"password":"Password123"}).json()["access_token"]
        result.append((hospital, {"Authorization":f"Bearer {token}"}))
    return tuple(result)
