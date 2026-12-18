"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "./Button";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса переходу: сторінка `/about` або розділ головної `/#method`. */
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
  { label: "Про мене", href: "/about" },
  { label: "Консультації", href: "/#consultations" },
  { label: "Розбори", href: "/work" },
  { label: "Метод", href: "/#method" },
  { label: "Відгуки", href: "/#reviews" },
  { label: "Контакти", href: "/contacts" },
];

const linkBase =
  "group inline-flex items-center gap-2 whitespace-nowrap border-b-2 py-2 no-underline font-body text-label uppercase text-ink " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent lg:max-xl:gap-0 lg:max-xl:hover:border-ink-muted";

/** Маркер перед пунктом: крапка, а при hover, focus і в активному пункті зірочка. */
function Marker({ active }: { active: boolean }) {
  const show = "opacity-100";
  const hide = "opacity-0";
  return (
    <span aria-hidden="true" className="relative inline-block h-4 w-4 shrink-0 text-ink lg:max-xl:hidden">
      <svg
        viewBox="0 0 24 24"
        className={`absolute inset-0 h-4 w-4 fill-current group-hover:opacity-0 group-focus-visible:opacity-0 ${active ? hide : show}`}
      >
        <circle cx="12" cy="12" r="3" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className={`absolute inset-0 h-4 w-4 fill-current group-hover:opacity-100 group-focus-visible:opacity-100 ${active ? show : hide}`}
      >
        <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
      </svg>
    </span>
  );
}

/**
 * Навігація сайту. Меню відкривається відносно найближчого предка з position (на сторінці це шапка), на всю його ширину. На екрані lg і ширше пункти в рядок (на lg 1024–1279 без маркерів перед пунктами, щоб поміщалось лого; hover там підкреслює пункт); нижче lg меню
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
    <nav aria-label={label}>
      <div ref={buttonWrapRef} className="lg:hidden">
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
          "lg:static lg:mt-0 lg:flex lg:flex-row lg:gap-4 lg:border-0 lg:bg-transparent lg:p-0 xl:gap-8",
        ].join(" ")}
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <Link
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
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
