import { useCallback, useEffect, useRef, useState } from "react";
import { errorMessage } from "../../shared/api/client";
import { Alert, Button, ButtonLink, Icon } from "../../shared/components";
import { formatClock, formatToday } from "../../shared/format";
import {
  getDoctors,
  getDoctorTokens,
  getSummary,
  updateToken,
  type DoctorInfo,
  type DoctorSummary,
  type NewStatus,
  type TokenRow,
} from "./api";
import DoctorSummaryCard from "./components/DoctorSummaryCard";
import TokenTable from "./components/TokenTable";

type Data = {
  cards: { summary: DoctorSummary; info?: DoctorInfo }[];
  selected: DoctorSummary | null;
  tokens: TokenRow[];
  updatedAt: Date;
};

export default function DashboardPage() {
  const [data, setData] = useState<Data | null>(null); // null until the first load
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const latest = useRef(0);

  // Loads the counts and the token list together, so they always match each other.
  const load = useCallback(async (doctorId?: number) => {
    const call = ++latest.current;
    setLoading(true);
    setError("");
    try {
      const [summaries, doctors] = await Promise.all([getSummary(), getDoctors()]);
      const selected = summaries.find((row) => row.doctor_id === doctorId) ?? summaries[0] ?? null;
      const tokens = selected ? await getDoctorTokens(selected.doctor_id) : [];
      if (call !== latest.current) return; // a newer click has replaced this one
      const cards = summaries.map((summary) => ({
        summary,
        info: doctors.find((doctor) => doctor.id === summary.doctor_id),
      }));
      setData({ cards, selected, tokens, updatedAt: new Date() });
    } catch (caught) {
      if (call === latest.current) setError(errorMessage(caught));
    } finally {
      if (call === latest.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const selectedId = data?.selected?.doctor_id;

  async function changeStatus(token: TokenRow, status: NewStatus) {
    setLoading(true);
    try {
      await updateToken(token.id, status);
    } catch (caught) {
      setLoading(false);
      setError(errorMessage(caught));
      return;
    }
    await load(selectedId);
  }

  return (
    <main className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 pt-8 pb-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl font-bold">Today's tokens</h1>
          <p className="text-[15px] text-muted">
            {formatToday(data?.updatedAt ?? new Date())}
            {data && ` · updated ${formatClock(data.updatedAt)}`}
          </p>
        </div>
        <Button variant="secondary" size="md" disabled={loading} onClick={() => void load(selectedId)}>
          <Icon name="refresh" />
          Refresh
        </Button>
      </div>

      {data && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <Stat label="Doctors" value={data.cards.length} />
          <Stat label="Booked today" value={data.cards.reduce((total, card) => total + card.summary.booked, 0)} />
          <Stat label="Completed" value={data.cards.reduce((total, card) => total + card.summary.done, 0)} />
          <Stat label="Cancelled" value={data.cards.reduce((total, card) => total + card.summary.cancelled, 0)} />
          <Stat label="Remaining" value={data.cards.reduce((total, card) => total + card.summary.remaining, 0)} />
        </div>
      )}

      {error && <Alert tone="error">{error}</Alert>}
      {!data && !error && <p className="text-muted">Loading today's tokens…</p>}

      {data && data.cards.length === 0 && (
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-dashed border-line-strong bg-white p-6">
          <p>You haven't added any doctors yet. Patients can book once you have at least 3.</p>
          <ButtonLink to="/hospital/doctors" size="md">
            Add doctors
          </ButtonLink>
        </div>
      )}

      {data && data.cards.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {data.cards.map(({ summary, info }) => (
            <DoctorSummaryCard
              key={summary.doctor_id}
              summary={summary}
              info={info}
              selected={summary.doctor_id === selectedId}
              onSelect={() => void load(summary.doctor_id)}
            />
          ))}
        </div>
      )}

      {data?.selected && (
        <TokenTable
          doctorName={data.selected.doctor_name}
          tokens={data.tokens}
          busy={loading}
          onChangeStatus={changeStatus}
        />
      )}
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-display text-3xl font-bold text-brand-dark">{value}</p>
    </div>
  );
}
