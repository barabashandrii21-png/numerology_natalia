import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WorkBody } from "@/components/sections/WorkBody";
import { defaultOgImage } from "@/lib/seo";
import { getPublishedWork, getWork } from "@/lib/work";

/** Сторінка кейсу читає params і файли під час збірки; блокуюча навігація тут допустима. */
export const instant = false;

export async function generateStaticParams() {
  const items = await getPublishedWork();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) return {};
  const { entry } = work;
  return {
    title: entry.title,
    description: entry.summary,
    openGraph: {
      title: entry.title,
      description: entry.summary,
      // своя картинка з адмінки, а якщо її немає, то спільна
      images: [{ url: entry.ogImage ?? defaultOgImage, width: 1200, height: 630 }],
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();
  const { entry, content, sizes } = work;
  const others = (await getPublishedWork()).filter((item) => item.slug !== slug);

  return (
    <main>
      <article className="bg-canvas px-6 py-section text-ink md:px-gutter">
        <div className="mx-auto flex max-w-page flex-col gap-8">
          <header className="flex flex-col gap-4">
            <div className="text-caption uppercase text-ink-muted">
              {[entry.year, ...entry.tags].filter(Boolean).join(" · ")}
            </div>
            <h1 className="font-display text-title text-ink">{entry.title}</h1>
            <p className="m-0 text-body text-ink-muted lg:text-lead">{entry.summary}</p>
            <dl className="m-0 flex flex-col gap-3 bg-line px-6 py-4 md:flex-row md:items-center md:gap-6">
              <div>
                <dt className="sr-only">Вартість</dt>
                <dd className="m-0 font-display text-heading">{entry.price}</dd>
              </div>
              <div aria-hidden="true" className="h-px w-full bg-ink-muted md:h-auto md:w-px md:self-stretch" />
              <div>
                <dt className="sr-only">Формат</dt>
                <dd className="m-0 text-label uppercase">{entry.format}</dd>
              </div>
            </dl>
          </header>
          {entry.cover ? (
            <div className="relative aspect-cover w-full overflow-hidden">
              <Image
                src={entry.cover}
                alt={entry.coverAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1120px, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}
          <div className="lg:w-2/3">
            <WorkBody content={content} sizes={sizes} />
          </div>
          <div className="grid md:flex">
            <Button size="lg" href="/contacts" className="w-full md:w-auto">
              Записатися на консультацію
            </Button>
          </div>
        </div>
      </article>

      {others.length > 0 ? (
        <section
          aria-labelledby="other-work-title"
          className="bg-canvas px-6 pb-section text-ink md:px-gutter"
        >
          <div className="mx-auto flex max-w-page flex-col gap-8">
            <SectionHeading id="other-work-title">Інші розбори</SectionHeading>
            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0">
              {others.map((item) => (
                <li key={item.slug}>
                  <WorkCard
                    title={item.title}
                    description={item.summary}
                    price={item.price}
                    format={item.format}
                    year={item.year}
                    tags={[...item.tags]}
                    cover={item.cover}
                    coverAlt={item.coverAlt}
                    href={`/work/${item.slug}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
