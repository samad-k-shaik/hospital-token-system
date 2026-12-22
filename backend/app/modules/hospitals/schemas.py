"""Request and response shapes.  Issue: BE-2 (#4), BE-3 (#5)

- HospitalCreate:       name, city, phone (validate the phone)
- HospitalRegistered:   id, hospital_id, name      (only returned once, at registration)
- HospitalMe:           name, city                 (GET /hospital/me)
- PublicHospital:       id, name, city             (never includes hospital_id)
"""
