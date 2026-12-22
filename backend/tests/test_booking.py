"""Booking rules.  Issue: BE-6 (#8), BE-7 (#9)

- two doctors can both have token 1
- two bookings sent together get different numbers
- full or unavailable doctor -> 409
- summary counts match the token list
"""
