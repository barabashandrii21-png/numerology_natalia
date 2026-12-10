/** Секція «Про Наталю». Якір `#about`. Поки порожня: зміст за docs/homepage.md. */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-8 bg-canvas px-6 py-section text-ink md:px-gutter"
    >
      <div className="mx-auto flex max-w-page flex-col gap-8">
        <h2 id="about-title" className="font-display text-heading text-ink">
          Про Наталю
        </h2>
      </div>
    </section>
  );
}
