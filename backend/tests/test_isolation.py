"""BE-8 proves hospital data stays separate."""
def doctor_payload(name):
    return {"name":name,"department":"General Medicine","available_from":"09:00","available_to":"17:00","daily_token_limit":20}

def test_hospital_sees_only_its_doctors(client,hospitals):
    (a, auth_a),(b, auth_b)=hospitals
    client.post("/hospital/doctors",json=doctor_payload("Doctor A"),headers=auth_a)
    client.post("/hospital/doctors",json=doctor_payload("Doctor B"),headers=auth_b)
    response=client.get("/hospital/doctors",headers=auth_a)
    assert [d["name"] for d in response.json()]==["Doctor A"]

def test_other_hospital_doctor_is_404(client,hospitals):
    (a, auth_a),(b, auth_b)=hospitals
    doctor=client.post("/hospital/doctors",json=doctor_payload("Doctor B"),headers=auth_b).json()
    response=client.patch(f"/hospital/doctors/{doctor['id']}",json={"name":"Stolen"},headers=auth_a)
    assert response.status_code==404

def test_missing_hospital_id_is_rejected(client):
    assert client.get("/hospital/doctors").status_code==401
