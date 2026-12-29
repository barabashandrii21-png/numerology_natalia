import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import { WorkCard } from "@/components/WorkCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { pageMetadata } from "@/lib/seo";
import { getPublishedCases } from "@/lib/work";

export const metadata = pageMetadata({
  title: "Кейси",
  description:
    "Кейси про те, як зроблено сайт нумеролога Наталі Барабаш: задачі, рішення й висновки.",
});

export default async function WorkPage() {
  const items = await getPublishedCases();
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
                Кейси
              </SectionHeading>
              <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0">
                {items.map((item) => (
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
        </PageMotion>
      </main>
    </PageTransition>
  );
}
