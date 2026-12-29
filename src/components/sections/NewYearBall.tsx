"use client";

import { useSyncExternalStore } from "react";

/** Святковий декор: після цієї дати (14 січня 2027 включно) куля сама зникає. */
const HIDE_FROM = new Date(2027, 0, 15);

const subscribe = () => () => {};
// Дату знає лише браузер: сторінки статичні, тому на сервері кулі немає.
const isSeason = () => new Date() < HIDE_FROM;
const onServer = () => false;

/**
 * Новорічна куля «2027» на нитці біля логотипа в шапці, повільно хитається (`globals.css`).
 * Лише декор: прихована від екранних читачів і не перехоплює кліки.
 */
export function NewYearBall() {
  const visible = useSyncExternalStore(subscribe, isSeason, onServer);
  if (!visible) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 80"
      className="new-year-ball pointer-events-none absolute -top-8 left-full ml-3"
    >
      <line x1="28" y1="0" x2="28" y2="24" className="stroke-accent" />
      <rect x="23" y="22" width="10" height="7" className="fill-accent" />
      <circle cx="28" cy="53" r="25" strokeWidth="1.5" className="fill-canvas stroke-ink" />
      <text x="28" y="59" textAnchor="middle" className="fill-ink font-display text-body">
        2027
      </text>
    </svg>
  );
}
