import Image from "next/image";
import { about, type AboutBlock, type AboutPhoto } from "@/content/about";
import { Button } from "../Button";
import { CertificateGallery } from "./CertificateGallery";

const position = (photo: AboutPhoto) =>
  photo.focus === "center" ? "object-center" : "object-top";

const sizes = "(min-width: 1280px) 400px, (min-width: 1024px) 30vw, 60vw";

/**
 * Блок з текстом і парою фото в редакційному стилі: велике фото й менше, що
 * перекриває його. Блоки чергуються (фото ліворуч, потім праворуч). Від lg два
 * стовпці, нижче lg фото над текстом.
 */
function Block({ block, flip }: { block: AboutBlock; flip: boolean }) {
  const [main, second] = block.photos;
  const secondPortrait = second.aspect === "portrait";
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-8">
      <div
        className={`grid grid-cols-12 items-end ${flip ? "lg:order-2" : ""}`}
      >
        <Image
          src={main.src}
          alt={main.alt}
          sizes={sizes}
          className={`col-span-8 col-start-1 row-start-1 aspect-portrait w-full object-cover ${position(main)}`}
        />
        <Image
          src={second.src}
          alt={second.alt}
          sizes={sizes}
          className={[
            "relative z-10 row-start-1 w-full border-8 border-canvas object-cover",
            position(second),
            secondPortrait
              ? "col-span-5 col-start-8 aspect-portrait"
              : "col-span-6 col-start-7 aspect-hero",
          ].join(" ")}
        />
      </div>
      <div className="flex max-w-xl flex-col gap-4 lg:px-8">
        <h2 className="font-display text-heading text-ink">{block.title}</h2>
        <div className="flex flex-col gap-4 text-body text-ink-muted">
          {block.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Сторінка «Про мене»: вступ, три блоки з фото, факти й кнопка. Тексти: `src/content/about.ts`. */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <div className="flex max-w-3xl flex-col gap-6">
          <h1 id="about-title" className="font-display text-display uppercase text-ink">
            {about.title}
          </h1>
          <p className="text-lead text-ink">{about.lead}</p>
        </div>

        <div className="flex flex-col gap-8 md:gap-8 lg:gap-8">
          {about.blocks.map((block, i) => (
            <Block key={block.title} block={block} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="flex flex-col gap-6 border-t border-line pt-6">
          <h2 className="font-display text-heading text-ink">
            {about.certificatesTitle}
          </h2>
          <CertificateGallery certificates={about.certificates} />
        </div>

        <dl className="m-0 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {about.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-3 border border-line px-6 py-8 md:px-4 lg:px-8"
            >
              <dd className="m-0 order-1 font-display text-display text-ink">
                {fact.value}
              </dd>
              <dt className="order-2 text-label uppercase text-ink-muted">
                {fact.label}
              </dt>
            </div>
          ))}
        </dl>
        <div>
          <Button size="lg" href="/contacts" className="w-full md:w-auto">
            {about.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
