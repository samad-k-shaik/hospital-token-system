"""Business rules for hospitals.  Issue: BE-2 (#4), BE-3 (#5)

- generate_hospital_id(): "HSP-" + 6 random characters from the secrets module,
  retried if it already exists
- register_hospital(db, data) -> the new hospital with its Hospital ID
- find_by_code(db, hospital_id) -> Hospital or None
- get_hospital_by_id(db, id): used by the doctors module
"""
