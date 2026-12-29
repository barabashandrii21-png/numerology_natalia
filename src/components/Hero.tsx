import { Words } from "@/components/motion/Words";
import Image from "next/image";
import heroImage from "@/assets/hero.jpg";
import { Button } from "./Button";

const formats = ["Прогноз на рік", "Матриця особистості", "Дитяча матриця"];

/**
 * Перший екран (шапка спільна, `SiteHeader`, лежить поверх фото). Темна тема: ті самі токени з темними значеннями.
 * Логотип-назва, рядок форматів і градієнти це розкладка секції.
 * Від lg фото фоном, текст поверх. Нижче lg фото окремим блоком зверху
 * (md: aspect-hero, мобільний: aspect-portrait), текст під ним на canvas.
 */
export function Hero() {
  return (
    <section
      data-intro=""
      data-theme="dark"
      className="relative flex flex-col overflow-hidden bg-canvas text-ink lg:min-h-screen"
    >
      <div
        data-reveal="photo"
        className="relative aspect-portrait md:aspect-hero lg:absolute lg:inset-0 lg:aspect-auto"
      >
        <Image
          src={heroImage}
          alt="Наталя Барабаш за ноутбуком у плетеному кріслі"
          fill
          priority
          sizes="100vw"
          className="hero-photo object-cover"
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

      <div className="relative flex w-full flex-1 flex-col px-6 md:px-gutter">
        <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
          {/* Від lg шапка лежить поверх hero: місце під неї, щоб на невисокому екрані текст не наїжджав */}
          <div aria-hidden="true" className="hidden h-8 shrink-0 box-content py-8 lg:block" />
          <div className="flex flex-1 flex-col justify-center py-8">
            <p data-reveal="" className="text-label uppercase text-ink-muted">
              Нумеролог • Матриця Долі
            </p>
            <h1
              data-reveal="title"
              className="mt-6 font-display text-display uppercase text-ink"
              style={{ maxWidth: 620 }}
            >
              <span className="md:block">
                <Words>Ваша дата</Words>
              </span>{" "}
              {/* Нерозривний пробіл: тире не починає новий рядок */}
              <span className="md:block">
                <Words>{"народження\u00a0—"}</Words>
              </span>{" "}
              <span className="md:block">
                <Words>більше, ніж цифри</Words>
              </span>
            </h1>
            <p data-reveal="" className="mt-6 text-lead text-ink" style={{ maxWidth: 460 }}>
              Допоможу прочитати у ній Ваші таланти, уроки та можливості. Просто
              й зрозуміло.
            </p>
            <div data-reveal="" className="mt-8 flex flex-col gap-6 md:flex-row">
              <Button
                size="lg"
                className="w-full md:w-auto"
                href="/contacts"
              >
                Записатися на консультацію
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full md:w-auto"
                href="#method"
              >
                Про метод
              </Button>
            </div>
          </div>

          <div className="mb-8 flex flex-col gap-6" style={{ maxWidth: 737 }}>
            <div data-reveal="line" aria-hidden="true" className="h-px bg-line" />
            <ol className="flex list-none flex-col gap-3 text-label uppercase text-ink lg:flex-row lg:gap-8">
            {formats.map((format, i) => (
              <li key={format} data-reveal="" className="flex gap-3 whitespace-nowrap">
                <span className="text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {format}
              </li>
            ))}
          </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
