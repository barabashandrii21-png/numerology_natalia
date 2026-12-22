import { Words } from "@/components/motion/Words";
import { about, type AboutBlock } from "@/content/about";
import { Button } from "../Button";
import { PhotoPair } from "./PhotoPair";
import { CertificateGallery } from "./CertificateGallery";

/**
 * Блок з текстом і парою фото в редакційному стилі: велике фото й менше, що
 * перекриває його. Блоки чергуються (фото ліворуч, потім праворуч). Від lg два
 * стовпці, нижче lg фото над текстом.
 */
function Block({ block, flip }: { block: AboutBlock; flip: boolean }) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-8">
      <PhotoPair photos={block.photos} flip={flip} />
      <div className="flex max-w-xl flex-col gap-4 lg:px-8">
        <h2 data-reveal="title" className="font-display text-heading text-ink">
          <Words>{block.title}</Words>
        </h2>
        <div className="flex flex-col gap-4 text-body text-ink-muted">
          {block.paragraphs.map((text) => (
            <p key={text} data-reveal="">
              {text}
            </p>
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
          <h1
            data-reveal="title"
            id="about-title"
            className="font-display text-display uppercase text-ink"
          >
            <Words>{about.title}</Words>
          </h1>
          <p data-reveal="" className="text-lead text-ink">
            {about.lead}
          </p>
        </div>

        <div className="flex flex-col gap-8 md:gap-8 lg:gap-8">
          {about.blocks.map((block, i) => (
            <Block key={block.title} block={block} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <div data-reveal="line" aria-hidden="true" className="h-px bg-line" />
          <h2 data-reveal="title" className="font-display text-heading text-ink">
            <Words>{about.certificatesTitle}</Words>
          </h2>
          <CertificateGallery certificates={about.certificates} />
        </div>

        <dl className="m-0 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {about.facts.map((fact) => (
            <div
              key={fact.label}
              data-reveal=""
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
        <div data-reveal="" className="grid md:flex md:max-lg:justify-center">
          <Button size="lg" href="/contacts" className="w-full md:w-auto">
            {about.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
