import sharedCover from "@/assets/hero.jpg";
import { consultations } from "@/content/consultations";
import { WorkCard } from "../WorkCard";

/**
 * Секція «Консультації»: картки з `src/content/consultations.ts`.
 * Картка веде до форми заявки. Якір `#consultations`.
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
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
          {consultations
            .filter((item) => !item.hidden)
            .map((item) => (
              <li key={item.title} className="grid">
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
