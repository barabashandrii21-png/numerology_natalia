import { reviews } from "@/content/reviews";
import { Button } from "./Button";
import { ReviewCard } from "./ReviewCard";
import { SectionHeading } from "./sections/SectionHeading";

/** Секція «Відгуки»: дані беруться з `src/content/reviews.ts`. Анкор `#reviews`. */
export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <SectionHeading id="reviews-title">Відгуки</SectionHeading>
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <li key={`${review.name}-${i}`} data-reveal="">
              <ReviewCard {...review} />
            </li>
          ))}
        </ul>
        <div data-reveal="" className="grid md:flex">
          <Button size="lg" href="/contacts" className="w-full md:w-auto">
            Написати мені
          </Button>
        </div>
      </div>
    </section>
  );
}
