"""One error format for every API.  Issue: L2-1 (#21), Level 2

Level 1: leave empty and use FastAPI's HTTPException.

Level 2 plan:
- class AppError(Exception) with code, message, status_code, fields
- Handlers that turn AppError, HTTPException, validation errors and unexpected errors into:
      {"error": {"code": "...", "message": "...", "fields": {...}}}
- Modules raise AppError("DOCTOR_FULL", "...", 409) from their service.py
"""
