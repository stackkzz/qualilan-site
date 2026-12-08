"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

export type BackdropSlide = {
  src: StaticImageData | string;
  title: string;
  text: string;
  // 3 pontos curtos com ícone (nome do Material Symbols, precisa estar na lista de app/layout.tsx).
  points: { icon: string; label: string }[];
  brand?: {
    name: string;
    slug: string;
    logo: string;
    logoW: number;
    logoH: number;
  };
};

// Banner do topo da Home. Cada slide é uma foto com o produto à direita (2400×1030, lado esquerdo vazio)
// e o texto em HTML por cima, à esquerda: assim o texto fica nítido e nunca é cortado, em qualquer tela.
// A altura vem do conteúdo (título, texto, pontos, busca e "mais procurados"), para caber na tela sem rolar.
// Troca a cada 5 s, para com o mouse no banner e não troca sozinho para quem pede menos movimento.
export function HeroBackdrop({
  slides,
  search,
  children,
}: {
  slides: BackdropSlide[];
  search?: ReactNode;
  children?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), 5000);
    return () => window.clearTimeout(t);
  }, [active, paused, slides.length]);

  const brand = slides[active]?.brand;
  return (
    <div
      className="relative"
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
            className={`object-cover object-[78%_center] transition-opacity duration-500 md:object-right ${i === 0 ? "hero-photo" : ""} ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {/* Foto da cidade (1º slide) é clara: ganha a camada azul do manual da marca por cima. */}
        <div className={`absolute inset-0 bg-profundo/40 transition-opacity duration-500 ${active === 0 ? "opacity-100" : "opacity-0"}`} />
        {/* Efeito das laterais: azul sólido atrás do texto, abrindo para a foto à direita. */}
        <div className="absolute inset-0 bg-gradient-to-r from-profundo via-profundo/80 to-profundo/10 md:via-profundo/65 md:to-transparent" />
        {/* Degradê na base: a foto se funde no azul da onda, sem linha reta. */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-profundo" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-12 md:pb-12 md:pt-16">
        {/* Texto do slide: todos na mesma célula da grade (a altura não pula na troca), só o ativo aparece. */}
        <div className="grid">
          {slides.map((s, i) => (
            <div
              key={i}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 max-w-2xl transition-opacity duration-300 ${i === active ? "opacity-100" : "invisible opacity-0"}`}
            >
              <p className={`text-[2.3rem] font-bold leading-[1.05] tracking-[-0.03em] md:text-[3.4rem] ${i === 0 ? "hero-title" : ""}`}>
                {s.title}
              </p>
              <p
                className={`mt-4 max-w-xl text-lg leading-relaxed text-white/75 ${i === 0 ? "hero-in" : ""}`}
                style={{ "--i": 1 } as React.CSSProperties}
              >
                {s.text}
              </p>
              <ul
                className={`mt-6 flex flex-col gap-2.5 text-[15px] text-white/90 sm:flex-row sm:flex-wrap sm:gap-x-7 ${i === 0 ? "hero-in" : ""}`}
                style={{ "--i": 2 } as React.CSSProperties}
              >
                {s.points.map((p) => (
                  <li key={p.label} className="flex items-center gap-2.5">
                    <span aria-hidden className="icon text-[22px]! text-celeste">
                      {p.icon}
                    </span>
                    {p.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {search}

        {/* "Mais procurados" colado na busca; à direita, o selo da marca do slide e as bolinhas. */}
        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {children}
          {slides.length > 1 && (
            <div className="flex shrink-0 items-center gap-3">
              {brand && (
                <Link
                  href={`/marcas/${brand.slug}`}
                  className="flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-2 text-sm font-semibold text-profundo shadow-lg transition-colors hover:bg-offwhite"
                >
                  <Image src={brand.logo} alt={brand.name} width={brand.logoW} height={brand.logoH} className="h-5 w-auto max-w-28 object-contain" />
                  <span className="whitespace-nowrap rounded-full bg-profundo px-3 py-1.5 text-xs text-white">Ver produtos</span>
                </Link>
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
