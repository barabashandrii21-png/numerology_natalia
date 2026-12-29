import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";

export interface WorkCardProps {
  /** Назва консультації. */
  title: string;
  /** Короткий опис, 1–3 речення. */
  description: string;
  /** Вартість консультації, наприклад «1 500 грн». Без `price` і `format` смуги внизу немає. */
  price?: string;
  /**
   * Формат, готовий текст. Символ `\n` переносить рядок, наприклад
   * «Аудіоповідомлення\n40+ хвилин» (між «40+» і «хвилин» став нерозривний пробіл).
   */
  format?: string;
  /** Обкладинка: статичний імпорт з `src/assets` або адреса зі `public/` (дані з адмінки). */
  cover: StaticImageData | string;
  /** Рік, необов'язково: показується в рядку над назвою. */
  year?: number;
  /** Теги, необов'язково: показуються в рядку над назвою через крапку. */
  tags?: string[];
  /** Адреса сторінки консультації. */
  href: string;
  /** Опис обкладинки. Порожній, бо назва вже є в посиланні. */
  coverAlt?: string;
}

/**
 * Картка консультації: клікабельна, з обкладинкою, описом, вартістю й форматом.
 * Текстова частина завжди в темній темі (`data-theme="dark"`), на hover трохи світліша (`surface`).
 * Нижче lg вертикальна (фото зверху), від lg горизонтальна (текст ліворуч, фото праворуч).
 * Внизу на всю ширину смуга `line` з вартістю й форматом: нижче md в стовпчик
 * (горизонтальна лінія між ними), від md в рядок (вертикальна лінія).
 */
export function WorkCard({
  title,
  description,
  price,
  format,
  cover,
  year,
  tags = [],
  href,
  coverAlt = "",
}: WorkCardProps) {
  const meta = [year, ...tags].filter(Boolean).join(" · ");
  return (
    <Link
      href={href}
      className="group flex flex-col border border-line bg-canvas text-ink rounded-card outline-accent outline-offset-2 transition duration-200 ease-out hover:border-ink-muted focus-visible:outline-2 active:border-ink"
    >
      <div className="flex flex-col lg:flex-row-reverse">
        <div className="relative aspect-cover w-full overflow-hidden rounded-card lg:w-1/2 lg:shrink-0">
          <Image
            src={cover}
            alt={coverAlt}
            fill
            sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover transition duration-300 ease-out motion-safe:group-hover:scale-105"
          />
        </div>
        <div
          data-theme="dark"
          className="flex grow flex-col gap-3 bg-canvas p-6 text-ink transition-colors duration-200 ease-out group-hover:bg-surface lg:w-1/2 lg:justify-center lg:p-8"
        >
          {meta ? <div className="text-caption uppercase text-ink-muted">{meta}</div> : null}
          <div role="heading" aria-level={3} className="font-display text-heading">
            {title}
          </div>
          <div className="text-body text-ink-muted lg:text-lead">{description}</div>
        </div>
      </div>
      {price || format ? (
        <dl className="m-0 flex flex-col gap-3 bg-line px-6 py-4 text-ink md:flex-row md:items-center md:gap-6 lg:px-8">
          {price ? (
            <div>
              <dt className="sr-only">Вартість</dt>
              <dd className="m-0 font-display text-heading">{price}</dd>
            </div>
          ) : null}
          {price && format ? (
            <div
              aria-hidden="true"
              className="h-px w-full bg-ink-muted md:h-auto md:w-px md:self-stretch"
            />
          ) : null}
          {format ? (
            <div>
              <dt className="sr-only">Формат</dt>
              <dd className="m-0 whitespace-pre-line text-label uppercase">{format}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}
    </Link>
  );
}
