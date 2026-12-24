import { useState, type FormEvent } from "react";
import { ApiError, errorMessage } from "../../../shared/api/client";
import { Alert, Button, FormField } from "../../../shared/components";
import { formatTime } from "../../../shared/format";
import type { Doctor, DoctorCreate } from "../api";

type Props = {
  /** The doctor to edit. Leave it out to add a new one. */
  doctor?: Doctor;
  onSubmit: (data: DoctorCreate) => Promise<void>;
  onCancel?: () => void;
};

// The token limit stays text while typing, so the box can be empty for a moment.
type Form = { name: string; department: string; available_from: string; available_to: string; limit: string };

const EMPTY: Form = { name: "", department: "", available_from: "09:00", available_to: "13:00", limit: "20" };

export default function DoctorForm({ doctor, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<Form>(
    doctor
      ? {
          name: doctor.name,
          department: doctor.department,
          available_from: formatTime(doctor.available_from),
          available_to: formatTime(doctor.available_to),
          limit: String(doctor.daily_token_limit),
        }
      : EMPTY,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function update(field: keyof Form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const data: DoctorCreate = {
      name: form.name.trim(),
      department: form.department.trim(),
      available_from: form.available_from,
      available_to: form.available_to,
      daily_token_limit: Number(form.limit),
    };

    const found: Record<string, string> = {};
    if (data.name.length < 2) found.name = "Enter the doctor's name.";
    if (data.department.length < 2) found.department = "Enter the department.";
    if (!data.available_from) found.available_from = "Choose a time.";
    if (!data.available_to) found.available_to = "Choose a time.";
    else if (data.available_to <= data.available_from) found.available_to = "Must be after From.";
    if (!Number.isInteger(data.daily_token_limit) || data.daily_token_limit < 1 || data.daily_token_limit > 1000) {
      found.daily_token_limit = "Enter a whole number from 1 to 1000.";
    }
    setErrors(found);
    setMessage("");
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      await onSubmit(data);
      if (!doctor) setForm(EMPTY);
    } catch (error) {
      if (error instanceof ApiError) setErrors(error.fields);
      setMessage(errorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4 rounded-[14px] border border-line bg-white p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold">{doctor ? `Edit ${doctor.name}` : "Add a doctor"}</h2>
      <FormField
        label="Name"
        placeholder="Dr. First Last"
        value={form.name}
        error={errors.name}
        maxLength={120}
        onChange={(event) => update("name", event.target.value)}
      />
      <FormField
        label="Department"
        placeholder="e.g. Cardiology"
        value={form.department}
        error={errors.department}
        maxLength={100}
        onChange={(event) => update("department", event.target.value)}
      />
      <div className="grid grid-cols-2 gap-3">
        <FormField
          label="From"
          type="time"
          value={form.available_from}
          error={errors.available_from}
          onChange={(event) => update("available_from", event.target.value)}
        />
        <FormField
          label="To"
          type="time"
          value={form.available_to}
          error={errors.available_to}
          onChange={(event) => update("available_to", event.target.value)}
        />
      </div>
      <FormField
        label="Tokens a day"
        type="number"
        min={1}
        max={1000}
        value={form.limit}
        error={errors.daily_token_limit}
        onChange={(event) => update("limit", event.target.value)}
      />
      {message && <Alert tone="error">{message}</Alert>}
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : doctor ? "Save changes" : "Add doctor"}
      </Button>
      {onCancel && (
        <Button variant="neutral" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
      )}
    </form>
  );
}
