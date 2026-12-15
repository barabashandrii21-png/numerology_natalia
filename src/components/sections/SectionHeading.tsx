import type { ReactNode } from "react";
import { StarDivider } from "./StarDivider";

/**
 * Заголовок розділу сторінки (h2): по центру, `text-title`, під ним тонка лінія
 * з чотирипроменевою зірочкою посередині (та сама, що в меню при hover); зірочка обертається, коли з'являється на екрані (`StarDivider`).
 * `id` потрібен для `aria-labelledby` секції.
 */
export function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 id={id} className="font-display text-title text-ink">
        {children}
      </h2>
      <StarDivider />
    </div>
  );
}
