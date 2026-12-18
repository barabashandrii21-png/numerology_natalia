import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { Consultations } from "@/components/sections/Consultations";
import { Method } from "@/components/sections/Method";

export default function Home() {
  return (
    <main>
      <Hero />
      <Method />
      <Consultations />
      <Reviews />
    </main>
  );
}
