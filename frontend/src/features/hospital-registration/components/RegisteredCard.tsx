import { useState } from "react";
import { Alert, Button, ButtonLink, Icon } from "../../../shared/components";
import type { HospitalRegistered } from "../api";

/** Shown once, after registering: the new Hospital ID and how to keep it safe. */
export default function RegisteredCard({ hospital }: { hospital: HospitalRegistered }) {
  const [copyLabel, setCopyLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(hospital.hospital_id);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select and copy the ID");
    }
  }

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-5 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="text-brand">
          <Icon name="check" size={36} />
        </span>
        <h1 className="min-w-0 font-display text-2xl font-bold break-words">{hospital.name} is registered</h1>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-muted">Your Hospital ID</span>
        <div className="flex flex-wrap items-center gap-3">
          <code className="rounded-xl bg-brand-soft px-4 py-2.5 font-display text-3xl font-bold tracking-wider text-brand-dark sm:text-4xl">
            {hospital.hospital_id}
          </code>
          <Button variant="secondary" size="md" onClick={copy} aria-live="polite">
            <Icon name="copy" />
            {copyLabel}
          </Button>
        </div>
      </div>
      <Alert tone="warning">
        <strong>Save this ID and keep it private.</strong> Anyone with it can open your hospital's pages. It works like
        a password.
      </Alert>
      <ButtonLink to="/hospital/open" className="sm:self-start">
        Continue to my hospital →
      </ButtonLink>
    </section>
  );
}
