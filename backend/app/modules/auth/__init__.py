"""auth module: staff login.  Level 2, L2-4 (#24). Leave empty in Level 1.

Owns table: staff_users (id, hospital_ref, email unique, password_hash, created_at)
Uses: hospitals (to link the first account with the Hospital ID), core/security.py

Files to add in L2-4, same shape as the other modules:
- models.py, schemas.py, repository.py, service.py
- router.py: POST /auth/register-staff, POST /auth/login
Then change hospitals/dependencies.py to read the hospital from the token.
"""
