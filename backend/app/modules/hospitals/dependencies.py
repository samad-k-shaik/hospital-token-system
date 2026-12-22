"""get_current_hospital: the heart of data isolation.  Issue: BE-3 (#5)

Level 1:
    def get_current_hospital(x_hospital_id: str = Header(...), db = Depends(get_db)) -> Hospital
        - look up the hospital with service.find_by_code
        - missing or wrong ID -> 401
Level 2 (L2-4): read the hospital from the JWT in the Authorization header instead.

Every staff route in every module uses this. Routes never take the hospital from the request body.
"""
