"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

export type BackdropSlide = {
  src: StaticImageData | string;
  alt?: string;
  brand?: { name: string; slug: string; logo: string; logoW: number; logoH: number };
};

// Banner do topo da Home: cada slide é uma arte inteira de 2400×1000. No computador o banner ocupa a tela toda
// (altura da janela menos o cabeçalho), então as bordas da arte podem ser cortadas conforme o monitor:
// o conteúdo importante fica numa zona segura central de 1800×650, e os 200 px de baixo ficam livres para a faixa.
// Embaixo fica uma faixa com os "mais procurados" (children), o selo da marca do slide e as bolinhas.
// No computador a faixa fica por cima do banner; no celular, logo abaixo dele, para não cobrir a arte.
// Troca a cada 7 s, para com o mouse na faixa e não troca sozinho para quem pede menos movimento.
export function HeroBackdrop({ slides, children }: { slides: BackdropSlide[]; children?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), 7000);
    return () => window.clearTimeout(t);
  }, [active, paused, slides.length]);

  const brand = slides[active]?.brand;
  return (
    <div className="relative">
      {/* Celular: proporção da arte. Computador: altura da tela menos o cabeçalho (arte cortada nas bordas, ver zona segura). */}
      <div className="relative aspect-[12/5] overflow-hidden md:aspect-auto md:h-[calc(100svh-var(--hero-top))] md:min-h-[26rem]">
        {slides.map((s, i) => (
          <Image
            key={i}
            src={s.src}
            alt={s.alt ?? ""}
            aria-hidden={i !== active}
            fill
            preload={i === 0}
            placeholder={typeof s.src === "string" ? "empty" : "blur"}
            sizes="100vw"
            quality={90}
            className={`object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {/* Degradê na base: a arte se funde no azul da onda, sem linha reta. */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent via-profundo/55 to-profundo" />
      </div>

      <div
        className="md:absolute md:inset-x-0 md:bottom-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:pb-6 md:pt-0">
          {children}
          {slides.length > 1 && (
            <div className="flex shrink-0 items-center justify-between gap-3 md:justify-end">
              {brand ? (
                <Link
                  href={`/marcas/${brand.slug}`}
                  className="flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-2 text-sm font-semibold text-profundo shadow-lg transition-colors hover:bg-offwhite"
                >
                  <Image src={brand.logo} alt={brand.name} width={brand.logoW} height={brand.logoH} className="h-5 w-auto max-w-28 object-contain" />
                  <span className="whitespace-nowrap rounded-full bg-profundo px-3 py-1.5 text-xs text-white">Ver produtos</span>
                </Link>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-2 rounded-full bg-marinho/40 px-3 py-2.5 backdrop-blur-sm">
                {slides.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Mostrar banner ${i + 1}${s.brand ? `: ${s.brand.name}` : ""}`}
                    aria-current={i === active ? "true" : undefined}
                    className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-laranja" : "w-2 bg-white/50 hover:bg-white/80"}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
