"""BE-2 registration tests."""
from fastapi.testclient import TestClient
from app.main import app

def test_register_hospital_returns_private_id() -> None:
    response = TestClient(app).post("/hospitals", json={"name": "Demo Care", "city": "Guntur", "phone": "9876543210"})
    assert response.status_code == 201
    assert response.json()["hospital_id"].startswith("HSP-")
    assert len(response.json()["hospital_id"]) == 10

def test_register_hospital_validates_phone() -> None:
    response = TestClient(app).post("/hospitals", json={"name": "Demo Care", "city": "Guntur", "phone": "bad"})
    assert response.status_code == 422
