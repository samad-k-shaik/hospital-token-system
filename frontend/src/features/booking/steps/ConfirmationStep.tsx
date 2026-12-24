import { useState } from "react";
import { errorMessage } from "../../../shared/api/client";
import { Alert, Button, ButtonLink, Icon } from "../../../shared/components";
import { formatDate, formatHours } from "../../../shared/format";
import { cancelToken, type BookingResult, type PatientForm, type PublicDoctor } from "../api";

type Props = { booking: BookingResult; doctor: PublicDoctor; patient: PatientForm };

export default function ConfirmationStep({ booking, doctor, patient }: Props) {
  const [cancelled, setCancelled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const rows = [
    ["Doctor", booking.doctor_name],
    ["Department", doctor.department],
    ["Hospital", booking.hospital_name],
    ["Date", formatDate(booking.token_date)],
    ["Patient", `${patient.patient_name.trim()}, ${patient.age}`],
  ];

  return (
    <>
      <section className="flex flex-col items-center gap-1.5 rounded-[20px] bg-brand px-6 py-7 text-center text-white">
        <Icon name="check" size={40} />
        <h1 className="mt-2 font-semibold text-[#d7eee6]">Your token number</h1>
        <span className="font-display text-8xl leading-none font-bold">{booking.token_number}</span>
        <span className="text-[15px] text-[#d7eee6]">Show this number at the reception</span>
      </section>

      <dl className="divide-y divide-neutral-soft rounded-[14px] border border-line bg-white px-4 py-1 text-[15px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3 py-3">
            <dt className="text-muted">{label}</dt>
            <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="text-sm leading-normal text-muted">
        Doctor's hours are {formatHours(doctor.available_from, doctor.available_to)}. Please arrive before your turn.
        Take a screenshot to keep this number.
      </p>

      {!cancelled ? (
        <section className="flex flex-col gap-3 rounded-[14px] border border-warning bg-warning-soft p-4">
          <div>
            <h2 className="font-semibold text-warning-ink">Need to cancel?</h2>
            <p className="mt-1 text-sm text-warning-ink">Save this cancellation code. You will need it to cancel this token.</p>
          </div>
          <code className="rounded-lg bg-white px-3 py-2 text-center font-mono font-bold tracking-wider text-warning-ink">{booking.cancellation_code}</code>
          {error && <Alert tone="error">{error}</Alert>}
          <Button variant="neutral" size="md" disabled={busy} onClick={async () => {
            setBusy(true); setError("");
            try { await cancelToken(booking.token_id, booking.cancellation_code); setCancelled(true); }
            catch (caught) { setError(errorMessage(caught, "Could not cancel this token.")); }
            finally { setBusy(false); }
          }}>{busy ? "Cancelling…" : "Cancel token"}</Button>
        </section>
      ) : (
        <Alert tone="success">Your token has been cancelled successfully.</Alert>
      )}

      <ButtonLink to="/" variant="secondary" className="mt-auto w-full">
        Done
      </ButtonLink>
    </>
  );
}
