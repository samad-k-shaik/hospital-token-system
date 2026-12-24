"""Patient token cancellation tests."""

from datetime import datetime


def setup_booking(client):
    hospital = client.post("/hospitals", json={"name": "Cancel Hospital", "city": "Guntur", "phone": "9876543210"}).json()
    client.post("/auth/register-staff", json={"hospital_id": hospital["hospital_id"], "email": "cancel@test.example", "password": "Password123"})
    token = client.post("/auth/login", json={"email": "cancel@test.example", "password": "Password123"}).json()["access_token"]
    auth = {"Authorization": f"Bearer {token}"}
    doctor = client.post(
        "/hospital/doctors",
        headers=auth,
        json={"name": "Dr Cancel", "department": "General", "available_from": "00:00", "available_to": "23:59", "daily_token_limit": 5},
    ).json()
    booking = client.post(
        "/public/tokens",
        json={"doctor_id": doctor["id"], "patient_name": "Ravi", "phone": "9876543210", "age": 30},
    ).json()
    return booking, auth


def test_patient_can_cancel_with_code(client):
    booking, _ = setup_booking(client)
    response = client.post(
        f"/public/tokens/{booking['token_id']}/cancel",
        json={"cancellation_code": booking["cancellation_code"]},
    )
    assert response.status_code == 200
    assert response.json()["status"] == "cancelled"


def test_wrong_cancellation_code_is_rejected(client):
    booking, _ = setup_booking(client)
    response = client.post(f"/public/tokens/{booking['token_id']}/cancel", json={"cancellation_code": "wrong-code"})
    assert response.status_code == 404


def test_token_cannot_be_cancelled_twice(client):
    booking, _ = setup_booking(client)
    url = f"/public/tokens/{booking['token_id']}/cancel"
    payload = {"cancellation_code": booking["cancellation_code"]}
    assert client.post(url, json=payload).status_code == 200
    assert client.post(url, json=payload).status_code == 409


def test_completed_token_cannot_be_cancelled(client):
    booking, auth = setup_booking(client)
    client.patch(f"/hospital/tokens/{booking['token_id']}", headers=auth, json={"status": "done"})
    response = client.post(
        f"/public/tokens/{booking['token_id']}/cancel",
        json={"cancellation_code": booking["cancellation_code"]},
    )
    assert response.status_code == 409
