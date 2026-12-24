"""FastAPI application entry point for the first working backend.

Run with:  uvicorn app.main:app --reload

What goes here (and nothing more):
1. app = FastAPI(title="Hospital Token System")
2. CORS for settings.cors_origins (core/config.py)
3. Plug in each module's routers:
       hospitals.router   ->  /hospitals, /hospital/me
       doctors.router     ->  /hospital/doctors, /public/hospitals/...
       booking.router     ->  /public/tokens, /hospital/summary, /hospital/tokens/...
       auth.router        ->  /auth/...            (Level 2, L2-4)
4. GET /health returns {"status": "ok"}
5. Level 2: register the error handlers from core/errors.py (L2-1)
   and the request-logging middleware from core/logging.py (L2-2)

Keep business logic out of this file: it belongs in the modules.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.modules.hospitals.router import router as hospitals_router
from app.modules.doctors.router import staff_router, public_router
from app.modules.booking.router import router as booking_router, staff_router as booking_staff_router


app = FastAPI(title="Hospital Token System")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(hospitals_router)
app.include_router(staff_router)
app.include_router(public_router)
app.include_router(booking_router)
app.include_router(booking_staff_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
