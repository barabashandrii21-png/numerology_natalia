import { Suspense } from "react";
import { connection } from "next/server";

/**
 * Окремий кореневий layout адмінки: без шапки, футера й стилів сайту.
 * `await connection()` у `<Suspense>` потрібен, щоб збірка не падала на /keystatic.
 */
async function Gate({ children }: { children: React.ReactNode }) {
  await connection();
  return <>{children}</>;
}

export default function KeystaticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <Gate>{children}</Gate>
        </Suspense>
      </body>
    </html>
  );
}
