// API calls for patients. Never sends a Hospital ID.  Issue: FE-5 (#15)
// listHospitals()             -> GET  /public/hospitals
// listDoctors(hospitalId)     -> GET  /public/hospitals/{id}/doctors
// bookToken(data)             -> POST /public/tokens
//
// Types to define here (match the backend's schemas.py): PublicHospital, PublicDoctor, BookingCreate, BookingResult
// Level 2 (L2-7): replace them with the types generated from OpenAPI.
