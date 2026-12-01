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
 * Логотип-назва, рядок форматів і градієнти це розкладка секції.
 * Від lg фото фоном, текст поверх. Нижче lg фото окремим блоком зверху
 * (md: aspect-hero, мобільний: aspect-portrait), текст під ним на canvas.
 */
export function Hero() {
  return (
    <section
      data-theme="dark"
      className="relative flex flex-col overflow-hidden bg-canvas text-ink lg:min-h-screen"
    >
      <div className="relative aspect-portrait md:aspect-hero lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src={heroImage}
          alt="Наталя Барабаш за ноутбуком у плетеному кріслі"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "75% 50%" }}
        />
        {/* Від lg: градієнт від canvas до прозорого, 0→45,5% ширини */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden bg-linear-to-r from-canvas to-transparent lg:block"
          style={{ width: "45.5%" }}
        />
        {/* Нижче lg: тінь згори під шапкою й перехід у canvas знизу */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 bg-linear-to-b from-canvas to-transparent lg:hidden"
          style={{ height: "25%" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 bg-linear-to-t from-canvas to-transparent lg:hidden"
          style={{ height: "40%" }}
        />
      </div>

      <div className="absolute inset-x-0 top-0 z-20 px-6 md:px-gutter">
        <header className="relative mx-auto flex max-w-page items-center justify-between gap-6 py-8">
          <a
            href="#"
            className="whitespace-nowrap font-display text-heading text-ink"
          >
            Наталя Барабаш
          </a>
          <Navigation />
        </header>
      </div>

      <div className="relative flex w-full flex-1 flex-col px-6 md:px-gutter">
        <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
          <div className="flex flex-1 flex-col justify-center py-8">
            <p className="text-label uppercase text-ink-muted">
              Нумеролог • Матриця Долі
            </p>
            <h1
              className="mt-6 font-display text-display uppercase text-ink"
              style={{ maxWidth: 620 }}
            >
              Розкрийте свою{" "}
              <span className="whitespace-nowrap">Матрицю Долі</span>
            </h1>
            <p className="mt-6 text-lead text-ink" style={{ maxWidth: 460 }}>
              Персональний розбір Вашого шляху, талантів і стосунків: спокійно,
              конкретно, без зайвих слів.
            </p>
            <div className="mt-8 flex flex-col gap-6 md:flex-row">
              <Button
                size="lg"
                className="w-full md:w-auto"
                onClick={goTo("#booking")}
              >
                Записатися на консультацію
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full md:w-auto"
                onClick={goTo("#method")}
              >
                Про метод
              </Button>
            </div>
          </div>

          <ol
            className="mb-8 flex list-none flex-col gap-3 border-t border-line pt-6 text-label uppercase text-ink lg:flex-row lg:gap-8"
            style={{ maxWidth: 737 }}
          >
            {formats.map((format, i) => (
              <li key={format} className="flex gap-3 whitespace-nowrap">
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
