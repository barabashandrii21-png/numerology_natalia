"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса переходу, наприклад `#about`. */
  href: string;
}

export interface NavigationProps {
  /** Пункти меню. */
  items?: NavigationItem[];
  /** `href` активного пункту. Він отримує підкреслення й `aria-current="page"`. */
  activeHref?: string;
  /** Підпис для екранних читачів. */
  label?: string;
}

export const defaultNavigationItems: NavigationItem[] = [
  { label: "Про мене", href: "#about" },
  { label: "Консультації", href: "#consultations" },
  { label: "Метод", href: "#method" },
  { label: "Відгуки", href: "#reviews" },
  { label: "Контакти", href: "#contacts" },
];

const linkBase =
  "group inline-flex items-center gap-2 border-b-2 py-2 no-underline font-body text-label uppercase text-ink " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent";

/** Маркер перед пунктом: крапка, а при hover, focus і в активному пункті зірочка. */
function Marker({ active }: { active: boolean }) {
  const show = "opacity-100";
  const hide = "opacity-0";
  return (
    <span aria-hidden="true" className="relative inline-block h-3 w-3 shrink-0 text-accent">
      <svg
        viewBox="0 0 24 24"
        className={`absolute inset-0 h-3 w-3 fill-current group-hover:opacity-0 group-focus-visible:opacity-0 ${active ? hide : show}`}
      >
        <circle cx="12" cy="12" r="4" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className={`absolute inset-0 h-3 w-3 fill-current group-hover:opacity-100 group-focus-visible:opacity-100 ${active ? show : hide}`}
      >
        <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
      </svg>
    </span>
  );
}

/**
 * Навігація сайту. На екрані md і ширше пункти в рядок; нижче md меню
 * згортається в кнопку й відкривається поверх контенту.
 */
export function Navigation({
  items = defaultNavigationItems,
  activeHref,
  label = "Головне меню",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const buttonWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonWrapRef.current?.querySelector("button")?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label={label} className="relative">
      <div ref={buttonWrapRef} className="md:hidden">
        <Button
          variant="secondary"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Закрити" : "Меню"}
        </Button>
      </div>
      <ul
        id={listId}
        className={[
          open ? "flex" : "hidden",
          "list-none",
          "absolute top-full left-0 right-0 z-10 mt-2 flex-col gap-2 border border-ink-muted bg-canvas p-4",
          "md:static md:mt-0 md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0",
        ].join(" ")}
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={[
                  linkBase,
                  active
                    ? "border-ink"
                    : "border-transparent",
                ].join(" ")}
              >
                <Marker active={active} />
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
