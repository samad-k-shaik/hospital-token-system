import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError, errorMessage } from "../../shared/api/client";
import { Alert, Button, FormField, Icon } from "../../shared/components";
import { saveHospitalId } from "../../shared/hospitalSession";
import { getMyHospital } from "./api";

export default function OpenHospitalPage() {
  const [id, setId] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const navigate = useNavigate();

  async function submit(event: FormEvent) {
    event.preventDefault();
    const typed = id.trim().toUpperCase();
    setChecking(true);
    setError("");
    try {
      await getMyHospital(typed);
      saveHospitalId(typed); // only after the backend accepted it
      navigate("/hospital");
    } catch (caught) {
      const wrongId = caught instanceof ApiError && caught.status === 401;
      setError(
        wrongId ? "We couldn't find a hospital with this ID. Check it and try again." : errorMessage(caught),
      );
    } finally {
      setChecking(false);
    }
  }

  return (
    <main className="mx-auto max-w-[508px] px-4 py-8 sm:px-6 sm:py-16">
      <form onSubmit={submit} className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-5 sm:p-9">
        <span className="text-brand">
          <Icon name="lock" size={44} />
        </span>
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-3xl font-bold">Open your hospital</h1>
          <p className="text-[15px] leading-normal text-muted">Enter the Hospital ID you got when you registered.</p>
        </div>
        <FormField
          label="Hospital ID"
          value={id}
          required
          autoComplete="off"
          spellCheck={false}
          placeholder="HSP-"
          className="font-display text-[22px] tracking-wider uppercase"
          onChange={(event) => {
            setId(event.target.value);
            setError("");
          }}
        />
        {error && <Alert tone="error">{error}</Alert>}
        <Button type="submit" disabled={checking}>
          {checking ? "Checking…" : "Open"}
        </Button>
        <p className="text-[13px] leading-normal text-muted">
          The ID is kept in this browser tab only, until you press Exit.
        </p>
      </form>
    </main>
  );
}
