"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * Список карток-стопки. Картки прилипають через `position: sticky` (працює без JS).
 * Цей компонент лише додає зменшення: коли наступна картка наїжджає на попередню,
 * попередня плавно зменшується до свого `data-scale`. Без руху при
 * `prefers-reduced-motion`.
 * Кожна дочірня картка має `data-top` (де вона прилипає, px) і `data-scale`.
 */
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
          item.style.transform = "";
          return;
        }
        const top = Number(item.dataset.top);
        const target = Number(item.dataset.scale);
        const nextTop = next.getBoundingClientRect().top;
        const height = item.offsetHeight;
        // Наступна картка торкається низу цієї → p = 0; прилипла під нею (на 32 px нижче) → p = 1.
        const start = top + height;
        const end = top + 32;
        const p = Math.min(1, Math.max(0, (start - nextTop) / (start - end)));
        item.style.transform = p > 0 ? `scale(${1 - (1 - target) * p})` : "";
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

  return (
    <ul ref={listRef} className="m-0 flex list-none flex-col gap-6 p-0">
      {children}
    </ul>
  );
}
