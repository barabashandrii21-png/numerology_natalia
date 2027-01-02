import { getPublishedServices } from "@/lib/work";
import { Button } from "../Button";
import { WorkCard } from "../WorkCard";
import { SectionHeading } from "./SectionHeading";
import { StackList } from "./StackList";

/**
 * Секція «Консультації»: картки з адмінки Keystatic (колекція Work, тип «Послуга», лише опубліковані,
 * за полем «Порядок»). Додати чи сховати картку можна в адмінці (галочка Draft).
 * Картка веде до форми заявки з уже вписаною послугою. Картки лягають стопкою при прокрутці. Якір `#consultations`.
 */
/** Формат з адмінки в один рядок → два рядки в смузі картки: «Аудіоповідомлення» / «40+ хвилин». */
function twoLines(format: string) {
  return format.replace(/,\s*/, "\n").replace(/ (?=[^ ]*$)/, "\u00a0");
}

export async function Consultations() {
  const visible = await getPublishedServices();
  return (
    <section
      id="consultations"
      aria-labelledby="consultations-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <SectionHeading id="consultations-title">Консультації</SectionHeading>
        {/*
          Ефект стопки: картки прилипають (sticky), наступна наїжджає на попередню, а над
          нею лишається «закладка» з назвою (32 px). Клік по закладці відкриває картку (StackList прокручує до неї). Попередні картки ще й трохи зменшуються
          (це робить StackList).
          Кількість карток довільна: зсув і масштаб рахуються від позиції картки.
        */}
        <StackList>
          {visible.map((item, index) => (
            <li
              key={item.slug}
              data-reveal=""
              className="sticky flex flex-col"
              style={{ top: `${32 + 40 * index}px` }}
              data-top={32 + 40 * index}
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
                  description={item.summary}
                  price={item.price}
                  format={twoLines(item.format)}
                  cover={item.cover}
                  tags={[...item.tags]}
                  href={`/contacts?service=${item.slug}`}
                  action="Замовити цей розбір"
                />
              </div>
            </li>
          ))}
        </StackList>
        <div data-reveal="" className="grid md:flex">
          <Button size="lg" href="/contacts" className="w-full md:w-auto">
            Записатися на консультацію
          </Button>
        </div>
      </div>
    </section>
  );
}
