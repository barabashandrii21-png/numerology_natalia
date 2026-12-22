import { Words } from "@/components/motion/Words";
import { StarDivider } from "./StarDivider";

/**
 * Заголовок розділу сторінки (h2): по центру, `text-title`, під ним тонка лінія
 * з чотирипроменевою зірочкою посередині (та сама, що в меню при hover); зірочка обертається, коли з'являється на екрані (`StarDivider`).
 * `id` потрібен для `aria-labelledby` секції.
 */
export function SectionHeading({
  id,
  children,
  as: Tag = "h2",
}: {
  id: string;
  children: string;
  /** `h1` для заголовка сторінки, `h2` (за замовчуванням) для розділу. */
  as?: "h1" | "h2";
}) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <Tag id={id} data-reveal="title" className="font-display text-title text-ink">
        <Words>{children}</Words>
      </Tag>
      <StarDivider />
    </div>
  );
}
