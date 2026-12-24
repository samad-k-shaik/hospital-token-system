import { useState, type FormEvent } from "react";
import { ApiError, errorMessage } from "../../shared/api/client";
import { Alert, Button, FormField } from "../../shared/components";
import { isPhone } from "../../shared/validation";
import { registerHospital, type HospitalCreate, type HospitalRegistered } from "./api";
import RegisteredCard from "./components/RegisteredCard";

type RegistrationForm = HospitalCreate & { email: string; password: string };
type Errors = Partial<Record<keyof RegistrationForm, string>>;

function validate(form: HospitalCreate): Errors {
  const errors: Errors = {};
  if (form.name.length < 2) errors.name = "Enter the hospital's name.";
  if (form.city.length < 2) errors.city = "Enter the city.";
  if (!isPhone(form.phone)) errors.phone = "Enter a valid phone number, such as 98765 43210.";
  return errors;
}

export default function RegisterPage() {
  const [form, setForm] = useState<HospitalCreate & { email: string; password: string }>({ name: "", city: "", phone: "", email: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [registered, setRegistered] = useState<HospitalRegistered | null>(null);

  function update(field: keyof RegistrationForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const data = { name: form.name.trim(), city: form.city.trim(), phone: form.phone.trim() };
    const found = validate(data);
    setErrors(found);
    setMessage("");
    if (Object.keys(found).length > 0) return;
    if (form.password.length < 8) { setMessage("Password must be at least 8 characters."); return; }

    setSaving(true); // disables the button, so a double click can't register twice
    try {
      setRegistered(await registerHospital(data, { email: form.email.trim(), password: form.password }));
    } catch (error) {
      if (error instanceof ApiError) setErrors(error.fields);
      setMessage(errorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto max-w-[600px] px-4 py-8 sm:px-6 sm:py-12">
      {registered ? (
        <RegisteredCard hospital={registered} />
      ) : (
        <form
          onSubmit={submit}
          noValidate
          className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-5 sm:p-8"
        >
          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-3xl font-bold">Register your hospital</h1>
            <p className="text-[15px] text-muted">You'll get a Hospital ID that opens your hospital's pages.</p>
          </div>
          <FormField
            label="Hospital name"
            value={form.name}
            error={errors.name}
            maxLength={150}
            autoComplete="organization"
            onChange={(event) => update("name", event.target.value)}
          />
          <FormField
            label="City"
            value={form.city}
            error={errors.city}
            maxLength={100}
            autoComplete="address-level2"
            onChange={(event) => update("city", event.target.value)}
          />
          <FormField
            label="Phone"
            type="tel"
            value={form.phone}
            error={errors.phone}
            maxLength={29}
            autoComplete="tel"
            onChange={(event) => update("phone", event.target.value)}
          />
          <FormField label="Staff email" type="email" required value={form.email} autoComplete="email" onChange={(event) => update("email", event.target.value)} />
          <FormField label="Staff password" type="password" required minLength={8} value={form.password} autoComplete="new-password" onChange={(event) => update("password", event.target.value)} />
          {message && <Alert tone="error">{message}</Alert>}
          <Button type="submit" disabled={saving}>
            {saving ? "Registering…" : "Register hospital"}
          </Button>
        </form>
      )}
    </main>
  );
}
