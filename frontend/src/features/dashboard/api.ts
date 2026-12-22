// API calls for the dashboard.  Issue: FE-6 (#16)
// getSummary()               -> GET /hospital/summary
// getDoctorTokens(doctorId)  -> GET /hospital/doctors/{id}/tokens
// updateToken(id, status)    -> PATCH /hospital/tokens/{id}   status: "done" | "cancelled"
//
// Types to define here (match the backend's schemas.py): DoctorSummary, TokenRow, TokenStatus
// Level 2 (L2-7): replace them with the types generated from OpenAPI.
