import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";

export interface WorkCardProps {
  /** Назва консультації. */
  title: string;
  /** Короткий опис, 1–3 речення. */
  description: string;
  /** Вартість консультації, готовий текст, наприклад «1 500 грн». */
  price: string;
  /** Формат, готовий текст, наприклад «Аудіоповідомлення 40+ хвилин». */
  format: string;
  /** Обкладинка: статичний імпорт з `src/assets`. */
  cover: StaticImageData;
  /** Адреса сторінки консультації. */
  href: string;
  /** Опис обкладинки. Порожній, бо назва вже є в посиланні. */
  coverAlt?: string;
}

/**
 * Картка консультації: клікабельна, з обкладинкою, описом, вартістю й форматом.
 * Нижче lg вертикальна (фото зверху), від lg горизонтальна (текст ліворуч, фото праворуч).
 */
export function WorkCard({
  title,
  description,
  price,
  format,
  cover,
  href,
  coverAlt = "",
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col lg:flex-row-reverse border border-line bg-canvas text-ink rounded-card outline-offset-2 hover:border-ink-muted hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent"
    >
      <div className="relative aspect-cover w-full overflow-hidden rounded-card lg:w-1/2 lg:shrink-0">
        <Image
          src={cover}
          alt={coverAlt}
          fill
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-3 p-6 text-ink lg:w-1/2 lg:justify-center lg:p-8">
        <div role="heading" aria-level={3} className="font-display text-heading">
          {title}
        </div>
        <div className="text-body text-ink-muted">{description}</div>
        <dl className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4 text-label uppercase">
          <div className="flex flex-col gap-2">
            <dt className="text-caption normal-case text-ink-muted">Вартість</dt>
            <dd>{price}</dd>
          </div>
          <div className="flex flex-col gap-2">
            <dt className="text-caption normal-case text-ink-muted">Формат</dt>
            <dd>{format}</dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}
