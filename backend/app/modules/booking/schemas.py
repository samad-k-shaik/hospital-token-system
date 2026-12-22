"""Request and response shapes.  Issue: BE-6 (#8), BE-7 (#9)

- PublicDoctor:    id, name, department, timings, booking_open, tokens_left, closed_reason
- BookingCreate:   doctor_id, patient_name, phone, age
- BookingOut:      token_number, hospital_name, doctor_name, token_date
- DoctorSummary:   doctor_id, doctor_name, booked, done, remaining
- TokenOut:        id, token_number, patient_name, phone (partly hidden), created_at, status
- TokenUpdate:     status: "done" | "cancelled"
"""
