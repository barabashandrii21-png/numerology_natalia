/**
 * Соцмережі. Мережа без `href` показується вимкненою іконкою, з `href` це посилання.
 */
export interface SocialLink {
  id: "instagram" | "threads" | "telegram";
  name: string;
  href?: string;
}

export const socialLinks: SocialLink[] = [
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/natalia_barabash_" },
  { id: "threads", name: "Threads", href: "https://www.threads.com/@natalia_barabash_" },
  { id: "telegram", name: "Telegram", href: "https://t.me/numero_barabash" },
];
