"""BE-8 proves hospital data stays separate."""
def doctor_payload(name):
    return {"name":name,"department":"General Medicine","available_from":"09:00","available_to":"17:00","daily_token_limit":20}

def test_hospital_sees_only_its_doctors(client,hospitals):
    a,b=hospitals
    client.post("/hospital/doctors",json=doctor_payload("Doctor A"),headers={"X-Hospital-ID":a["hospital_id"]})
    client.post("/hospital/doctors",json=doctor_payload("Doctor B"),headers={"X-Hospital-ID":b["hospital_id"]})
    response=client.get("/hospital/doctors",headers={"X-Hospital-ID":a["hospital_id"]})
    assert [d["name"] for d in response.json()]==["Doctor A"]

def test_other_hospital_doctor_is_404(client,hospitals):
    a,b=hospitals
    doctor=client.post("/hospital/doctors",json=doctor_payload("Doctor B"),headers={"X-Hospital-ID":b["hospital_id"]}).json()
    response=client.patch(f"/hospital/doctors/{doctor['id']}",json={"name":"Stolen"},headers={"X-Hospital-ID":a["hospital_id"]})
    assert response.status_code==404

def test_missing_hospital_id_is_rejected(client):
    assert client.get("/hospital/doctors").status_code==401
