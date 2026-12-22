"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Рух появи для однієї сторінки. Елементи позначаються атрибутом `data-reveal`
 * (`""` — звичайна поява знизу, `title` — по словах з `Words`, `line` — лінія зліва направо,
 * `photo` — розкриття згори вниз), контейнер `data-reveal-children` — кожен блок тексту всередині.
 * `data-parallax` — фото трохи рухається за скролом.
 * Зі «зменшити рух» кожен елемент лише проявляється на місці (без зсувів, розкриття й ліній), паралакса немає.
 *
 * Блок `data-intro` (hero) виходить увесь одразу, навіть те, що нижче краю екрана.
 * Що на першому екрані, виходить по черзі при кожному відкритті сторінки; решта — при скролі, один раз.
 * Показаному елементу ставиться `data-shown`: Next не знищує сторінку, з якої пішли, а ховає її,
 * тому показане не має знову ставати прозорим після повернення. До появи елемент ховає CSS (globals.css).
 */
const TARGETS =
  "[data-reveal], [data-reveal-children] > article > :not(ul, ol), [data-reveal-children] > article li";

const EASE = "power3.out";
const CLEAR = "opacity,transform,translate,rotate,scale,clipPath";
const REDUCE = "(prefers-reduced-motion: reduce)";
const MOVE = "(prefers-reduced-motion: no-preference)";

/** Одна поява елемента; `fromTo`, щоб кінцевий стан не залежав від того, що було до анімації. */
function reveal(el: HTMLElement, duration: number): gsap.core.Timeline {
  const kind = el.dataset.reveal;
  // clearProps лише в кінцевому стані: у `defaults` він стирав би й початковий, і елемент блимав би.
  const tl = gsap.timeline({ defaults: { duration, ease: EASE } });
  const end = { clearProps: CLEAR };
  const words = kind === "title" ? el.querySelectorAll("[data-word]") : [];

  if (window.matchMedia(REDUCE).matches) {
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, ...end });
  } else if (words.length > 0) {
    tl.set(el, { opacity: 1 }).fromTo(
      words,
      { opacity: 0, yPercent: 60 },
      { opacity: 1, yPercent: 0, stagger: { amount: 0.25 }, ...end },
      0,
    );
  } else if (kind === "line") {
    tl.fromTo(
      el,
      { opacity: 1, scaleX: 0, transformOrigin: "left center" },
      { scaleX: 1, ease: "power2.inOut", ...end },
    );
  } else if (kind === "photo") {
    tl.fromTo(
      el,
      { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", ...end },
    );
  } else {
    tl.fromTo(el, { opacity: 0, y: 32 }, { opacity: 1, y: 0, ...end });
  }
  return tl;
}

export function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = scope.current;
      if (!root || !contextSafe) return;
      document.documentElement.dataset.motion = "ready";

      const all = Array.from(root.querySelectorAll<HTMLElement>(TARGETS));
      // Місце в документі, а не на екрані: не залежить від того, чи вже прокручено нагору.
      const onFirstScreen = (el: HTMLElement) =>
        el.closest("[data-intro]") !== null ||
        el.getBoundingClientRect().top + window.scrollY < window.innerHeight * 0.92;

      // Перший екран: по черзі, фото останнім; увесь вихід до 1,5 с.
      const first = all.filter(onFirstScreen);
      first.sort(
        (a, b) => Number(a.dataset.reveal === "photo") - Number(b.dataset.reveal === "photo"),
      );
      const step = Math.min(0.14, 0.6 / Math.max(1, first.length - 1));
      const intro = gsap.timeline();
      first.forEach((el, i) => {
        intro.add(reveal(el, 0.65), i * step);
        el.dataset.shown = "";
      });

      // Решта: при скролі. Тригери створюються кадром пізніше, коли Next уже виставив прокрутку.
      const onScroll = contextSafe(() => {
        const rest = all.filter((el) => !first.includes(el) && !("shown" in el.dataset));
        if (rest.length > 0) {
          ScrollTrigger.batch(rest, {
            start: "top 92%",
            once: true,
            onEnter: contextSafe((batch: Element[]) => {
              (batch as HTMLElement[]).forEach((el, i) => {
                reveal(el, 0.7).delay(i * 0.1);
                el.dataset.shown = "";
              });
            }) as (batch: Element[]) => void,
          });
        }

        // Паралакс лише без «зменшити рух»; якщо налаштування ввімкнули на відкритій сторінці, він зупиняється.
        gsap.matchMedia().add(MOVE, () => {
          root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((frame) => {
            const image = frame.querySelector("img");
            if (!image) return;
            gsap.fromTo(
              image,
              { yPercent: -4, scale: 1.1 },
              {
                yPercent: 4,
                scale: 1.1,
                ease: "none",
                scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          });
        });
        ScrollTrigger.refresh();
      });
      const frameId = requestAnimationFrame(() => onScroll());

      return () => cancelAnimationFrame(frameId);
    },
    { scope },
  );

  return (
    <div ref={scope} className="contents">
      {children}
    </div>
  );
}
