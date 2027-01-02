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
      <div className="mx-auto flex max-w-page flex-col gap-6">
        {/* Зверху логотип і все для звʼязку: пункти та соцмережі поруч. На планшеті іконки під пунктами. */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <BrandLink />
          </div>
          <div className="flex flex-col gap-4 md:items-end lg:flex-row lg:items-center lg:gap-8">
            <nav
              aria-label="Футер"
              className="flex flex-col gap-2 md:flex-row md:gap-x-6"
            >
              <Link href="/about" className={linkClass}>
                Про мене
              </Link>
              <Link href="/contacts" className={linkClass}>
                Контакти
              </Link>
            </nav>
            <SocialLinks />
          </div>
        </div>
        {/* Нижній рядок: рік і службове. Заглушки, поки сторінок умов і конфіденційності немає (тексти в docs/legal). */}
        <div className="flex flex-col gap-3 border-t border-line pt-4 text-body text-ink-muted md:flex-row md:items-center md:justify-between">
          <span>© 2027</span>
          <div className="flex flex-col gap-2 md:flex-row md:gap-x-6">
            <span aria-disabled="true" className="cursor-not-allowed">
              Умови
            </span>
            <span aria-disabled="true" className="cursor-not-allowed">
              Конфіденційність
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
