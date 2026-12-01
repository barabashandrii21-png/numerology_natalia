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
  "inline-block border-b-2 py-2 font-body text-label uppercase text-ink " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent";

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
                    : "border-transparent hover:border-ink-muted hover:text-ink-muted",
                ].join(" ")}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
