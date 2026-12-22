"""Entry point: creates the FastAPI app.  Issue: BE-1 (#3)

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
