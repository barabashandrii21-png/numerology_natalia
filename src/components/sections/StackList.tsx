"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * Список карток-стопки. Картки прилипають через `position: sticky` (працює без JS).
 * Цей компонент лише додає зменшення: коли наступна картка наїжджає на попередню,
 * тіло попередньої плавно зменшується до її `data-scale` (змінна `--stack-scale`; закладка не масштабується й зсувається вбік на половину втраченої ширини, щоб лишатись біля краю картки). Без руху при
 * `prefers-reduced-motion`.
 * Клік по закладці (`[data-stack-tab]`) прокручує сторінку так, щоб ця картка стала
 * повністю видимою: усі, що були зверху, «відкочуються», наступні лишаються під нею.
 * Кожна дочірня картка має `data-top` (де вона прилипає, px) і `data-scale`.
 */
/** Відступ між картками, px (gap-8). */
const GAP = 32;
/** Крок між закладками прилиплої стопки, px: висота закладки 32 + 8 видимого краю попередньої картки. */
const STEP = 40;

export function StackList({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const items = Array.from(list.children) as HTMLElement[];
      items.forEach((item, i) => {
        const next = items[i + 1];
        if (!next || motion.matches) {
          item.style.removeProperty("--stack-scale");
          return;
        }
        const top = Number(item.dataset.top);
        const target = Number(item.dataset.scale);
        const nextTop = next.getBoundingClientRect().top;
        const height = item.offsetHeight;
        // Наступна картка торкається низу цієї → p = 0; прилипла під нею (на STEP px нижче) → p = 1.
        const start = top + height;
        const end = top + STEP;
        const p = Math.min(1, Math.max(0, (start - nextTop) / (start - end)));
        // Масштаб передаємо змінною: зменшується лише тіло картки, закладка лишається 32 px,
        // тож рядки закладок у стопці завжди однакові.
        if (p > 0)
          item.style.setProperty("--stack-scale", String(1 - (1 - target) * p));
        else item.style.removeProperty("--stack-scale");
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const openCard = (event: React.MouseEvent<HTMLUListElement>) => {
    const tab = (event.target as HTMLElement).closest("[data-stack-tab]");
    const list = listRef.current;
    if (!tab || !list) return;
    const items = Array.from(list.children) as HTMLElement[];
    const index = items.findIndex((item) => item.contains(tab));
    if (index < 0) return;
    // Природна позиція картки (без sticky): верх списку плюс висоти попередніх і відступи між ними.
    const listTop = list.getBoundingClientRect().top + window.scrollY;
    const before = items
      .slice(0, index)
      .reduce((sum, item) => sum + item.offsetHeight + GAP, 0);
    const top = Number(items[index].dataset.top);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: listTop + before - top,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <ul
      ref={listRef}
      onClick={openCard}
      className="m-0 flex list-none flex-col gap-8 p-0"
    >
      {children}
    </ul>
  );
}
