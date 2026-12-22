import { useId } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "disabled"> {
  /** Підпис поля. Завжди показується над полем. */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки. */
  error?: string;
  /** Підказка під полем, наприклад «до 1000 символів». Ховається, поки є помилка. */
  hint?: string;
  /** Багаторядкове поле (`<textarea>`) замість однорядкового. */
  multiline?: boolean;
  /** Кількість видимих рядків багаторядкового поля. */
  rows?: number;
  /** Вимкнене поле. */
  disabled?: boolean;
}

const control =
  "w-full border bg-surface px-4 py-3 font-body text-body text-ink rounded-control " +
  "placeholder:text-ink-muted " +
  "outline-accent outline-offset-2 focus-visible:outline-2 " +
  "transition-colors duration-200 ease-out " +
  "disabled:cursor-not-allowed disabled:border-line disabled:text-ink-muted";

const normal = "border-ink-muted not-disabled:hover:border-ink";
const invalid = "border-danger";

/** Текстове поле з підписом над ним і текстом помилки під ним. */
export function FormField({
  label,
  error,
  hint,
  multiline = false,
  rows = 5,
  disabled = false,
  type = "text",
  id: idProp,
  className,
  ...rest
}: FormFieldProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const hasError = Boolean(error) && !disabled;
  const showHint = Boolean(hint) && !hasError;
  const describedBy =
    [hasError ? errorId : null, showHint ? hintId : null, rest["aria-describedby"]]
      .filter(Boolean)
      .join(" ") || undefined;
  const fieldClass = [control, hasError ? invalid : normal, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={`font-body text-label uppercase ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          id={id}
          rows={rows}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`${fieldClass} resize-y`}
        />
      ) : (
        <input
          {...rest}
          id={id}
          type={type}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={fieldClass}
        />
      )}
      {showHint && (
        <div id={hintId} className="font-body text-caption text-ink-muted">
          {hint}
        </div>
      )}
      {hasError && (
        <div
          id={errorId}
          className="flex items-start gap-2 font-body text-caption text-danger"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="8" cy="8" r="6.75" />
            <path d="M8 4.5v4" strokeLinecap="round" />
            <circle cx="8" cy="11" r="0.5" fill="currentColor" />
          </svg>
          <span>
            <span className="sr-only">Помилка: </span>
            {error}
          </span>
        </div>
      )}
    </div>
  );
}
