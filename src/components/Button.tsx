import { useId } from "react";
import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  MouseEventHandler,
} from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled" | "onClick"> {
  /**
   * Адреса переходу. Якщо є й кнопка не вимкнена, рендериться посилання `<a>`
   * (`next/link` для внутрішніх адрес `/…` і `#…`), інакше `<button>`.
   * Вимкнена кнопка завжди `<button>`: вимкнене посилання не є посиланням.
   */
  href?: string;
  /** Обробник натискання. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Вигляд кнопки: `primary` (залита) або `secondary` (контурна). */
  variant?: ButtonVariant;
  /** Розмір: `md` звичайний, `lg` великий. */
  size?: ButtonSize;
  /**
   * Вимкнена кнопка. Робиться через `aria-disabled`, а не атрибут `disabled`,
   * тож кнопка лишається у фокусі клавіатури. Натискання не спрацьовують.
   */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, зв'язане з нею через `aria-describedby`. */
  disabledReason?: string;
}

const base =
  "inline-flex items-center justify-center border text-center no-underline font-body text-button uppercase rounded-control " +
  // Колір контуру заданий завжди, тож `transition` його не анімує: фокус видно одразу.
  "outline-accent outline-offset-2 focus-visible:outline-2 " +
  "transition duration-200 ease-out motion-safe:not-aria-disabled:active:scale-95 " +
  "aria-disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-ink bg-ink text-canvas not-aria-disabled:hover:border-ink not-aria-disabled:hover:bg-canvas not-aria-disabled:hover:text-ink not-aria-disabled:active:bg-surface " +
    "aria-disabled:border-line aria-disabled:bg-surface aria-disabled:text-ink-muted",
  secondary:
    "border-ink-muted bg-transparent text-ink not-aria-disabled:hover:bg-surface not-aria-disabled:active:bg-line " +
    "aria-disabled:border-line aria-disabled:text-ink-muted",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-4 py-4 md:px-8",
};

/** Кнопка дизайн-системи: основна й другорядна, два розміри. */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  type = "button",
  href,
  className,
  onClick,
  children,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const classes = [base, variants[variant], sizes[size], className]
    .filter(Boolean)
    .join(" ");
  const asLink = Boolean(href) && !disabled;
  const internal = href?.startsWith("/") || href?.startsWith("#");

  return (
    <span className="inline-flex flex-col items-start gap-2">
      {asLink ? (
        internal ? (
          <Link
            {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
            href={href as string}
            onClick={onClick}
            className={classes}
          >
            {children}
          </Link>
        ) : (
          <a
            {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
            href={href}
            onClick={onClick}
            className={classes}
          >
            {children}
          </a>
        )
      ) : (
        <button
          {...rest}
          type={type}
          aria-disabled={disabled || undefined}
          aria-describedby={hasReason ? reasonId : rest["aria-describedby"]}
          onClick={handleClick}
          className={classes}
        >
          {children}
        </button>
      )}
      {hasReason && (
        <span id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
