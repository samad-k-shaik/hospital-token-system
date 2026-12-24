import { Button } from "../../../shared/components";
import { formatClock, parseTimestamp } from "../../../shared/format";
import type { NewStatus, TokenRow } from "../api";

type Props = {
  doctorName: string;
  tokens: TokenRow[];
  /** true while something is saving or loading, so a token can't be changed twice. */
  busy: boolean;
  onChangeStatus: (token: TokenRow, status: NewStatus) => void;
};

const STATUS: Record<TokenRow["status"], { label: string; className: string }> = {
  booked: { label: "Booked", className: "bg-info-soft text-info-ink" },
  done: { label: "Done", className: "bg-brand-soft text-brand-dark" },
  cancelled: { label: "Cancelled", className: "bg-neutral-soft text-neutral-ink" },
};

export default function TokenTable({ doctorName, tokens, busy, onChangeStatus }: Props) {
  // People still waiting come first, in queue order. Finished tokens follow, newest first.
  const waiting = tokens.filter((token) => token.status === "booked");
  const finished = tokens.filter((token) => token.status !== "booked").reverse();

  return (
    <section className="overflow-hidden rounded-[14px] border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 py-4">
        <h2 className="font-display text-xl font-bold">{doctorName} · tokens today</h2>
        <span className="text-sm text-muted">
          {waiting.length > 0 ? `Next up: token ${waiting[0].token_number}` : "Nobody is waiting"}
        </span>
      </div>

      {tokens.length === 0 ? (
        <p className="border-t border-neutral-soft px-5 py-6 text-muted">No tokens booked today yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <thead className="border-t border-neutral-soft bg-canvas text-[13px] text-muted">
              <tr>
                {["Token", "Patient", "Phone", "Booked at", "Status"].map((heading) => (
                  <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                    {heading}
                  </th>
                ))}
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {[...waiting, ...finished].map((token) => (
                <tr
                  key={token.id}
                  className={`border-t border-neutral-soft ${token.status === "booked" ? "" : "text-muted"}`}
                >
                  <th scope="row" className="px-4 py-3 font-display text-lg font-bold">
                    {token.token_number}
                  </th>
                  <td className="px-4 py-3">{token.patient_name}</td>
                  <td className="px-4 py-3 text-muted">{token.phone}</td>
                  <td className="px-4 py-3 text-muted">{formatClock(parseTimestamp(token.created_at))}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-md px-2 py-1 text-[13px] font-semibold ${STATUS[token.status].className}`}>
                      {STATUS[token.status].label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {token.status === "booked" ? (
                      <div className="inline-flex gap-2">
                        <Button
                          size="sm"
                          disabled={busy}
                          aria-label={`Mark token ${token.token_number} done`}
                          onClick={() => onChangeStatus(token, "done")}
                        >
                          Done
                        </Button>
                        <Button
                          variant="neutral"
                          size="sm"
                          disabled={busy}
                          aria-label={`Cancel token ${token.token_number}`}
                          onClick={() => onChangeStatus(token, "cancelled")}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
