"""doctors module: hospitals manage their doctors; patients see them.

Owns table: doctors
Issues: BE-4 (#6), BE-5 (#7)
Uses: hospitals (get_current_hospital, get_hospital_by_id)

Offers to other modules (import only these):
- service.get_doctor(db, doctor_id) -> Doctor or None
- service.list_doctors_for_hospital(db, hospital_ref)
- service.is_open_now(doctor): available and before available_to (time in India).
  It does NOT know token counts: the booking module adds those.
"""
