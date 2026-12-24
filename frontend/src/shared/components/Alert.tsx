import type { ReactNode } from "react";

type Tone = "success" | "warning" | "error" | "neutral";

const tones: Record<Tone, string> = {
  success: "bg-brand-soft text-brand-dark",
  warning: "bg-warning-soft text-warning-ink",
  error: "bg-danger-soft text-danger-ink",
  neutral: "bg-neutral-soft text-neutral-ink",
};

/** A coloured message box. Errors are announced to screen readers straight away. */
export default function Alert({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl px-4 py-3.5 text-[15px] leading-normal ${tones[tone]}`}>
      {children}
    </div>
  );
}
