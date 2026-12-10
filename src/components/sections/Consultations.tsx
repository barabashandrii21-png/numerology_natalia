/** Секція «Консультації». Якір `#consultations`. Поки порожня: зміст за docs/homepage.md. */
export function Consultations() {
  return (
    <section
      id="consultations"
      aria-labelledby="consultations-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <h2 id="consultations-title" className="font-display text-heading text-ink">
          Консультації
        </h2>
      </div>
    </section>
  );
}
