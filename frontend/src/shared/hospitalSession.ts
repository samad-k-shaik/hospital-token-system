// Keeps the Hospital ID for this browser tab.  Issue: FE-3 (#13)
//
// - saveHospitalId(id)   -> sessionStorage
// - getHospitalId()      -> string or null
// - clearHospitalId()    -> called by Exit
// Never use localStorage: the ID must be gone when the tab closes.
