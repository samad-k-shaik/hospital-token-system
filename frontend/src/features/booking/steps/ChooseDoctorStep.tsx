import { useEffect, useId, useState } from "react";
import { errorMessage } from "../../../shared/api/client";
import { Alert, Button } from "../../../shared/components";
import { formatHours } from "../../../shared/format";
import { listDoctors, listHospitals, type PublicDoctor, type PublicHospital } from "../api";

type Props = {
  hospital: PublicHospital | null;
  doctor: PublicDoctor | null;
  onHospitalChange: (hospital: PublicHospital | null) => void;
  onDoctorChange: (doctor: PublicDoctor | null) => void;
  onContinue: () => void;
};

export default function ChooseDoctorStep({ hospital, doctor, onHospitalChange, onDoctorChange, onContinue }: Props) {
  const [hospitals, setHospitals] = useState<PublicHospital[] | null>(null);
  const [doctors, setDoctors] = useState<PublicDoctor[] | null>(null);
  const [error, setError] = useState("");
  const selectId = useId();
  const hospitalId = hospital?.id;

  useEffect(() => {
    listHospitals()
      .then(setHospitals)
      .catch((caught: unknown) => setError(errorMessage(caught)));
  }, []);

  // Loads the doctors again whenever the hospital changes, and when the patient comes back here.
  useEffect(() => {
    setDoctors(null);
    if (hospitalId === undefined) return;

    let active = true; // false once another hospital is chosen, so a slow old answer is ignored
    setError("");
    listDoctors(hospitalId)
      .then((result) => {
        if (active) setDoctors(result);
      })
      .catch((caught: unknown) => {
        if (active) setError(errorMessage(caught));
      });
    return () => {
      active = false;
    };
  }, [hospitalId]);

  // Use the fresh copy: the doctor may have filled up since they were chosen.
  const chosen = doctors?.find((item) => item.id === doctor?.id && item.booking_open);

  return (
    <>
      <h1 className="sr-only">Choose a hospital and doctor</h1>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={selectId} className="text-sm font-semibold">
          Hospital
        </label>
        <select
          id={selectId}
          value={hospitalId ?? ""}
          disabled={!hospitals}
          onChange={(event) =>
            onHospitalChange(hospitals?.find((item) => item.id === Number(event.target.value)) ?? null)
          }
          className="h-12 w-full rounded-[10px] border border-line-strong bg-white px-3 text-base"
        >
          <option value="">{hospitals || error ? "Choose a hospital" : "Loading hospitals…"}</option>
          {hospitals?.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}, {item.city}
            </option>
          ))}
        </select>
      </div>

      {error && <Alert tone="error">{error}</Alert>}
      {hospitals?.length === 0 && <Alert tone="neutral">No hospitals are taking bookings yet.</Alert>}
      {hospital && !doctors && !error && <p className="text-muted">Loading doctors…</p>}

      {doctors && (
        <div role="group" aria-label="Doctor" className="flex flex-col gap-2.5">
          <span className="text-sm font-semibold">Doctor</span>
          {doctors.map((item) => (
            <DoctorOption
              key={item.id}
              doctor={item}
              selected={item.id === chosen?.id}
              onSelect={() => onDoctorChange(item)}
            />
          ))}
        </div>
      )}

      <Button className="mt-auto w-full" disabled={!chosen} onClick={onContinue}>
        Continue
      </Button>
    </>
  );
}

type OptionProps = { doctor: PublicDoctor; selected: boolean; onSelect: () => void };

function DoctorOption({ doctor, selected, onSelect }: OptionProps) {
  const open = doctor.booking_open;
  const tokens = `${doctor.tokens_left} ${doctor.tokens_left === 1 ? "token" : "tokens"} left`;

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={!open}
      onClick={onSelect}
      className={`flex items-start gap-3 rounded-xl border p-[15px] text-left ${
        selected
          ? "border-brand bg-white ring-1 ring-brand"
          : open
            ? "border-line bg-white hover:border-brand"
            : "cursor-not-allowed border-neutral-soft bg-[#eef2f1] text-muted"
      }`}
    >
      <span
        className={`mt-px flex size-[22px] flex-none items-center justify-center rounded-full border-2 ${
          selected ? "border-brand" : open ? "border-line-strong" : "border-line"
        }`}
      >
        {selected && <span className="size-3 rounded-full bg-brand" />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="font-bold break-words">{doctor.name}</span>
        <span className="text-sm text-muted">
          {doctor.department} · {formatHours(doctor.available_from, doctor.available_to)}
        </span>
        <span className={`text-sm font-semibold ${open ? "text-brand" : "text-warning-ink"}`}>
          {open ? `Open · ${tokens}` : (doctor.closed_reason ?? "Booking is closed")}
        </span>
      </span>
    </button>
  );
}
