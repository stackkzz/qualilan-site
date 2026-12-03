import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FiberLines } from "@/components/fiber-lines";
import { ProductGrid } from "@/components/product-card";
import { PageLoader } from "@/components/qualilan-loader";
import { WhatsAppIcon, whatsappButtonClass, whatsappButtonDarkClass } from "@/components/whatsapp-icon";
import { brands, getBrand } from "@/lib/brands";
import { getProducts, sortForDisplay } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/marcas/[slug]">): Promise<Metadata> {
  const b = getBrand((await params).slug);
  if (!b) return {};
  const also = b.aliases?.length ? ` (${b.aliases.join(", ")})` : "";
  return {
    title: `${b.name}${also}: distribuidor autorizado | Qualilan`,
    description: `Qualilan, distribuidor autorizado ${b.name}${also} no Brasil. ${b.tagline} Pronta entrega em SP e MG e orçamento pelo WhatsApp.`,
    keywords: b.keywords,
    alternates: { canonical: `/marcas/${b.slug}` },
  };
}

// Leitura de params dentro de Suspense: exigência da navegação instantânea (Cache Components).
export default function BrandPage({ params }: PageProps<"/marcas/[slug]">) {
  return (
    <Suspense fallback={<PageLoader />}>
      <BrandPageContent params={params} />
    </Suspense>
  );
}

async function BrandPageContent({ params }: { params: PageProps<"/marcas/[slug]">["params"] }) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  const all = b.catalogBrand ? sortForDisplay((await getProducts()).filter((p) => p.brand === b.catalogBrand)) : [];
  const shown = all.slice(0, 12);
  const quote = `Olá, Qualilan! Gostaria de um orçamento de produtos ${b.name}.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: b.name,
    alternateName: b.aliases,
    logo: b.logo,
    description: b.tagline,
  };

  return (
    <main className="bg-offwhite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="relative isolate overflow-hidden bg-profundo text-white">
        <div aria-hidden className="tech-grid absolute inset-0 -z-10" />
        <FiberLines className="-z-10 opacity-60" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-24">
          <div>
            <nav aria-label="Trilha" className="mb-6 text-sm text-white/55">
              <Link href="/" className="hover:text-white">
                Início
              </Link>{" "}
              /{" "}
              <Link href="/catalogo" className="hover:text-white">
                Catálogo
              </Link>{" "}
              / <span className="text-white/80">{b.name}</span>
            </nav>
            <p className="inline-flex items-center gap-2 rounded-full bg-laranja px-3 py-1 text-xs font-semibold text-profundo">
              <span aria-hidden className="icon text-base!">
                verified
              </span>
              Distribuidor autorizado
            </p>
            <h1 className="mt-5 text-[2.25rem] font-bold leading-[1.1] tracking-[-0.02em] md:text-[3rem]">
              {b.name}
              {b.aliases?.length ? <span className="text-white/60"> (antiga {b.aliases.join(", ")})</span> : null} na Qualilan
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/75">{b.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink(quote)} target="_blank" rel="noopener" className={whatsappButtonDarkClass}>
                <WhatsAppIcon />
                Orçamento {b.name}
              </a>
              {all.length > 0 && (
                <a href="#produtos" className="inline-flex items-center gap-1 rounded-full px-5 py-3 font-semibold text-white/80 hover:text-white">
                  Ver {all.length} produtos
                  <span aria-hidden className="icon text-xl!">
                    chevron_right
                  </span>
                </a>
              )}
            </div>
          </div>
          <div className="grid aspect-[4/3] place-items-center rounded-3xl bg-white p-10">
            <Image
              src={b.logo}
              alt={`Logo ${b.name}`}
              width={b.logoW}
              height={b.logoH}
              className="h-auto max-h-24 w-full max-w-64 object-contain"
              preload
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-20">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-profundo md:text-3xl">A história da {b.name}</h2>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-marinho/80">
            {b.history.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="self-start rounded-2xl bg-white p-6 md:p-8">
          <h2 className="text-lg font-bold text-profundo">Soluções {b.name}</h2>
          <ul className="mt-5 space-y-5">
            {b.solutions.map((s) => (
              <li key={s.title} className="flex gap-3">
                <span aria-hidden className="icon mt-0.5 text-xl! text-laranja">
                  check
                </span>
                <span>
                  <span className="block font-semibold text-profundo">{s.title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-marinho/65">{s.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section id="produtos" className="scroll-mt-24 border-t border-profundo/10 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          {shown.length > 0 ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-2xl font-bold tracking-tight text-profundo md:text-3xl">Produtos {b.name} com pronta entrega</h2>
                {all.length > shown.length && (
                  <Link href={`/catalogo?marca=${encodeURIComponent(b.catalogBrand!)}`} className="font-semibold text-royal hover:underline">
                    Ver todos os {all.length} produtos
                  </Link>
                )}
              </div>
              <div className="mt-8">
                <ProductGrid products={shown} />
              </div>
            </>
          ) : (
            <div className="rounded-2xl bg-offwhite p-8 text-center md:p-12">
              <h2 className="text-2xl font-bold text-profundo">Linha {b.name} sob consulta</h2>
              <p className="mx-auto mt-3 max-w-lg text-marinho/70">
                Os produtos {b.name} ainda não estão no catálogo online. Fale com a nossa equipe: montamos o orçamento e indicamos o modelo
                certo para o seu projeto. {site.hours}.
              </p>
              <a href={whatsappLink(quote)} target="_blank" rel="noopener" className={`mt-6 ${whatsappButtonClass}`}>
                <WhatsAppIcon />
                Pedir orçamento {b.name}
              </a>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
