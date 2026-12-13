/**
 * Соцмережі. Поки посилань немає: іконки показуються вимкненими. Коли Наталя
 * дасть адреси, впишіть їх у `href`, і іконки стануть посиланнями.
 */
export interface SocialLink {
  id: "instagram" | "threads" | "tiktok" | "telegram";
  name: string;
  href?: string;
}

export const socialLinks: SocialLink[] = [
  { id: "instagram", name: "Instagram" },
  { id: "threads", name: "Threads" },
  { id: "tiktok", name: "TikTok" },
  { id: "telegram", name: "Telegram" },
];
