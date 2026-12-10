/** Секція «Запис на консультацію». Якір `#contacts`. Поки порожня: зміст за docs/homepage.md. */
export function Contacts() {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <h2 id="contacts-title" className="font-display text-heading text-ink">
          Запис на консультацію
        </h2>
      </div>
    </section>
  );
}
