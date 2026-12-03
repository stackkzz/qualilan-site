"use client";

import { Children, type ReactNode, useEffect, useState } from "react";

// Carrossel do topo da Home: os slides vêm prontos do servidor (children) e ficam empilhados na mesma célula,
// então a altura é a do maior e nada "pula" na troca. Passa sozinho a cada 8 s, para com mouse ou foco dentro
// e não passa sozinho para quem pede menos movimento.
export function HeroCarousel({ children, labels }: { children: ReactNode; labels: string[] }) {
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i: number) => setActive((i + slides.length) % slides.length);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), 8000);
    return () => window.clearTimeout(t);
  }, [active, paused, slides.length]);

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
    >
      <div className="grid">
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slides.length}: ${labels[i]}`}
            aria-hidden={i !== active}
            inert={i !== active}
            className={`self-center [grid-area:1/1] transition-opacity duration-700 ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Destaque anterior"
          className="grid size-10 place-items-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <span aria-hidden className="icon">
            chevron_left
          </span>
        </button>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Ver destaque ${i + 1}: ${labels[i]}`}
              aria-current={i === active ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-laranja" : "w-2 bg-white/35 hover:bg-white/60"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Próximo destaque"
          className="grid size-10 place-items-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <span aria-hidden className="icon">
            chevron_right
          </span>
        </button>
      </div>
    </div>
  );
}
