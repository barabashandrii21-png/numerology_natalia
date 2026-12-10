import sharedCover from "@/assets/hero.jpg";
import { consultations } from "@/content/consultations";
import { WorkCard } from "../WorkCard";

/**
 * Секція «Консультації»: картки з `src/content/consultations.ts`.
 * Картка веде до форми заявки. Картки лягають стопкою при прокрутці. Якір `#consultations`.
 */
export function Consultations() {
  return (
    <section
      id="consultations"
      aria-labelledby="consultations-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <h2
          id="consultations-title"
          className="font-display text-heading text-ink"
        >
          Консультації
        </h2>
        {/*
          Ефект стопки: картки прилипають (sticky) і наступна наїжджає на попередню,
          лишаючи зверху краєчок 16 px. Кількість карток довільна: зсув рахується від індексу.
          Основа працює без JS у всіх браузерах.
        */}
        <ul className="m-0 flex list-none flex-col gap-6 p-0">
          {consultations
            .filter((item) => !item.hidden)
            .map((item, index) => (
              <li
                key={item.title}
                className="sticky grid"
                style={{ top: `${32 + 16 * index}px` }}
              >
                <WorkCard
                  title={item.title}
                  description={item.description}
                  price={item.price}
                  duration={item.duration}
                  cover={item.cover ?? sharedCover}
                  href="#contacts"
                />
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
