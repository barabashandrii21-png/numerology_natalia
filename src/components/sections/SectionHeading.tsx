import type { ReactNode } from "react";

/**
 * Заголовок розділу сторінки (h2): по центру, `text-title`, під ним тонка лінія
 * з чотирипроменевою зірочкою посередині (та сама, що в меню при hover).
 * `id` потрібен для `aria-labelledby` секції.
 */
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 id={id} className="font-display text-title text-ink">
        {children}
      </h2>
      <div aria-hidden="true" className="flex w-full max-w-xs items-center gap-3 text-ink">
        <span className="h-px flex-1 bg-line" />
        <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current">
          <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
        </svg>
        <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}
