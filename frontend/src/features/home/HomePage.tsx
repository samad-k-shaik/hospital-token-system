import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { request } from "../../shared/api/client";

export default function HomePage() {
  const [status, setStatus] = useState("checking...");
  useEffect(() => {
    request<{ status: string }>("/health")
      .then((health) => setStatus(health.status))
      .catch(() => setStatus("unavailable"));
  }, []);

  return (
    <main>
      <h1>Hospital Token System</h1>
      <p>Book a hospital token or manage your hospital queue.</p>
      <Link to="/book">I am a patient</Link>
      <Link to="/hospital/open">I am a hospital</Link>
      <p>Backend status: {status}</p>
    </main>
  );
}
