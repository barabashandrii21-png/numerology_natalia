"use client";

import { useEffect, useRef, useState } from "react";

/** Пауза між обертаннями зірочки, поки вона на екрані (мс). */
const REPEAT_MS = 5000;

/**
 * Лінія із зірочкою під заголовком розділу. Щойно вона з'являється на екрані,
 * зірочка обертається на 360° і трохи збільшується, потім стає на місце
 * (`star-spin` у globals.css). Поки лінія лишається на екрані, рух повторюється
 * кожні 5 секунд; поза екраном таймер зупинено. Без руху при `prefers-reduced-motion`.
 */
export function StarDivider() {
  const ref = useRef<HTMLDivElement>(null);
  /** Лічильник обертань: зміна `key` перезапускає CSS-анімацію. 0 — ще не грала. */
  const [spins, setSpins] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (timer) return;
          setSpins((n) => n + 1);
          timer = setInterval(() => setSpins((n) => n + 1), REPEAT_MS);
        } else {
          stop();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="flex w-full max-w-xs items-center gap-3 text-ink"
    >
      <span data-reveal="line" className="h-px flex-1 bg-line" />
      <svg
        key={spins}
        viewBox="0 0 24 24"
        className={`size-4 shrink-0 fill-current ${spins > 0 ? "star-spin" : ""}`}
      >
        <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
      </svg>
      <span data-reveal="line" className="h-px flex-1 bg-line" />
    </div>
  );
}
