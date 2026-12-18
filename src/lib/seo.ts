import type { Metadata } from "next";

/** Адреса живого сайту: для повних адрес картинок шерингу. */
export const siteUrl = "https://numerology-natalia.vercel.app";

/** Спільна картинка для шерингу: показують сторінки без своєї. */
export const defaultOgImage = "/og-default.jpg";

/**
 * Налаштування шерингу сторінки в Next.js повністю замінюють налаштування layout,
 * тож назва, опис і картинка задаються разом.
 */
export function pageMetadata({
  title,
  ogTitle,
  description,
  image = defaultOgImage,
}: {
  /** Заголовок вкладки (до нього додається « — Наталя Барабаш»). */
  title: string;
  /** Назва для шерингу; за замовчуванням така сама з додатком. */
  ogTitle?: string;
  description: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: ogTitle ?? `${title} — Наталя Барабаш`,
      description,
      images: [{ url: image, width: 1200, height: 630 }],
    },
  };
}
