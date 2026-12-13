import type { Metadata } from "next";
import { About } from "@/components/sections/About";

export const metadata: Metadata = {
  title: "Про мене",
  description: "Наталя Барабаш: як я прийшла до нумерології та як працюю з Матрицею долі.",
};

export default function AboutPage() {
  return (
    <main>
      <About />
    </main>
  );
}
