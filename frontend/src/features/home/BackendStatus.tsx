import { useEffect, useState } from "react";
import { getHealth } from "./api";

/** A small label that shows whether the backend answers. */
export default function BackendStatus() {
  const [status, setStatus] = useState("checking…");

  useEffect(() => {
    getHealth()
      .then((health) => setStatus(health.status))
      .catch(() => setStatus("unavailable"));
  }, []);

  const down = status === "unavailable";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] ${
        down ? "bg-danger-soft text-danger-ink" : "bg-brand-soft text-brand-dark"
      }`}
    >
      <span className={`size-2 rounded-full ${down ? "bg-danger" : "bg-brand"}`} />
      Backend: {status}
    </span>
  );
}
