import type { Metadata } from "next";
import { forum, jost } from "./fonts";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Нумеролог Наталія", template: "%s — Наталя Барабаш" },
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
