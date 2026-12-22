"""Business rules for doctors.  Issue: BE-4 (#6), BE-5 (#7)

- add_doctor: at most 5 doctors per hospital, else 409
- update_doctor: another hospital's doctor -> 404
- is_open_now(doctor): is_available and the time in India is before available_to
- list_public_hospitals: only hospitals with at least 3 doctors
  (calls hospitals.service, then counts its own doctors)
- get_doctor, list_doctors_for_hospital: used by booking

doctors never imports booking: token counts are booking's job.
"""
