import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../shared/components";
import type { BookingResult, PatientForm, PublicDoctor, PublicHospital } from "./api";
import ChooseDoctorStep from "./steps/ChooseDoctorStep";
import ConfirmationStep from "./steps/ConfirmationStep";
import PatientDetailsStep from "./steps/PatientDetailsStep";

type Step = 1 | 2 | 3;

// The answers live here, not in the steps, so they are kept when the patient goes back.
export default function BookingPage() {
  const [step, setStep] = useState<Step>(1);
  const [hospital, setHospital] = useState<PublicHospital | null>(null);
  const [doctor, setDoctor] = useState<PublicDoctor | null>(null);
  const [patient, setPatient] = useState<PatientForm>({ patient_name: "", phone: "", age: "" });
  const [booking, setBooking] = useState<BookingResult | null>(null);

  const backClass = "flex size-11 items-center justify-center rounded-lg hover:bg-canvas";

  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col bg-canvas sm:border-x sm:border-line">
      <header className="flex h-14 flex-none items-center gap-1 border-b border-line bg-white px-2">
        {step === 1 && (
          <Link to="/" aria-label="Back to home" className={backClass}>
            <Icon name="back" size={22} />
          </Link>
        )}
        {step === 2 && (
          <button type="button" aria-label="Back to doctors" className={backClass} onClick={() => setStep(1)}>
            <Icon name="back" size={22} />
          </button>
        )}
        <span className={`font-display text-[17px] font-bold ${step === 3 ? "pl-2" : ""}`}>
          {step === 3 ? "Token booked" : "Book a token"}
        </span>
      </header>

      <main className="flex flex-1 flex-col gap-[18px] px-4 pt-5 pb-6">
        <Progress step={step} />
        {step === 1 && (
          <ChooseDoctorStep
            hospital={hospital}
            doctor={doctor}
            onHospitalChange={(next) => {
              setHospital(next);
              setDoctor(null);
            }}
            onDoctorChange={setDoctor}
            onContinue={() => setStep(2)}
          />
        )}
        {step === 2 && hospital && doctor && (
          <PatientDetailsStep
            hospital={hospital}
            doctor={doctor}
            patient={patient}
            onPatientChange={setPatient}
            onBooked={(result) => {
              setBooking(result);
              setStep(3);
            }}
            onChangeDoctor={() => {
              setDoctor(null);
              setStep(1);
            }}
          />
        )}
        {step === 3 && booking && doctor && <ConfirmationStep booking={booking} doctor={doctor} patient={patient} />}
      </main>
    </div>
  );
}

function Progress({ step }: { step: Step }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-semibold text-muted">Step {step} of 3</span>
      <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((number) => (
          <span key={number} className={`h-1 rounded-full ${number <= step ? "bg-brand" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}
