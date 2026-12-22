"""Database queries for the doctors table only.

Every query that serves a staff route takes hospital_ref and filters by it.
- create(db, hospital_ref, data)
- list_by_hospital(db, hospital_ref)
- get_for_hospital(db, hospital_ref, doctor_id) -> Doctor | None   (None means 404)
- count_by_hospital(db, hospital_ref)
- update(db, doctor, data)
"""
