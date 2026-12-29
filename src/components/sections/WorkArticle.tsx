import { Words } from "@/components/motion/Words";
import Image from "next/image";
import { Button } from "../Button";
import { WorkBody } from "./WorkBody";

export interface WorkArticleEntry {
  title: string;
  kind: "service" | "case";
  role: string;
  summary: string;
  price: string;
  format: string;
  year: number | null;
  tags: readonly string[];
  cover: string | null;
  coverAlt: string;
}

/**
 * Стаття: заголовок, роль, обкладинка й текст; для послуги ще вартість, формат і кнопка запису. Її малюють і публічна
 * сторінка `/work/[slug]`, і превʼю чернетки (тоді `imageBase` веде до картинок на GitHub,
 * бо новий коміт ще не задеплоєний).
 */
export function WorkArticle({
  entry,
  content,
  sizes,
  imageBase = "",
}: {
  entry: WorkArticleEntry;
  content: string;
  sizes: Record<string, { width: number; height: number }>;
  imageBase?: string;
}) {
  const isService = entry.kind === "service";
  return (
    <article className="bg-canvas px-6 py-section text-ink md:px-gutter">
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <header className="flex flex-col gap-4">
          <div data-reveal="" className="text-caption uppercase text-ink-muted">
            {[entry.year, ...entry.tags].filter(Boolean).join(" · ")}
          </div>
          <h1 data-reveal="title" className="font-display text-title text-ink">
            <Words>{entry.title}</Words>
          </h1>
          <p data-reveal="" className="m-0 text-body text-ink-muted lg:text-lead">{entry.summary}</p>
          {entry.role ? (
            <div data-reveal="" className="text-body text-ink">
              Роль: {entry.role}
            </div>
          ) : null}
          {isService ? (
            <dl data-reveal="" className="m-0 flex flex-col gap-3 bg-line px-6 py-4 md:flex-row md:items-center md:gap-6">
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
          ) : null}
        </header>
        {entry.cover ? (
          <div data-reveal="photo" data-parallax="" className="relative aspect-cover w-full overflow-hidden">
            <Image
              src={`${imageBase}${entry.cover}`}
              alt={entry.coverAlt}
              fill
              priority
              unoptimized={imageBase !== ""}
              sizes="(min-width: 1280px) 1120px, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="lg:w-2/3">
          <WorkBody content={content} sizes={sizes} imageBase={imageBase} />
        </div>
        {isService ? (
          <div data-reveal="" className="grid md:flex">
            <Button size="lg" href="/contacts" className="w-full md:w-auto">
              Записатися на консультацію
            </Button>
          </div>
        ) : null}
      </div>
    </article>
  );
}
