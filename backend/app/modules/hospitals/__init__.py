"""hospitals module: registration and "which hospital is calling".

Owns table: hospitals
Issues: BE-2 (#4), BE-3 (#5), FE-2/FE-3 use its API

Offers to other modules (import only these):
- service.get_hospital_by_id(db, id)
- dependencies.get_current_hospital  (FastAPI dependency for every staff route)
"""
