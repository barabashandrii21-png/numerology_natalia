import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import { WorkCard } from "@/components/WorkCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { pageMetadata } from "@/lib/seo";
import { getPublishedWork } from "@/lib/work";

export const metadata = pageMetadata({
  title: "Розбори",
  description:
    "Розбори Матриці долі від нумеролога Наталі Барабаш: прогноз на рік, період, розбір запиту.",
});

export default async function WorkPage() {
  const items = await getPublishedWork();
  return (
    <PageTransition>
      <main>
        <PageMotion>
          <section
            aria-labelledby="work-title"
            className="bg-canvas px-6 py-section text-ink md:px-gutter"
          >
            <div className="mx-auto flex max-w-page flex-col gap-8">
              <SectionHeading as="h1" id="work-title">
                Розбори
              </SectionHeading>
              <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0">
                {items.map((item) => (
                  <li key={item.slug} data-reveal="">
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
        </PageMotion>
      </main>
    </PageTransition>
  );
}
