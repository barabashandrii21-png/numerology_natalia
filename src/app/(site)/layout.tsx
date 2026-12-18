import type { Metadata } from "next";
import { forum, jost } from "@/app/fonts";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: { default: "Нумеролог Наталя", template: "%s — Наталя Барабаш" },
  description: "Сайт нумеролога",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className={`${forum.variable} ${jost.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
