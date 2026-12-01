import { Forum, Jost } from "next/font/google";

export const forum = Forum({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-forum",
  display: "swap",
});

export const jost = Jost({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-jost",
  display: "swap",
});
