"""Table classes for this module.  Issue: DB-1 (#1)

class Patient(Base): __tablename__ = "patients"
    id, name, phone, age
class Token(Base): __tablename__ = "tokens"
    id, hospital_ref, doctor_ref, patient_ref, token_date, token_number, status, created_at
    status: "booked" | "done" | "cancelled"   (Level 2 adds "serving", L2-6)
    UniqueConstraint(doctor_ref, token_date, token_number)
"""
