import { useEffect, useState } from "react";
import { errorMessage } from "../../shared/api/client";
import { Alert } from "../../shared/components";
import { addDoctor, listDoctors, updateDoctor, type Doctor, type DoctorCreate } from "./api";
import DoctorForm from "./components/DoctorForm";
import DoctorTable from "./components/DoctorTable";

const MIN_DOCTORS = 3;
const MAX_DOCTORS = 5;

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[] | null>(null); // null while loading
  const [editing, setEditing] = useState<Doctor | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listDoctors()
      .then(setDoctors)
      .catch((caught: unknown) => setError(errorMessage(caught)));
  }, []);

  function replace(updated: Doctor) {
    setDoctors((current) => current?.map((doctor) => (doctor.id === updated.id ? updated : doctor)) ?? null);
  }

  // DoctorForm shows any error from add and saveEdit, and keeps what was typed.
  async function add(data: DoctorCreate) {
    const doctor = await addDoctor(data);
    setDoctors((current) => [...(current ?? []), doctor]);
  }

  async function saveEdit(id: number, data: DoctorCreate) {
    replace(await updateDoctor(id, data));
    setEditing(null);
  }

  async function toggle(doctor: Doctor) {
    setError("");
    try {
      replace(await updateDoctor(doctor.id, { is_available: !doctor.is_available }));
    } catch (caught) {
      setError(errorMessage(caught));
    }
  }

  return (
    <main className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 pt-8 pb-12 sm:px-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-3xl font-bold">Doctors</h1>
        <p className="text-[15px] text-muted">Add 3 to 5 doctors. Patients can book once you have at least 3.</p>
      </div>

      {error && <Alert tone="error">{error}</Alert>}
      {!doctors && !error && <p className="text-muted">Loading doctors…</p>}

      {doctors && (
        <>
          <div className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
            <DoctorCount count={doctors.length} />
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <div className="min-w-0 flex-1">
              <DoctorTable doctors={doctors} onToggle={toggle} onEdit={setEditing} />
            </div>
            {(editing || doctors.length < MAX_DOCTORS) && (
              <aside className="lg:w-[340px] lg:flex-none">
                {editing ? (
                  <DoctorForm
                    key={editing.id}
                    doctor={editing}
                    onSubmit={(data) => saveEdit(editing.id, data)}
                    onCancel={() => setEditing(null)}
                  />
                ) : (
                  <DoctorForm key="new" onSubmit={add} />
                )}
              </aside>
            )}
          </div>
        </>
      )}
    </main>
  );
}

function DoctorCount({ count }: { count: number }) {
  if (count < MIN_DOCTORS) {
    return (
      <Alert tone="warning">
        <strong>
          {count} of {MAX_DOCTORS} doctors.
        </strong>{" "}
        Add {plural(MIN_DOCTORS - count)} before patients can book.
      </Alert>
    );
  }
  if (count >= MAX_DOCTORS) {
    return (
      <Alert tone="neutral">
        <strong>You've reached the limit of {MAX_DOCTORS} doctors.</strong> Patients can book.
      </Alert>
    );
  }
  return (
    <Alert tone="success">
      <strong>
        {count} of {MAX_DOCTORS} doctors.
      </strong>{" "}
      Patients can book. You can add {plural(MAX_DOCTORS - count)}.
    </Alert>
  );
}

function plural(count: number): string {
  return `${count} more ${count === 1 ? "doctor" : "doctors"}`;
}
