"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { heroFit } from "@/lib/hero-fit";

export type BackdropSlide = {
  // Foto do slide. O 1º slide com foto e sem marca é a cidade (fundo do banner); os de marca trazem o produto.
  // Sem foto: slide de chamada, com grade técnica no fundo e `art` à direita.
  src?: StaticImageData | string;
  title: string;
  text: string;
  // Pontos curtos com ícone (3 ou 4) (nome do Material Symbols, precisa estar na lista de app/layout.tsx).
  // strong: nome em negrito antes do texto (ex.: tecnologia da marca)
  points?: { icon: string; label: string; strong?: string }[];
  actions?: ReactNode; // botões abaixo do texto
  art?: ReactNode; // arte à direita (no lugar do produto) nos slides sem foto
  brand?: {
    name: string;
    slug: string;
    logo: string;
    logoW: number;
    logoH: number;
  };
};

// Banner do topo da Home. Cada slide tem foto, título, texto e tópicos com ícone. Nos slides de marca o
// produto nunca fica embaixo de texto: no computador o texto ocupa só a esquerda; no celular a foto vem antes.
// A altura vem do conteúdo (título, texto, pontos, busca e "mais procurados").
// Troca a cada 7 s. Não para com o mouse (o banner ocupa quase a tela toda e travaria); para só enquanto o foco
// está num campo ou link do banner (digitando na busca, navegando pelo teclado), não nas bolinhas.
// Não troca sozinho para quem pede menos movimento.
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
    const fit = () => document.documentElement.style.setProperty("--hf", heroFit(innerWidth, innerHeight));
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), 7000);
    return () => window.clearTimeout(t);
  }, [active, paused, slides.length]);

  const brand = slides[active]?.brand;
  const city = slides.findIndex((s) => s.src && !s.brand);
  const citySrc = slides[city]?.src;
  return (
    <div
      className="relative"
      onFocus={(e) => setPaused(!(e.target as HTMLElement).dataset.dot)}
      onBlur={() => setPaused(false)}
    >
      {/* Foto da cidade: fundo inteiro do banner. No celular (abaixo de md) fica em todos os slides, bem
          apagada, e as fotos das marcas somem. */}
      {citySrc && (
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <Image
            src={citySrc}
            alt=""
            fill
            preload
            placeholder={typeof citySrc === "string" ? "empty" : "blur"}
            sizes="100vw"
            quality={90}
            className={`hero-photo object-cover object-right transition-opacity duration-500 ${active === city ? "opacity-20 md:opacity-100" : "opacity-20 md:opacity-0"}`}
          />
        </div>
      )}

      {/* Slides sem foto (tablet e computador): grade técnica no azul liso. */}
      {slides.map((s, i) =>
        s.art ? (
          <div
            key={i}
            aria-hidden
            className={`tech-grid pointer-events-none absolute inset-0 hidden transition-opacity duration-500 md:block ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ) : null,
      )}

      {/* Fotos das marcas (2400×1030, produto entre 60% e 95% da largura, cenário na largura toda).
          Computador (xl+): fundo inteiro, ancorado à direita, e o texto fica à esquerda do produto.
          Tablet: bloco acima do texto, também ancorado à direita, com o produto inteiro. Celular: escondidas.
          A arte dos slides sem foto fica no mesmo ponto do produto (80% × 48% no computador). */}
      <div aria-hidden className="pointer-events-none relative hidden h-[26rem] overflow-hidden md:block xl:absolute xl:inset-0 xl:h-auto">
        {slides.map((s, i) =>
          s.art ? (
            <div
              key={i}
              className={`absolute left-1/2 top-1/2 w-[20rem] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 xl:left-[80%] xl:top-[48%] xl:w-[calc(18rem+4rem*var(--hf,1))] ${i === active ? "opacity-100" : "opacity-0"}`}
            >
              {s.art}
            </div>
          ) : i === city || !s.src ? null : (
            <Image
              key={i}
              src={s.src}
              alt=""
              fill
              sizes="100vw"
              quality={90}
              className={`object-cover object-right transition-opacity duration-500 xl:object-[right_40%] ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ),
        )}
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Slide da cidade no tablet: a foto fica atrás do texto, então leva camada azul e azul sólido à esquerda.
            No celular a foto já está apagada e dispensa a camada. */}
        <div className={`absolute inset-0 hidden transition-opacity duration-500 md:block xl:hidden ${active === city ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute inset-0 bg-profundo/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-profundo via-profundo/80 to-profundo/20 md:via-profundo/65 md:to-transparent" />
        </div>
        {/* Computador, todos os slides: desfoca e escurece só o lado do texto (a cidade vira bokeh e o texto fica
            legível); os dois somem antes da metade da tela, onde começa o produto. */}
        <div className="absolute inset-0 hidden backdrop-blur-md [mask-image:linear-gradient(to_right,black_30%,transparent_50%)] xl:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-profundo/90 via-profundo/55 via-30% to-transparent to-50% xl:block" />
        {/* Degradê na base: o banner se funde no azul da onda, sem linha reta. */}
        <div className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-b from-transparent to-profundo" />
      </div>

      {/* Símbolo da Qualilan no canto, como nas artes da marca (em cima: embaixo fica o botão do WhatsApp).
          Some no celular (cairia em cima do título) e nos slides com arte (o Q já está na arte). */}
      <Image
        src="/brand/q-branco.png"
        alt=""
        aria-hidden
        width={64}
        height={64}
        className={`pointer-events-none absolute right-5 top-5 hidden h-auto w-10 transition-opacity duration-500 md:block ${slides[active]?.art ? "opacity-0" : "opacity-90"}`}
      />

      {/* Computador: espaços, título e ícones vão do mínimo ao cheio conforme a altura da tela (--hf, ver lib/hero-fit.ts). */}
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-6 md:pb-16 xl:pb-[calc(1.5rem+2.5rem*var(--hf,1))] xl:pt-[calc(1.75rem+3.25rem*var(--hf,1))]">
        {/* Texto do slide: todos na mesma célula da grade (a altura não pula na troca), só o ativo aparece. */}
        <div className="grid xl:min-h-[calc(18rem+7rem*var(--hf,1))]">
          {slides.map((s, i) => (
            <div
              key={i}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 max-w-xl transition-opacity duration-300 ${i === city ? "lg:max-w-2xl" : "xl:max-w-[min(36rem,calc(50vw-6rem))]"} ${i === active ? "opacity-100" : "invisible opacity-0"}`}
            >
              <p className={`text-[2.3rem] font-bold leading-[1.05] tracking-[-0.03em] md:text-[3.25rem] xl:text-[calc(2.6rem+0.65rem*var(--hf,1))] ${i === 0 ? "hero-title" : ""}`}>
                {s.title}
              </p>
              <p
                className={`mt-4 text-lg leading-relaxed xl:mt-[calc(0.5rem+0.5rem*var(--hf,1))] xl:text-[calc(1rem+0.125rem*var(--hf,1))] text-white/75 ${i === 0 ? "hero-in" : ""}`}
                style={{ "--i": 1 } as React.CSSProperties}
              >
                {s.text}
              </p>
              {s.points && (
              <ul
                className={`mt-6 flex flex-col gap-3.5 text-[15px] xl:mt-[calc(0.75rem+0.75rem*var(--hf,1))] xl:gap-[calc(0.375rem+0.5rem*var(--hf,1))] text-white/90 ${i === 0 ? "hero-in" : ""}`}
                style={{ "--i": 2 } as React.CSSProperties}
              >
                {s.points.map((p) => (
                  <li key={p.label} className="flex items-center gap-3.5">
                    {/* Selo nítido: círculo azul sólido, aro celeste fino e ícone de traço fino sem
                        desfoque (o brilho fica só num halo discreto do círculo). */}
                    <span aria-hidden className="grid size-11 shrink-0 xl:size-[calc(2.25rem+0.5rem*var(--hf,1))] place-items-center rounded-full border-[1.5px] border-[#8fbaff] bg-profundo shadow-[0_0_12px_rgb(61_123_255/0.45)]">
                      <span className="icon text-[24px]! font-extralight! xl:text-[calc(1.125rem+0.375rem*var(--hf,1))]! text-[#dbe8ff] [text-shadow:0_0_2px_#8fbaff,0_0_6px_rgb(61_123_255/0.9)]">{p.icon}</span>
                    </span>
                    <span>
                      {p.strong && <strong className="font-bold text-white">{p.strong} </strong>}
                      {p.label}
                    </span>
                  </li>
                ))}
              </ul>
              )}
              {s.actions && (
                <div className={`mt-7 flex flex-wrap items-center gap-3 xl:mt-[calc(1rem+0.75rem*var(--hf,1))] ${i === 0 ? "hero-in" : ""}`} style={{ "--i": 2 } as React.CSSProperties}>
                  {s.actions}
                </div>
              )}
            </div>
          ))}
        </div>

        {search}

        {/* "Mais procurados" colado na busca; à direita, o selo da marca do slide e as bolinhas. */}
        <div className="mt-5 flex flex-col gap-4 xl:mt-[calc(0.75rem+0.5rem*var(--hf,1))] lg:flex-row lg:items-center lg:justify-between">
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
                    data-dot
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
