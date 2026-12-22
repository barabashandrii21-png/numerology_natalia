import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { Consultations } from "@/components/sections/Consultations";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { Method } from "@/components/sections/Method";

export const metadata = {
  ...pageMetadata({
    title: "Нумеролог Наталя Барабаш",
    ogTitle: "Нумеролог Наталя Барабаш — Матриця долі",
    description: "Розбори за Матрицею долі, прогноз на рік і період, консультації нумеролога Наталі Барабаш.",
  }),
  title: { absolute: "Нумеролог Наталя Барабаш — Матриця долі" },
};

export default function Home() {
  return (
    <PageTransition>
      <main>
        <PageMotion>
          <Hero />
          <AboutTeaser />
          <Method />
          <Consultations />
          <Reviews />
        </PageMotion>
      </main>
    </PageTransition>
  );
}
