import type { Metadata } from "next";
import { forum, jost } from "@/app/fonts";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { defaultOgImage, siteUrl } from "@/lib/seo";
import "@/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Нумеролог Наталя", template: "%s — Наталя Барабаш" },
  description: "Сайт нумеролога",
  openGraph: {
    siteName: "Наталя Барабаш",
    locale: "uk_UA",
    type: "website",
    images: [{ url: defaultOgImage, width: 1200, height: 630 }],
  },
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
