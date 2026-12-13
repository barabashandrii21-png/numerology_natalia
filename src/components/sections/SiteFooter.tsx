import Link from "next/link";
import { CONTACT_EMAIL } from "@/content/contactForm";

const linkClass =
  "text-body text-ink-muted no-underline outline-offset-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-accent";

/**
 * Футер сайту, спільний для всіх сторінок. Id `footer`.
 * Соцмережі й юридичні тексти чекають на посилання (docs/homepage.md).
 */
export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="border-t border-line bg-canvas px-6 py-8 text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <p className="font-display text-heading text-ink">
          Наталя Барабаш <span className="text-ink-muted">© 2026</span>
        </p>
        <nav aria-label="Футер" className="flex flex-col gap-2 md:flex-row md:gap-6">
          <Link href="/about" className={linkClass}>
            Про мене
          </Link>
          <Link href="/contacts" className={linkClass}>
            Контакти
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  );
}
