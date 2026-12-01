import type { Metadata } from "next";
import { forum, jost } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Нумеролог Наталія",
  description: "Сайт нумеролога",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className={`${forum.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
