"use client";

import { useEffect, useRef, useState } from "react";

const colors = [
  ["canvas", "bg-canvas"],
  ["surface", "bg-surface"],
  ["line", "bg-line"],
  ["accent", "bg-accent"],
  ["ink", "bg-ink"],
  ["ink-muted", "bg-ink-muted"],
  ["danger", "bg-danger"],
] as const;

const texts = [
  ["caption", "text-caption"],
  ["body", "text-body"],
  ["lead", "text-lead"],
  ["heading", "text-heading font-display"],
  ["title", "text-title font-display"],
  ["display", "text-display font-display uppercase"],
  ["button", "text-button uppercase"],
  ["label", "text-label uppercase"],
] as const;

const spaces = [
  ["2 (8)", "w-2"],
  ["3 (12)", "w-3"],
  ["4 (16)", "w-4"],
  ["6 (24)", "w-6"],
  ["8 (32)", "w-8"],
] as const;

/** Живе значення змінної з @theme: нічого не вписано вручну. */
function Value({ name }: { name: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState("");
  useEffect(() => {
    if (ref.current) {
      setValue(getComputedStyle(ref.current).getPropertyValue(name).trim());
    }
  }, [name]);
  return (
    <span ref={ref} className="text-caption text-ink-muted">
      {name}: {value}
    </span>
  );
}

function Swatches({ theme }: { theme?: "dark" }) {
  return (
    <div
      data-theme={theme}
      className="grid grid-cols-2 gap-4 bg-canvas p-6 text-ink md:grid-cols-4"
    >
      {colors.map(([name, cls]) => (
        <div key={name} className="flex flex-col gap-2">
          <div className={`${cls} border border-ink-muted p-8`} />
          <span className="text-body">{name}</span>
          <Value name={`--color-${name}`} />
        </div>
      ))}
    </div>
  );
}

export function TokenSheet() {
  return (
    <div className="flex flex-col gap-8 p-8 text-ink">
      <section className="flex flex-col gap-4">
        <h2 className="text-heading font-display">Кольори</h2>
        <p className="text-caption text-ink-muted">Світла тема</p>
        <Swatches />
        <p className="text-caption text-ink-muted">
          Темна тема: data-theme=&quot;dark&quot;
        </p>
        <Swatches theme="dark" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading font-display">Шкала тексту</h2>
        {texts.map(([name, cls]) => (
          <div
            key={name}
            className="flex flex-col gap-2 border-b border-line pb-4"
          >
            <span className="text-caption text-ink-muted">text-{name}</span>
            <span className={cls}>Нумерологія Наталії</span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading font-display">Радіуси</h2>
        <div className="flex gap-4">
          {(["control", "card"] as const).map((r) => (
            <div key={r} className="flex flex-col gap-2">
              <div
                className={`border border-ink-muted bg-surface p-8 ${
                  r === "control" ? "rounded-control" : "rounded-card"
                }`}
              />
              <span className="text-body">rounded-{r}</span>
              <Value name={`--radius-${r}`} />
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading font-display">Пропорції</h2>
        <div className="grid grid-cols-3 gap-4">
          {(["hero", "portrait", "cover"] as const).map((a) => (
            <div key={a} className="flex flex-col gap-2">
              <div
                className={`border border-ink-muted bg-surface ${
                  { hero: "aspect-hero", portrait: "aspect-portrait", cover: "aspect-cover" }[a]
                }`}
              />
              <span className="text-body">aspect-{a}</span>
              <Value name={`--aspect-${a}`} />
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading font-display">Розміри</h2>
        <div className="flex flex-col gap-2">
          <div className="aspect-portrait w-avatar border border-ink-muted bg-surface" />
          <span className="text-body">w-avatar</span>
          <Value name="--spacing-avatar" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading font-display">Відступи</h2>
        {spaces.map(([name, cls]) => (
          <div key={name} className="flex items-center gap-4">
            <div className={`${cls} h-8 bg-accent`} />
            <span className="text-body">{name}</span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading font-display">Розкладка</h2>
        <p className="text-caption text-ink-muted">
          Лише для сторінок: max-w-page і py-section (64 px, на мобільному 48 px; від md 768).
        </p>
        <Value name="--container-page" />
        <Value name="--spacing-section" />
      </section>
    </div>
  );
}
