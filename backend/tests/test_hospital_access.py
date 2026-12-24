"""BE-3 Hospital ID authentication tests."""
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_hospital_me_requires_header() -> None:
    assert client.get("/hospital/me").status_code == 401

def test_hospital_me_rejects_unknown_id() -> None:
    assert client.get("/hospital/me", headers={"X-Hospital-ID": "HSP-NOTFOUND"}).status_code == 401

def test_hospital_me_returns_calling_hospital() -> None:
    registered = client.post("/hospitals", json={"name": "Access Test Hospital", "city": "Guntur", "phone": "9876543210"}).json()
    client.post("/auth/register-staff", json={"hospital_id": registered["hospital_id"], "email": "access@test.example", "password": "Password123"})
    token = client.post("/auth/login", json={"email": "access@test.example", "password": "Password123"}).json()["access_token"]
    response = client.get("/hospital/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    assert response.json() == {"name": "Access Test Hospital", "city": "Guntur"}
