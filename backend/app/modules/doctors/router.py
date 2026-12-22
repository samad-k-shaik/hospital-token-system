"""HTTP routes for doctors.  Issue: BE-4 (#6), BE-5 (#7)

staff_router = APIRouter(prefix="/hospital/doctors", tags=["doctors"])   # all use get_current_hospital
- POST  /hospital/doctors
- GET   /hospital/doctors
- PATCH /hospital/doctors/{id}

public_router = APIRouter(prefix="/public/hospitals", tags=["public"])   # no Hospital ID ever
- GET /public/hospitals

GET /public/hospitals/{id}/doctors lives in booking/router.py, because it needs today's token counts.
"""
