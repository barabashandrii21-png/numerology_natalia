"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navigation } from "../Navigation";

/**
 * Спільна шапка всіх сторінок: ім'я зліва, меню справа. Активний пункт береться
 * з адреси сторінки. На головній шапка лежить поверх фото першого екрана
 * (темна тема), на інших сторінках іде звичайним блоком на canvas.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";

  return (
    <div
      {...(home ? { "data-theme": "dark" } : {})}
      className={
        home
          ? "absolute inset-x-0 top-0 z-20 px-6 text-ink md:px-gutter"
          : "relative z-20 bg-canvas px-6 text-ink md:px-gutter"
      }
    >
      <header className="relative mx-auto flex max-w-page items-center justify-between gap-6 py-8">
        <Link
          href="/"
          className="whitespace-nowrap font-display text-heading text-ink no-underline outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent"
        >
          Наталя Барабаш
        </Link>
        <Navigation activeHref={home ? undefined : pathname} />
      </header>
    </div>
  );
}
