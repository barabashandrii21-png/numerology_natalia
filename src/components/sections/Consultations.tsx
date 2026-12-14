import sharedCover from "@/assets/hero.jpg";
import { consultations } from "@/content/consultations";
import { Button } from "../Button";
import { WorkCard } from "../WorkCard";
import { StackList } from "./StackList";

/**
 * Секція «Консультації»: картки з `src/content/consultations.ts`.
 * Картка веде до форми заявки. Картки лягають стопкою при прокрутці. Якір `#consultations`.
 */
export function Consultations() {
  const visible = consultations.filter((item) => !item.hidden);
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
          Ефект стопки: картки прилипають (sticky), наступна наїжджає на попередню, а над
          нею лишається «закладка» з назвою (32 px). Клік по закладці відкриває картку (StackList прокручує до неї). Попередні картки ще й трохи зменшуються
          (це робить StackList).
          Кількість карток довільна: зсув і масштаб рахуються від позиції картки.
        */}
        <StackList>
          {visible.map((item, index) => (
            <li
              key={item.title}
              className="sticky flex flex-col"
              style={{ top: `${32 + 32 * index}px` }}
              data-top={32 + 32 * index}
              data-scale={1 - 0.03 * (visible.length - 1 - index)}
            >
              <button
                type="button"
                data-stack-tab
                aria-label={`Показати картку: ${item.title}`}
                style={{
                  marginLeft: "calc((1 - var(--stack-scale, 1)) * 50%)",
                  maxWidth: "calc(100% - (1 - var(--stack-scale, 1)) * 50%)",
                }}
                className="block h-8 cursor-pointer self-start truncate whitespace-nowrap border border-b-0 border-line bg-line px-3 text-left text-caption uppercase leading-8 text-ink outline-offset-2 hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent md:px-4 md:text-label"
              >
                {item.title}
              </button>
              <div
                className="origin-top"
                style={{ transform: "scale(var(--stack-scale, 1))" }}
              >
                <WorkCard
                  title={item.title}
                  description={item.description}
                  price={item.price}
                  format={item.format}
                  cover={item.cover ?? sharedCover}
                  href="/contacts"
                />
              </div>
            </li>
          ))}
        </StackList>
        <div className="flex">
          <Button size="lg" href="/contacts" className="w-full md:w-auto">
            Записатися на консультацію
          </Button>
        </div>
      </div>
    </section>
  );
}
