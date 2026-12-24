import { useId, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

/** A label, its input, and the error message under it. */
export default function FormField({ label, error, className = "", ...props }: Props) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-12 w-full min-w-0 rounded-[10px] border bg-white px-3 text-base placeholder:text-muted ${
          error ? "border-danger ring-1 ring-danger" : "border-line-strong"
        } ${className}`}
        {...props}
      />
      {error && (
        <span id={errorId} className="text-[13px] text-danger">
          {error}
        </span>
      )}
    </div>
  );
}
