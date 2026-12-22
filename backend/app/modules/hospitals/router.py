"""HTTP routes for hospitals.  Issue: BE-2 (#4), BE-3 (#5)

router = APIRouter(tags=["hospitals"])
- POST /hospitals        register a hospital, return its Hospital ID
- GET  /hospital/me      name and city of the calling hospital (uses get_current_hospital)

Routes stay thin: read the request, call service.py, return a schema.
"""
