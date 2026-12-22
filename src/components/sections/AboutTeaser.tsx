import Image from "next/image";
import { about } from "@/content/about";
import { Button } from "../Button";
import { SectionHeading } from "./SectionHeading";

const photo = about.blocks[0].photos[0];

/**
 * Секція «Про мене» на головній: фото й короткий текст, кнопка веде на `/about`.
 * Текст і фото беруться з `src/content/about.ts`. Від lg два стовпці, нижче lg фото над текстом.
 */
export function AboutTeaser() {
  return (
    <section
      id="about-teaser"
      aria-labelledby="about-teaser-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <SectionHeading id="about-teaser-title">{about.title}</SectionHeading>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div data-reveal="photo" data-parallax="" className="w-full max-w-xl overflow-hidden lg:max-w-none">
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              className="aspect-portrait w-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 text-body text-ink-muted">
              {about.teaser.paragraphs.map((text) => (
                <p key={text} data-reveal="">
                  {text}
                </p>
              ))}
            </div>
            <div data-reveal="" className="grid md:flex">
              <Button variant="secondary" size="lg" href="/about" className="w-full md:w-auto">
                {about.teaser.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
