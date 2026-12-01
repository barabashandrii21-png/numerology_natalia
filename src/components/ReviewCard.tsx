import Image from "next/image";
import type { StaticImageData } from "next/image";

export interface ReviewCardProps {
  /** Імʼя автора відгуку. */
  name: string;
  /** Роль або контекст, наприклад «Клієнтка, Київ». */
  role: string;
  /** Текст відгуку. */
  text: string;
  /** Фото автора: статичний імпорт з `src/assets`. Без нього картка показує лише імʼя й роль. */
  photo?: StaticImageData;
  /** Опис фото. За замовчуванням «Фото: імʼя». */
  photoAlt?: string;
  /** Посилання на джерело відгуку. Відкривається в новій вкладці. Без нього посилання немає. */
  href?: string;
}

/** Картка відгуку: текст, автор, необовʼязкові фото й посилання на джерело. */
export function ReviewCard({
  name,
  role,
  text,
  photo,
  photoAlt,
  href,
}: ReviewCardProps) {
  return (
    <figure className="m-0 flex h-full flex-col gap-6 border border-line bg-canvas p-6 text-ink rounded-card">
      <blockquote className="m-0 flex-1 text-lead text-ink">{text}</blockquote>
      <figcaption className="flex flex-col gap-4 border-t border-line pt-4">
        <div className="flex items-center gap-4">
          {photo ? (
            <div className="relative aspect-portrait w-avatar shrink-0 overflow-hidden rounded-card">
              <Image
                src={photo}
                alt={photoAlt ?? `Фото: ${name}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            <div className="font-display text-heading text-ink">{name}</div>
            <div className="text-caption text-ink-muted">{role}</div>
          </div>
        </div>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start border-b border-ink-muted text-caption text-ink-muted no-underline outline-offset-2 hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          >
            Джерело відгуку
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current"
              strokeWidth="1.5"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
            <span className="sr-only"> (відкриється в новій вкладці)</span>
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
