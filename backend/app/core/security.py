"""Password hashing and JWT helpers.  Issue: L2-4 (#24), Level 2

Level 1: leave empty. The Hospital ID check lives in modules/hospitals/dependencies.py.

Level 2 plan:
- hash_password(plain) / verify_password(plain, hashed) with bcrypt
- create_access_token(staff_id, hospital_ref) / decode_access_token(token) with settings.jwt_secret
"""
