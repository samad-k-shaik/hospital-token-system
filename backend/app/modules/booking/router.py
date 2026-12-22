"""HTTP routes for booking.  Issue: BE-5 (#7), BE-6 (#8), BE-7 (#9)

public_router = APIRouter(prefix="/public", tags=["public"])   # no Hospital ID ever
- GET  /public/hospitals/{id}/doctors   (with tokens left and booking open)
- POST /public/tokens

staff_router = APIRouter(prefix="/hospital", tags=["booking"])   # all use get_current_hospital
- GET   /hospital/summary
- GET   /hospital/doctors/{id}/tokens
- PATCH /hospital/tokens/{id}

Level 2 (L2-6): PATCH /hospital/doctors/{id}/call-next, GET /public/hospitals/{id}/now-serving[/stream]
"""
