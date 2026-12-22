"use client";

import Image from "next/image";
import { useState } from "react";
import type { AboutPhoto } from "@/content/about";

const position = (photo: AboutPhoto) =>
  photo.focus === "center" ? "object-center" : "object-top";

const sizes = "(min-width: 1280px) 400px, (min-width: 1024px) 30vw, 60vw";

/**
 * Пара фото в редакційному стилі: велике й менше, що перекриває його. Кожне фото завжди
 * на своєму боці (перше зліва, друге справа, обидва по нижньому краю). Клік (або Enter/Space)
 * по меншому збільшує його на місці, а інше водночас зменшується. Менше лежить зверху.
 * Обидва фото це кнопки з `aria-pressed`, рамка `canvas` 4 px. Рух 500 мс; зі «зменшити рух»
 * розміри міняються без руху.
 */
export function PhotoPair({
  photos,
  flip,
}: {
  photos: [AboutPhoto, AboutPhoto];
  flip: boolean;
}) {
  const [big, setBig] = useState(0);

  return (
    <div
      data-reveal="photo"
      className={`relative w-full ${flip ? "lg:order-2" : ""}`}
      // Висота за великим фото: 2/3 ширини з пропорцією 4/5.
      style={{ aspectRatio: "6 / 5" }}
    >
      {photos.map((photo, i) => {
        const isBig = i === big;
        return (
          <button
            key={photo.src.src}
            type="button"
            onClick={() => setBig(i)}
            aria-pressed={isBig}
            aria-label={photo.alt}
            className={[
              "absolute bottom-0 block border-4 border-canvas bg-canvas p-0 outline-offset-2",
              "focus-visible:outline-2 focus-visible:outline-accent",
              "motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-in-out",
              i === 0 ? "left-0" : "right-0",
              isBig ? "z-0 w-2/3 cursor-default" : "z-10 w-5/12 cursor-pointer hover:border-ink-muted",
            ].join(" ")}
          >
            <Image
              src={photo.src}
              alt=""
              sizes={sizes}
              className={`aspect-portrait w-full object-cover ${position(photo)}`}
            />
          </button>
        );
      })}
    </div>
  );
}
