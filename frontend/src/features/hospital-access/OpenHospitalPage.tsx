import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyHospital } from "./api";
import { saveHospitalId } from "../../shared/hospitalSession";

export default function OpenHospitalPage() {
  const [id, setId] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false); const navigate = useNavigate();
  async function submit(event: FormEvent) { event.preventDefault(); setLoading(true); setError(""); try { await getMyHospital(id.trim()); saveHospitalId(id.trim()); navigate("/hospital"); } catch { setError("Hospital ID not found. Check the ID and try again."); } finally { setLoading(false); } }
  return <main><h1>Open your hospital</h1><form onSubmit={submit}><label>Hospital ID<input value={id} onChange={(e) => setId(e.target.value)} placeholder="HSP-ABC123" required /></label><button disabled={loading}>{loading ? "Checking..." : "Open hospital"}</button>{error && <p role="alert">{error}</p>}</form></main>;
}
