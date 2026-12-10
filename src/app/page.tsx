import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { About } from "@/components/sections/About";
import { Consultations } from "@/components/sections/Consultations";
import { Contacts } from "@/components/sections/Contacts";
import { Method } from "@/components/sections/Method";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Method />
        <Consultations />
        <Reviews />
        <About />
        <Contacts />
      </main>
      <SiteFooter />
    </>
  );
}
