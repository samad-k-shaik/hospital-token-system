import { FormEvent, useState } from "react";
import { registerHospital, HospitalRegistered } from "./api";

type Form = { name: string; city: string; phone: string };

export default function RegisterPage() {
  const [form, setForm] = useState<Form>({ name: "", city: "", phone: "" });
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [result, setResult] = useState<HospitalRegistered | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function update(field: keyof Form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const next: Partial<Form> = {};
    if (!form.name.trim()) next.name = "Hospital name is required";
    if (!form.city.trim()) next.city = "City is required";
    if (!/^[+0-9][0-9 ()-]{6,28}$/.test(form.phone)) next.phone = "Enter a valid phone number";
    if (Object.keys(next).length) { setErrors(next); return; }
    setSaving(true); setMessage("");
    try { setResult(await registerHospital(form)); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Registration failed"); }
    finally { setSaving(false); }
  }

  async function copyId() {
    if (result) { await navigator.clipboard.writeText(result.hospital_id); setMessage("Hospital ID copied"); }
  }

  if (result) return <main><h1>Hospital registered</h1><p>{result.name}</p><p>Your Hospital ID</p><output>{result.hospital_id}</output><button onClick={copyId}>Copy ID</button><p>Keep this ID private.</p>{message && <p>{message}</p>}</main>;
  return <main><h1>Register your hospital</h1><form onSubmit={submit} noValidate>
    {(["name", "city", "phone"] as const).map((field) => <label key={field}>{field === "name" ? "Hospital name" : field[0].toUpperCase() + field.slice(1)}<input value={form[field]} onChange={(e) => update(field, e.target.value)} aria-invalid={Boolean(errors[field])} />{errors[field] && <small>{errors[field]}</small>}</label>)}
    <button type="submit" disabled={saving}>{saving ? "Registering..." : "Register hospital"}</button>{message && <p>{message}</p>}
  </form></main>;
}
