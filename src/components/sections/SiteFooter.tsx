import Link from "next/link";
import { BrandLink } from "./BrandLink";
import { SocialLinks } from "./SocialLinks";

const linkClass =
  "text-body text-ink-muted no-underline outline-offset-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-accent";

/**
 * Футер сайту, спільний для всіх сторінок. Id `footer`.
 * Темний, як перший екран. Адреси соцмереж у `src/content/social.ts`; «Умови» і «Конфіденційність» поки заглушки без посилань (чернетки текстів у docs/legal).
 */
export function SiteFooter() {
  return (
    <footer
      id="footer"
      data-theme="dark"
      className="bg-canvas px-6 py-8 text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-6 md:gap-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <BrandLink />
          <span className="font-display text-heading text-ink-muted">
            © 2026
          </span>
        </div>
        <nav
          aria-label="Футер"
          className="flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-6 md:gap-y-2"
        >
          <Link href="/about" className={linkClass}>
            Про мене
          </Link>
          <Link href="/contacts" className={linkClass}>
            Контакти
          </Link>
        </nav>
        {/* Заглушки: сторінки умов і конфіденційності ще не готові (тексти в docs/legal). */}
        <div className="flex flex-col gap-2 text-body text-ink-muted md:flex-row md:flex-wrap md:gap-x-6 md:gap-y-2">
          <span aria-disabled="true" className="cursor-not-allowed">
            Умови
          </span>
          <span aria-disabled="true" className="cursor-not-allowed">
            Конфіденційність
          </span>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
