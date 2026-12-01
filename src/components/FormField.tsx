import { useId } from "react";
import type { InputHTMLAttributes } from "react";

export interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "disabled"> {
  /** Підпис поля. Завжди показується над полем. */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки. */
  error?: string;
  /** Вимкнене поле. */
  disabled?: boolean;
}

const control =
  "w-full border bg-surface px-4 py-3 font-body text-body text-ink rounded-control " +
  "placeholder:text-ink-muted " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:border-line disabled:text-ink-muted";

const normal = "border-ink-muted not-disabled:hover:border-ink";
const invalid = "border-danger";

/** Текстове поле з підписом над ним і текстом помилки під ним. */
export function FormField({
  label,
  error,
  disabled = false,
  type = "text",
  className,
  ...rest
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hasError = Boolean(error) && !disabled;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={`font-body text-label uppercase ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      <input
        {...rest}
        id={id}
        type={type}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? errorId : rest["aria-describedby"]}
        className={[control, hasError ? invalid : normal, className]
          .filter(Boolean)
          .join(" ")}
      />
      {hasError && (
        <p
          id={errorId}
          className="flex items-start gap-2 font-body text-caption text-danger"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="mt-1 size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="8" cy="8" r="6.75" />
            <path d="M8 4.5v4" strokeLinecap="round" />
            <circle cx="8" cy="11" r="0.5" fill="currentColor" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
