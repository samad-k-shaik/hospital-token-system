"""Business rules for booking.  Issue: BE-5 (#7), BE-6 (#8), BE-7 (#9)

- list_public_doctors(hospital id): doctors from doctors.service, plus tokens_left and
  booking_open = doctors.service.is_open_now(doctor) and tokens_left > 0
- can_book(doctor): the same check, used before saving
- book_token: check can_book again (never trust the page),
  take the next number (starts at 1 each day for each doctor), save patient and token together.
  Full or unavailable -> 409 with a clear message.
- hospital_summary / doctor_tokens: always filtered by the calling hospital
- update_token_status: only "booked" tokens can become "done" or "cancelled"
Level 2 (L2-6): call_next(doctor) and the now-serving stream
"""
