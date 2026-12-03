"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type BackdropSlide = {
  src: StaticImageData | string;
  brand?: { name: string; slug: string; logo: string; logoW: number; logoH: number };
};

// Fundo do topo da Home: as fotos trocam atrás do texto (o texto e a busca ficam parados).
// Fotos de marca mostram um selo com a logo que leva à página do fabricante.
// Troca a cada 7 s, para com o mouse no selo e não troca sozinho para quem pede menos movimento.
export function HeroBackdrop({ slides }: { slides: BackdropSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), 7000);
    return () => window.clearTimeout(t);
  }, [active, paused, slides.length]);

  const brand = slides[active]?.brand;
  return (
    <>
      <div aria-hidden className="parallax absolute inset-x-0 -top-[15%] h-[130%]">
        {slides.map((s, i) => (
          <Image
            key={i}
            src={s.src}
            alt=""
            fill
            preload={i === 0}
            placeholder={typeof s.src === "string" ? "empty" : "blur"}
            sizes="100vw"
            className={`hero-photo object-cover object-right transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-profundo via-profundo/90 to-profundo/45" />

      {slides.length > 1 && (
        <div
          className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-end gap-3 px-5 md:bottom-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {brand && (
            <Link
              href={`/marcas/${brand.slug}`}
              className="flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-2 text-sm font-semibold text-profundo shadow-lg transition-colors hover:bg-offwhite"
            >
              <Image src={brand.logo} alt={brand.name} width={brand.logoW} height={brand.logoH} className="h-5 w-auto max-w-28 object-contain" />
              <span className="rounded-full bg-profundo px-3 py-1.5 text-xs text-white">Ver produtos</span>
            </Link>
          )}
          <div className="flex items-center gap-2 rounded-full bg-marinho/40 px-3 py-2.5 backdrop-blur-sm">
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Mostrar foto ${i + 1}${s.brand ? `: ${s.brand.name}` : ""}`}
                aria-current={i === active ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-laranja" : "w-2 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
