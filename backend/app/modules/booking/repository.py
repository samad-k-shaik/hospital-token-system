"""Database queries for patients and tokens only.

- next_token_number(db, doctor_id, date): lock so two bookings can't get the same number
  (SELECT ... FOR UPDATE on the doctor row, or retry on the unique constraint)
- create_patient_and_token(db, ...): one transaction
- summary_for_hospital(db, hospital_ref, date)
- list_for_doctor(db, hospital_ref, doctor_id, date)
- get_token_for_hospital(db, hospital_ref, token_id) -> Token | None
"""
