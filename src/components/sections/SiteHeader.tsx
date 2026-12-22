"use client";

import { usePathname } from "next/navigation";
import { Navigation } from "../Navigation";
import { BrandLink } from "./BrandLink";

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
      style={{ viewTransitionName: "site-header" }}
      {...(home ? { "data-theme": "dark" } : {})}
      className={
        home
          ? "absolute inset-x-0 top-0 z-20 px-6 text-ink md:px-gutter"
          : "relative z-20 bg-canvas px-6 text-ink md:px-gutter"
      }
    >
      <header className="relative mx-auto flex max-w-page items-center justify-between gap-6 py-8">
        <BrandLink hideNameOnMobile />
        <Navigation activeHref={home ? undefined : pathname} />
      </header>
    </div>
  );
}
