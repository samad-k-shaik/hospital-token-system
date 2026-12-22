// The ONE place that talks to the backend.  Issue: FE-1 (#11), FE-3 (#13)
//
// - base URL from import.meta.env.VITE_API_URL
// - request<T>(path, { method, body, hospital: true }): Promise<T>
//   (generic, so each feature's api.ts says what type it expects back)
// - when hospital is true, add the X-Hospital-ID header from shared/hospitalSession.ts
// - turn non-2xx answers into an Error with the status and the backend's message
//
// Level 2: one error shape for the UI (L2-1); Authorization: Bearer token instead of
// X-Hospital-ID, and go to /login on 401 (L2-5).
