import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import { pageMetadata } from "@/lib/seo";
import { About } from "@/components/sections/About";

export const metadata = pageMetadata({
  title: "Про мене",
  description: "Наталя Барабаш: як я прийшла до нумерології та як працюю з Матрицею долі.",
});

export default function AboutPage() {
  return (
    <PageTransition>
      <main>
        <PageMotion>
          <About />
        </PageMotion>
      </main>
    </PageTransition>
  );
}
