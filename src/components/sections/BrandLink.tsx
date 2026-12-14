import Link from "next/link";
import logo from "@/assets/logo.webp";

/**
 * Лого-монограма й ім'я: посилання на головну. Лого це маска (прозорість
 * картинки), тож колір береться з `ink` і сам міняється в темній темі.
 * Нижче md ім'я може переноситись на два рядки, щоб вмістити й лого, й кнопку меню.
 */
export function BrandLink() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 font-display text-heading text-ink no-underline outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent md:gap-3"
    >
      <span
        aria-hidden="true"
        className="h-6 w-16 shrink-0 bg-ink md:h-8 md:w-24"
        style={{
          maskImage: `url(${logo.src})`,
          WebkitMaskImage: `url(${logo.src})`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
      <span className="md:whitespace-nowrap">Наталя Барабаш</span>
    </Link>
  );
}
