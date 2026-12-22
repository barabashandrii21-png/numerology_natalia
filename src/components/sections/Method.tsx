import Image from "next/image";
import methodImage from "@/assets/method.jpg";
import { method } from "@/content/method";
import { SectionHeading } from "./SectionHeading";

/** Секція «Метод»: що таке Матриця долі. Якір `#method`. Тексти: `src/content/method.ts`. */
export function Method() {
  return (
    <section
      id="method"
      aria-labelledby="method-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <SectionHeading id="method-title">{method.title}</SectionHeading>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 text-body text-ink-muted">
              {method.paragraphs.map((text) => (
                <p key={text} data-reveal="">
                  {text}
                </p>
              ))}
            </div>
            <p data-reveal="" className="font-display text-heading text-ink">
              {method.highlight}
            </p>
          </div>
          <div data-reveal="photo" data-parallax="" className="w-full max-w-xl overflow-hidden lg:max-w-none">
            <Image
              src={methodImage}
              alt={method.imageAlt}
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              className="aspect-portrait w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
