"use client";

import { usePathname } from "next/navigation";
import { Navigation } from "../Navigation";
import { BrandLink } from "./BrandLink";
import { NewYearBall } from "./NewYearBall";

/**
 * Спільна шапка всіх сторінок: ім'я зліва, меню справа. Активний пункт береться
 * з адреси сторінки. Шапка темна на всіх сторінках: тоді під час crossfade вона не
 * переливається зі світлої в темну й не блимає. На головній лежить прозорою поверх фото
 * першого екрана, на інших сторінках іде звичайним блоком на canvas.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";

  return (
    <div
      style={{ viewTransitionName: "site-header" }}
      data-theme="dark"
      className={
        home
          ? "absolute inset-x-0 top-0 z-20 px-6 text-ink md:px-gutter"
          : "relative z-20 bg-canvas px-6 text-ink md:px-gutter"
      }
    >
      <header className="relative mx-auto flex max-w-page items-center justify-between gap-6 py-8">
        <div className="relative flex">
          <BrandLink hideNameOnMobile />
          <NewYearBall />
        </div>
        <Navigation activeHref={home ? undefined : pathname} />
      </header>
    </div>
  );
}
