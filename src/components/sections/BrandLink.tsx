"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import logo from "@/assets/logo.webp";

/**
 * Лого-монограма й ім'я: посилання на головну. Лого це маска (прозорість
 * картинки), тож колір береться з `ink` і сам міняється в темній темі.
 * `hideNameOnMobile` (шапка): нижче md лише лого (ім'я лишається для екранних читачів),
 * від md лого й ім'я. Без нього (футер) ім'я видно завжди, нижче md лого менше.
 * На самій головній `Link` не прокручує вгору (сторінка вже на екрані), тому прокручуємо самі.
 */
export function BrandLink({
  hideNameOnMobile = false,
}: {
  hideNameOnMobile?: boolean;
}) {
  const toTop = (event: MouseEvent) => {
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (newTab || window.location.pathname !== "/") return;
    event.preventDefault();
    window.history.replaceState(null, "", "/");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <Link
      href="/"
      onClick={toTop}
      className="inline-flex items-center gap-2 font-display text-heading text-ink no-underline outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent md:gap-3"
    >
      <span
        aria-hidden="true"
        className={`shrink-0 bg-ink ${hideNameOnMobile ? "h-8 w-24" : "h-6 w-16 md:h-8 md:w-24"}`}
        style={{
          maskImage: `url(${logo.src})`,
          WebkitMaskImage: `url(${logo.src})`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
      <span
        className={
          hideNameOnMobile
            ? "sr-only md:not-sr-only md:whitespace-nowrap"
            : "md:whitespace-nowrap"
        }
      >
        Наталя Барабаш
      </span>
    </Link>
  );
}
