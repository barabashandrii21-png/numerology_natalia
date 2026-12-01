"use client";

import Image from "next/image";
import heroImage from "@/assets/hero-original.jpeg";
import { Button } from "./Button";
import { Navigation } from "./Navigation";

const formats = ["Прогноз на рік", "Матриця особистості", "Дитяча матриця"];

/** Перехід до якоря секції (сторінок ще немає, тож без 404). */
const goTo = (hash: string) => () => {
  window.location.hash = hash;
};

/**
 * Перший екран. Темна тема: ті самі токени з темними значеннями.
 * Логотип-назва, рядок форматів і градієнт на фото це розкладка секції.
 */
export function Hero() {
  return (
    <section
      data-theme="dark"
      className="relative flex min-h-screen flex-col overflow-hidden bg-canvas text-ink"
    >
      <Image
        src={heroImage}
        alt="Наталя Барабаш за ноутбуком у плетеному кріслі"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      {/* Градієнт від canvas до прозорого: 0→45,5% ширини */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-linear-to-r from-canvas to-transparent"
        style={{ width: "45.5%" }}
      />

      <div className="relative flex w-full flex-1 flex-col px-6 md:px-gutter">
        <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
          <header className="flex items-center justify-between gap-6 py-8">
            <a href="#" className="font-display text-heading text-ink">
              Наталя Барабаш
            </a>
            <Navigation />
          </header>

          <div className="flex flex-1 flex-col justify-center py-8">
            <p className="text-label uppercase text-ink-muted">
              Нумеролог • Матриця Долі
            </p>
            <h1
              className="mt-6 font-display text-display uppercase text-ink"
              style={{ maxWidth: 620 }}
            >
              Розкрийте свою Матрицю Долі
            </h1>
            <p className="mt-6 text-lead text-ink" style={{ maxWidth: 460 }}>
              Персональний розбір Вашого шляху, талантів і стосунків: спокійно,
              конкретно, без зайвих слів.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <Button size="lg" onClick={goTo("#booking")}>
                Записатися на консультацію
              </Button>
              <Button variant="secondary" size="lg" onClick={goTo("#method")}>
                Про метод
              </Button>
            </div>
          </div>

          <ol
            className="mb-8 flex list-none flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-label uppercase text-ink"
            style={{ maxWidth: 737 }}
          >
            {formats.map((format, i) => (
              <li key={format} className="flex gap-3">
                <span className="text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {format}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
