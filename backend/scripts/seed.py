"""Idempotent made-up sample data for DB-2.

Run from ``backend/`` with ``python -m scripts.seed``.
"""

from datetime import time
from sqlalchemy import select
from app.core.database import SessionLocal
from app.modules.doctors.models import Doctor
from app.modules.hospitals.models import Hospital

HOSPITALS = [
    {"hospital_id": "HSP-SUNRISE", "name": "Sunrise Care Hospital", "city": "Vijayawada", "phone": "9000000001"},
    {"hospital_id": "HSP-RIVER-01", "name": "Riverbend Health Centre", "city": "Guntur", "phone": "9000000002"},
]
DOCTORS = {
    "HSP-SUNRISE": [("Dr. Ananya Rao", "General Medicine", True), ("Dr. Vikram Shah", "Cardiology", True), ("Dr. Meera Nair", "Paediatrics", False)],
    "HSP-RIVER-01": [("Dr. Arjun Reddy", "General Medicine", True), ("Dr. Kavya Iyer", "Dermatology", True), ("Dr. Neha Varma", "Orthopaedics", True), ("Dr. Rohit Das", "ENT", True)],
}

def seed() -> None:
    with SessionLocal() as db:
        hospitals = {}
        for values in HOSPITALS:
            hospital = db.scalar(select(Hospital).where(Hospital.hospital_id == values["hospital_id"]))
            if hospital is None:
                hospital = Hospital(**values)
                db.add(hospital)
                db.flush()
            hospitals[hospital.hospital_id] = hospital
        for code, doctor_values in DOCTORS.items():
            for name, department, available in doctor_values:
                if db.scalar(select(Doctor).where(Doctor.hospital_ref == hospitals[code].id, Doctor.name == name)) is None:
                    db.add(Doctor(hospital_ref=hospitals[code].id, name=name, department=department, available_from=time(9), available_to=time(17), daily_token_limit=20, is_available=available))
        db.commit()
        print("Seed complete. Hospitals:")
        for hospital in hospitals.values():
            print(f"- {hospital.name}: {hospital.hospital_id}")

if __name__ == "__main__":
    seed()
