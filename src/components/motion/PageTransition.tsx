import { ViewTransition, type ReactNode } from "react";

/**
 * Crossfade між сторінками (`<ViewTransition>`, без GSAP). Обгортає `main` кожної сторінки:
 * саме сторінки, а не layout, бо layout лишається на місці й появи чи зникнення в ньому немає.
 * `default="none"`: інші оновлення (надсилання форми) нічого не анімують.
 * Тривалість і шапка: `globals.css`.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      {children}
    </ViewTransition>
  );
}
