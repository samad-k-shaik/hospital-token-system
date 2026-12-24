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
    a=client.post("/hospitals",json={"name":"Hospital A","city":"Guntur","phone":"9000000001"}).json()
    b=client.post("/hospitals",json={"name":"Hospital B","city":"Vijayawada","phone":"9000000002"}).json()
    return a,b
