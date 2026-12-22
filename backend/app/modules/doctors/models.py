"""Table classes for this module.  Issue: DB-1 (#1)

class Doctor(Base): __tablename__ = "doctors"
    id, hospital_ref (FK hospitals.id), name, department,
    available_from, available_to, daily_token_limit, is_available
"""
