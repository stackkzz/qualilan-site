"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

export type BackdropSlide = {
  src: StaticImageData | string;
  title: string;
  text: string;
  brand?: { name: string; slug: string; logo: string; logoW: number; logoH: number };
};

// Banner do topo da Home. Cada slide é uma foto com o produto à direita (2400×1030, lado esquerdo vazio)
// e o texto em HTML por cima, à esquerda: assim o texto fica nítido e nunca é cortado, em qualquer tela.
// O degradê da esquerda e o da base fundem a foto no azul da marca e na onda abaixo.
// Embaixo fica a faixa com os "mais procurados" (children) e as bolinhas.
// Troca a cada 7 s, para com o mouse no banner e não troca sozinho para quem pede menos movimento.
export function HeroBackdrop({ slides, children }: { slides: BackdropSlide[]; children?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), 7000);
    return () => window.clearTimeout(t);
  }, [active, paused, slides.length]);

  return (
    <div
      className="relative flex min-h-[34rem] flex-col md:h-[calc(100svh-var(--hero-top))] md:min-h-[30rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        {slides.map((s, i) => (
          <Image
            key={i}
            src={s.src}
            alt=""
            fill
            preload={i === 0}
            placeholder={typeof s.src === "string" ? "empty" : "blur"}
            sizes="100vw"
            quality={90}
            className={`object-cover object-[78%_center] transition-opacity duration-1000 md:object-right ${i === 0 ? "hero-photo" : ""} ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {/* Foto da cidade (1º slide) é clara: ganha a camada azul do manual da marca por cima. */}
        <div className={`absolute inset-0 bg-profundo/40 transition-opacity duration-1000 ${active === 0 ? "opacity-100" : "opacity-0"}`} />
        {/* Efeito das laterais: azul sólido atrás do texto, abrindo para a foto à direita. */}
        <div className="absolute inset-0 bg-gradient-to-r from-profundo via-profundo/80 to-profundo/10 md:via-profundo/65 md:to-transparent" />
        {/* Degradê na base: a foto se funde no azul da onda, sem linha reta. */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent via-profundo/60 to-profundo" />
      </div>

      {/* Texto do slide: todos ocupam a mesma célula da grade, só o ativo aparece. */}
      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center px-5 pb-8 pt-14 md:pb-24 md:pt-10">
        {slides.map((s, i) => (
          <div
            key={i}
            aria-hidden={i !== active}
            className={`col-start-1 row-start-1 max-w-xl transition-opacity duration-700 ${i === active ? "opacity-100" : "invisible opacity-0"}`}
          >
            <p className={`text-[2.4rem] font-bold leading-[1.05] tracking-[-0.03em] md:text-[3.6rem] ${i === 0 ? "hero-title" : ""}`}>
              {s.title}
            </p>
            <p className={`mt-5 text-lg leading-relaxed text-white/75 ${i === 0 ? "hero-in" : ""}`} style={{ "--i": 1 } as React.CSSProperties}>
              {s.text}
            </p>
            {s.brand && (
              <Link
                href={`/marcas/${s.brand.slug}`}
                tabIndex={i === active ? undefined : -1}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-sm font-semibold text-profundo shadow-lg transition-colors hover:bg-offwhite"
              >
                <Image src={s.brand.logo} alt={s.brand.name} width={s.brand.logoW} height={s.brand.logoH} className="h-5 w-auto max-w-28 object-contain" />
                <span className="whitespace-nowrap rounded-full bg-profundo px-3.5 py-2 text-xs text-white">Ver produtos</span>
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="relative">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-6 md:flex-row md:items-center md:justify-between">
          {children}
          {slides.length > 1 && (
            <div className="flex shrink-0 items-center gap-2 self-start rounded-full bg-marinho/40 px-3 py-2.5 backdrop-blur-sm md:self-auto">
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
          )}
        </div>
      </div>
    </div>
  );
}
