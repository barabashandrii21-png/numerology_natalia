/** Футер сайту. Id `footer`. Поки порожній: зміст за docs/homepage.md. */
export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="bg-canvas px-6 py-8 text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-4 md:flex-row md:justify-between">
        <p className="font-display text-heading text-ink">Наталя Барабаш</p>
      </div>
    </footer>
  );
}
