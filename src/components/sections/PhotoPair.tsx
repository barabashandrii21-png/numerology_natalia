"use client";

import Image from "next/image";
import { useState } from "react";
import type { AboutPhoto } from "@/content/about";

const position = (photo: AboutPhoto) =>
  photo.focus === "center" ? "object-center" : "object-top";

const sizes = "(min-width: 1280px) 400px, (min-width: 1024px) 30vw, 60vw";

/**
 * Пара фото в редакційному стилі: велике й менше, що перекриває його.
 * Клік (або Enter/Space) по меншому міняє їх місцями: менше стає великим, а велике меншим.
 * Менше фото це кнопка з підписом, рамка `canvas` 4 px. Рух: короткий вихід з прозорості
 * (`photo-swap` у globals.css); це лише проявлення, тож лишається й зі «зменшити рух».
 */
export function PhotoPair({
  photos,
  flip,
}: {
  photos: [AboutPhoto, AboutPhoto];
  flip: boolean;
}) {
  const [swapped, setSwapped] = useState(false);
  const main = swapped ? photos[1] : photos[0];
  const second = swapped ? photos[0] : photos[1];

  return (
    <div data-reveal="photo" className={`grid grid-cols-12 items-end ${flip ? "lg:order-2" : ""}`}>
      <Image
        key={main.src.src}
        src={main.src}
        alt={main.alt}
        sizes={sizes}
        className={`photo-swap col-span-8 col-start-1 row-start-1 aspect-portrait w-full object-cover ${position(main)}`}
      />
      <button
        type="button"
        onClick={() => setSwapped((value) => !value)}
        aria-label={`Показати велике фото: ${second.alt}`}
        className="relative z-10 col-span-5 col-start-8 row-start-1 block cursor-pointer border-4 border-canvas bg-canvas p-0 outline-offset-2 hover:border-ink-muted focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Image
          key={second.src.src}
          src={second.src}
          alt=""
          sizes={sizes}
          className={`photo-swap aspect-portrait w-full object-cover ${position(second)}`}
        />
      </button>
    </div>
  );
}
