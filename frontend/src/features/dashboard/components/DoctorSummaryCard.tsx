import { formatHours } from "../../../shared/format";
import type { DoctorInfo, DoctorSummary } from "../api";

type Props = { summary: DoctorSummary; info?: DoctorInfo; selected: boolean; onSelect: () => void };

export default function DoctorSummaryCard({ summary, info, selected, onSelect }: Props) {
  const { booked, done, cancelled, remaining } = summary;
  const full = remaining === 0;
  const available = info?.is_available ?? true;
  const used = booked + done;
  const percent = used + remaining > 0 ? (used / (used + remaining)) * 100 : 0;

  return (
    <section
      className={`flex flex-col gap-3.5 rounded-[14px] p-5 ${available ? "bg-white" : "bg-[#f9fbfa]"} ${
        selected
          ? "border border-brand ring-1 ring-brand"
          : available
            ? "border border-line"
            : "border border-dashed border-line-strong"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className={`font-bold break-words ${available ? "" : "text-muted"}`}>{summary.doctor_name}</h2>
          {info && (
            <p className="text-[13px] text-muted">
              {info.department} · {formatHours(info.available_from, info.available_to)}
            </p>
          )}
        </div>
        {!available ? (
          <Tag className="bg-neutral-soft text-neutral-ink">Not available</Tag>
        ) : (
          full && <Tag className="bg-warning-soft text-warning-ink">Full</Tag>
        )}
      </div>

      <dl className="grid grid-cols-4 gap-2">
        <Count label="Booked" value={booked} />
        <Count label="Done" value={done} />
        <Count label="Cancelled" value={cancelled} />
        <Count
          label={info ? `Left of ${info.daily_token_limit}` : "Left"}
          value={remaining}
          className={full ? "text-warning-ink" : "text-brand"}
        />
      </dl>

      <div className="h-1.5 overflow-hidden rounded-full bg-neutral-soft" aria-hidden="true">
        <div className={`h-full ${full ? "bg-warning" : "bg-brand"}`} style={{ width: `${percent}%` }} />
      </div>

      {!available && (
        <p className="text-sm leading-normal text-muted">
          Patients can't book this doctor. Turn availability on from the Doctors page.
        </p>
      )}

      <button
        type="button"
        aria-pressed={selected}
        aria-label={`View tokens for ${summary.doctor_name}`}
        onClick={onSelect}
        className="mt-auto min-h-11 self-start text-sm font-semibold text-brand hover:text-brand-dark"
      >
        {selected ? "Showing tokens below" : "View tokens →"}
      </button>
    </section>
  );
}

function Count({ label, value, className = "" }: { label: string; value: number; className?: string }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className={`font-display text-[26px] leading-tight font-bold ${className}`}>{value}</dd>
    </div>
  );
}

function Tag({ className, children }: { className: string; children: string }) {
  return (
    <span className={`flex-none rounded-md px-2 py-1 text-xs font-bold whitespace-nowrap ${className}`}>{children}</span>
  );
}
