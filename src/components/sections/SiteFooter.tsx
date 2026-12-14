import Link from "next/link";
import { BrandLink } from "./BrandLink";
import { SocialLinks } from "./SocialLinks";

const linkClass =
  "text-body text-ink-muted no-underline outline-offset-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-accent";

/**
 * Футер сайту, спільний для всіх сторінок. Id `footer`.
 * Темний, як перший екран. Адреси соцмереж у `src/content/social.ts`; юридичні тексти чекають на посилання (docs/homepage.md).
 */
export function SiteFooter() {
  return (
    <footer
      id="footer"
      data-theme="dark"
      className="bg-canvas px-6 py-8 text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <BrandLink />
          <span className="font-display text-heading text-ink-muted">© 2026</span>
        </div>
        <nav aria-label="Футер" className="flex flex-col gap-2 md:flex-row md:gap-6">
          <Link href="/about" className={linkClass}>
            Про мене
          </Link>
          <Link href="/contacts" className={linkClass}>
            Контакти
          </Link>
        </nav>
        <SocialLinks />
      </div>
    </footer>
  );
}
