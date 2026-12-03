"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

export type CarouselPhoto = { src: StaticImageData | string; alt: string; caption?: string };

// Fotos que trocam sozinhas (5 s) com bolinhas para escolher. Com uma foto só, vira foto comum.
// Para no mouse e não troca sozinho para quem pede menos movimento.
export function PhotoCarousel({
  photos,
  sizes,
  className = "",
  imageClassName = "object-cover",
  preload,
  overlay,
}: {
  photos: CarouselPhoto[];
  sizes: string;
  className?: string;
  imageClassName?: string;
  preload?: boolean;
  overlay?: string; // camada por cima das fotos (ex.: degradê para o texto do card), abaixo das setas
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const many = photos.length > 1;

  useEffect(() => {
    if (!many || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % photos.length), 5000);
    return () => window.clearTimeout(t);
  }, [active, paused, many, photos.length]);

  const caption = photos[active]?.caption;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription={many ? "carrossel" : undefined}
    >
      {photos.map((p, i) => (
        <Image
          key={i}
          src={p.src}
          alt={p.alt}
          fill
          sizes={sizes}
          preload={preload && i === 0}
          placeholder={typeof p.src === "string" ? "empty" : "blur"}
          aria-hidden={i !== active}
          className={`transition-opacity duration-700 ${imageClassName} ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {overlay && <span aria-hidden className={`absolute inset-0 ${overlay}`} />}
      {caption && (
        <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-profundo shadow-lg">
          <span aria-hidden className="icon icon-fill text-lg! text-laranja">
            event
          </span>
          {caption}
        </span>
      )}
      {many &&
        ([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setActive((a) => (a + d + photos.length) % photos.length);
            }}
            aria-label={d < 0 ? "Foto anterior" : "Próxima foto"}
            className={`absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-profundo shadow-md transition-colors hover:bg-white ${d < 0 ? "left-3" : "right-3"}`}
          >
            <span aria-hidden className="icon">
              {d < 0 ? "chevron_left" : "chevron_right"}
            </span>
          </button>
        ))}
      {many && (
        <div className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full bg-marinho/60 px-3 py-1.5 text-xs font-semibold tabular-nums text-white backdrop-blur-sm">
          <span aria-hidden className="icon text-base!">
            photo_library
          </span>
          {active + 1}/{photos.length}
        </div>
      )}
      {many && (
        <div className="absolute bottom-4 right-4 z-10 flex gap-1.5 rounded-full bg-marinho/50 px-2.5 py-2 backdrop-blur-sm">
          {photos.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setActive(i);
              }}
              aria-label={`Ver foto ${i + 1} de ${photos.length}`}
              aria-current={i === active ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
