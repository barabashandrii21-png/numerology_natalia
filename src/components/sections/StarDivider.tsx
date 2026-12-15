"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Лінія із зірочкою під заголовком розділу. Коли вона вперше з'являється на екрані,
 * зірочка один раз обертається на 360° і трохи збільшується, потім стає на місце
 * (`star-spin` у globals.css). Без руху при `prefers-reduced-motion`.
 */
export function StarDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="flex w-full max-w-xs items-center gap-3 text-ink"
    >
      <span className="h-px flex-1 bg-line" />
      <svg
        viewBox="0 0 24 24"
        className={`size-4 shrink-0 fill-current ${played ? "star-spin" : ""}`}
      >
        <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
      </svg>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
