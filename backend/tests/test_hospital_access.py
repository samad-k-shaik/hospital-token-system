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
    response = client.get("/hospital/me", headers={"X-Hospital-ID": registered["hospital_id"]})
    assert response.status_code == 200
    assert response.json() == {"name": "Access Test Hospital", "city": "Guntur"}
