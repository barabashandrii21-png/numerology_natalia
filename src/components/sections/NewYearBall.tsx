"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";

/** Святковий декор: після цієї дати (14 січня 2027 включно) куля сама зникає. */
const HIDE_FROM = new Date(2027, 0, 15);

/** Сніжинки: зсув убік і вниз (px), розмір і затримка (мс). Сталі, щоб рендер не залежав від випадку. */
const FLAKES = [
  [-30, 70, 4, 0], [-18, 96, 6, 120], [-8, 64, 3, 260], [2, 110, 5, 40],
  [12, 82, 3, 200], [22, 100, 4, 90], [32, 72, 5, 300], [-24, 50, 3, 340],
  [8, 56, 4, 420], [28, 46, 3, 160], [-12, 120, 4, 380], [18, 124, 3, 480],
];

const subscribe = () => () => {};
// Дату знає лише браузер: сторінки статичні, тому на сервері кулі немає.
const isSeason = () => new Date() < HIDE_FROM;
const onServer = () => false;

/**
 * Новорічна куля «2027» на нитці біля логотипа в шапці, повільно хитається (`globals.css`).
 * Кнопка: натискання струшує з кулі трохи снігу.
 */
export function NewYearBall() {
  const visible = useSyncExternalStore(subscribe, isSeason, onServer);
  // Номер натискання: новий `key` перезапускає анімацію снігу.
  const [burst, setBurst] = useState(0);
  if (!visible) return null;

  return (
    <div className="absolute -top-8 left-full ml-3">
      <button
        type="button"
        aria-label="Струсити сніг з новорічної кулі"
        onClick={() => setBurst((n) => n + 1)}
        className="block cursor-pointer rounded-control outline-accent outline-offset-2 transition-transform duration-200 ease-out focus-visible:outline-2 motion-safe:hover:scale-105 motion-safe:active:scale-95"
      >
      <svg
        aria-hidden="true"
        viewBox="0 0 56 80"
        className="new-year-ball block"
      >
        <line x1="28" y1="0" x2="28" y2="24" className="stroke-accent" />
        <rect x="23" y="22" width="10" height="7" className="fill-accent" />
        <circle cx="28" cy="53" r="25" strokeWidth="1.5" className="fill-canvas stroke-ink" />
        <text x="28" y="59" textAnchor="middle" className="fill-ink font-display text-body">
          2027
        </text>
      </svg>
      </button>
      {burst > 0 ? (
        <span key={burst} aria-hidden="true" className="pointer-events-none absolute inset-0">
          {FLAKES.map(([dx, dy, size, delay]) => (
            <span
              key={`${dx}-${dy}`}
              className="snowflake bg-accent"
              style={
                {
                  "--dx": `${dx}px`,
                  "--dy": `${dy}px`,
                  width: size,
                  height: size,
                  animationDelay: `${delay}ms`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      ) : null}
    </div>
  );
}
