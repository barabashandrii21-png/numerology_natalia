import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkCard } from "@/components/WorkCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WorkArticle } from "@/components/sections/WorkArticle";
import { defaultOgImage } from "@/lib/seo";
import { getPublishedCases, getWork } from "@/lib/work";

/** Сторінка кейсу читає params і файли під час збірки; блокуюча навігація тут допустима. */
export const instant = false;

export async function generateStaticParams() {
  const items = await getPublishedCases();
  // З cacheComponents порожній список ламає збірку, тож без кейсів віддаємо адресу-заглушку (404).
  if (items.length === 0) return [{ slug: "__none__" }];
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
  const others = (await getPublishedCases()).filter((item) => item.slug !== slug);

  return (
    <PageTransition>
      <main>
        <PageMotion>
          <WorkArticle entry={entry} content={content} sizes={sizes} />

          {others.length > 0 ? (
            <section
              aria-labelledby="other-work-title"
              className="bg-canvas px-6 pb-section text-ink md:px-gutter"
            >
              <div className="mx-auto flex max-w-page flex-col gap-8">
                <SectionHeading id="other-work-title">Інші кейси</SectionHeading>
                <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0">
                  {others.map((item) => (
                    <li key={item.slug} data-reveal="">
                      <WorkCard
                        title={item.title}
                        description={item.summary}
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
        </PageMotion>
      </main>
    </PageTransition>
  );
}
