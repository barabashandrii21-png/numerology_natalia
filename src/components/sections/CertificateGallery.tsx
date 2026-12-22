"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Certificate } from "@/content/about";
import { Button } from "../Button";

/**
 * Сітка сертифікатів: 2 колонки на 375, 4 від lg. Клік відкриває збільшений
 * сертифікат у діалозі (Escape й кнопка «Закрити» (на мобільній на всю ширину внизу) його закривають, фокус
 * повертається на сертифікат).
 */
export function CertificateGallery({
  certificates,
}: {
  certificates: Certificate[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Certificate | null>(null);

  const open = (certificate: Certificate) => {
    setCurrent(certificate);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-4 lg:gap-6">
        {certificates.map((certificate) => (
          <li key={certificate.title} data-reveal="" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => open(certificate)}
              aria-label={`Збільшити: ${certificate.title}`}
              className="block cursor-zoom-in border border-line p-0 outline-offset-2 hover:border-ink focus-visible:outline-2 focus-visible:outline-accent"
            >
              <Image
                src={certificate.src}
                alt={`Сертифікат: ${certificate.title}, ${certificate.date}`}
                sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
                className="aspect-hero w-full object-cover"
              />
            </button>
            <div className="flex flex-col gap-1">
              <div className="text-caption text-ink">{certificate.title}</div>
              <div className="text-caption text-ink-muted">
                {certificate.date}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? `Сертифікат: ${current.title}` : "Сертифікат"}
        onClose={() => setCurrent(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-auto max-h-screen w-full max-w-page overflow-auto border-0 bg-canvas p-4 text-ink md:p-6 backdrop:bg-canvas"
      >
        {current && (
          <div className="flex flex-col gap-4">
            <Image
              src={current.src}
              alt={`Сертифікат: ${current.title}, ${current.date}`}
              sizes="100vw"
              className="mx-auto h-auto w-full max-w-4xl object-contain"
            />
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="text-body text-ink-muted">
                {current.title}, {current.date}
              </div>
              {/* Нижче md кнопка на всю ширину: дістає великий палець будь-якої руки */}
              <div className="grid md:flex">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => dialogRef.current?.close()}
                  className="w-full md:w-auto"
                >
                  Закрити
                </Button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
