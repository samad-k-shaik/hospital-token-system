import { useState, type FormEvent } from "react";
import { ApiError, errorMessage } from "../../../shared/api/client";
import { Alert, Button, FormField } from "../../../shared/components";
import { formatHours } from "../../../shared/format";
import { isPhone } from "../../../shared/validation";
import { bookToken, type BookingResult, type PatientForm, type PublicDoctor, type PublicHospital } from "../api";

type Props = {
  hospital: PublicHospital;
  doctor: PublicDoctor;
  patient: PatientForm;
  onPatientChange: (patient: PatientForm) => void;
  onBooked: (booking: BookingResult) => void;
  onChangeDoctor: () => void;
};

export default function PatientDetailsStep(props: Props) {
  const { hospital, doctor, patient, onPatientChange, onBooked, onChangeDoctor } = props;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<{ message: string; doctorClosed: boolean } | null>(null);
  const [saving, setSaving] = useState(false);

  function update(field: keyof PatientForm, value: string) {
    onPatientChange({ ...patient, [field]: value });
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const name = patient.patient_name.trim();
    const phone = patient.phone.trim();
    const age = Number(patient.age);

    const found: Record<string, string> = {};
    if (name.length < 2) found.patient_name = "Enter the patient's name.";
    if (!isPhone(phone)) found.phone = "Enter a valid phone number, such as 98765 43210.";
    if (patient.age === "" || !Number.isInteger(age) || age < 0 || age > 120) {
      found.age = "Enter an age from 0 to 120.";
    }
    setErrors(found);
    setFailure(null);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      onBooked(await bookToken({ doctor_id: doctor.id, patient_name: name, phone, age }));
    } catch (error) {
      if (error instanceof ApiError) setErrors(error.fields);
      // 409: the doctor filled up or closed after the patient chose them.
      setFailure({ message: errorMessage(error), doctorClosed: error instanceof ApiError && error.status === 409 });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-[18px]">
      <h1 className="sr-only">Your details</h1>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white p-3.5">
        <div className="flex min-w-0 flex-col gap-[3px]">
          <span className="font-bold break-words">{doctor.name}</span>
          <span className="text-sm text-muted">
            {doctor.department} · {hospital.name}
          </span>
          <span className="text-sm text-muted">Today, {formatHours(doctor.available_from, doctor.available_to)}</span>
        </div>
        <button
          type="button"
          onClick={onChangeDoctor}
          className="min-h-11 text-sm font-semibold text-brand underline hover:text-brand-dark"
        >
          Change
        </button>
      </div>

      <FormField
        label="Patient name"
        autoComplete="name"
        maxLength={120}
        value={patient.patient_name}
        error={errors.patient_name}
        onChange={(event) => update("patient_name", event.target.value)}
      />
      <FormField
        label="Phone"
        type="tel"
        autoComplete="tel"
        maxLength={29}
        value={patient.phone}
        error={errors.phone}
        onChange={(event) => update("phone", event.target.value)}
      />
      <FormField
        label="Age"
        type="number"
        inputMode="numeric"
        min={0}
        max={120}
        className="max-w-[120px]"
        value={patient.age}
        error={errors.age}
        onChange={(event) => update("age", event.target.value)}
      />

      {failure && (
        <Alert tone="error">
          <p>
            <strong>{failure.message.replace(/\.$/, "")}.</strong>
            {failure.doctorClosed && " Your details are kept. Please choose another doctor."}
          </p>
          {failure.doctorClosed && (
            <button type="button" onClick={onChangeDoctor} className="min-h-11 font-bold underline">
              Choose another doctor →
            </button>
          )}
        </Alert>
      )}

      <Button type="submit" disabled={saving} className="w-full">
        {saving ? "Booking…" : "Book token"}
      </Button>
    </form>
  );
}
