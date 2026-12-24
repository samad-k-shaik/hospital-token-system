import { Link } from "react-router-dom";
import { Icon } from "../../shared/components";

const STEPS = [
  "Hospitals register and get a private Hospital ID.",
  "Staff add 3 to 5 doctors with timings and a daily token limit.",
  "Patients book a token. Staff see it on their dashboard.",
];

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-[1120px] flex-col gap-10 px-4 py-10 sm:px-6 sm:pt-16 sm:pb-12">
      <div className="flex max-w-[640px] flex-col gap-3">
        <h1 className="font-display text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl">
          Book a hospital token in a minute
        </h1>
        <p className="text-lg leading-normal text-muted">
          Choose a hospital and a doctor, then get your token number. Patients don't need an account.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Link
          to="/book"
          className="flex min-h-[220px] flex-col gap-4 rounded-2xl bg-brand p-6 text-white transition-colors hover:bg-brand-dark sm:p-8"
        >
          <Icon name="patient" size={40} />
          <span className="font-display text-[28px] leading-tight font-bold">I am a patient</span>
          <span className="leading-normal text-[#d7eee6]">
            Pick a hospital and an available doctor, then book today's token.
          </span>
          <span className="mt-auto font-semibold">Book a token →</span>
        </Link>

        <Link
          to="/hospital/open"
          className="flex min-h-[220px] flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand sm:p-8"
        >
          <span className="text-brand">
            <Icon name="hospital" size={40} />
          </span>
          <span className="font-display text-[28px] leading-tight font-bold">I am a hospital</span>
          <span className="leading-normal text-muted">
            Register your hospital, or open its pages with your Hospital ID.
          </span>
          <span className="mt-auto font-semibold text-brand">Open hospital pages →</span>
        </Link>
      </div>

      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step} className="flex items-start gap-3">
            <span className="flex size-7 flex-none items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
              {index + 1}
            </span>
            <span className="text-[15px] leading-normal text-muted">{step}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
