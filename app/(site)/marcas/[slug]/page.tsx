import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductListing } from "@/components/product-listing";
import { PageLoader } from "@/components/qualilan-loader";
import { WhatsAppIcon, whatsappButtonClass } from "@/components/whatsapp-icon";
import { brands, getBrand } from "@/lib/brands";
import { getCategory, getProducts, parseSort } from "@/lib/catalog";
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

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

// Leitura de params dentro de Suspense: exigência da navegação instantânea (Cache Components).
export default function BrandPage({ params, searchParams }: PageProps<"/marcas/[slug]">) {
  return (
    <Suspense fallback={<PageLoader />}>
      <BrandPageContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

// Vitrine do fabricante, no formato de distribuidor: logo e uma linha sobre a marca no topo,
// os produtos dela logo abaixo (com filtro por categoria) e a história curta no fim, para quem quer ler.
async function BrandPageContent({
  params,
  searchParams,
}: {
  params: PageProps<"/marcas/[slug]">["params"];
  searchParams: PageProps<"/marcas/[slug]">["searchParams"];
}) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  const sp = await searchParams;
  const all = b.catalogBrand ? (await getProducts()).filter((p) => p.brand === b.catalogBrand) : [];
  const cats = [...new Set(all.map((p) => p.category))]
    .map((slug) => ({ slug, name: getCategory(slug)?.name ?? slug, count: all.filter((p) => p.category === slug).length }))
    .sort((x, y) => y.count - x.count);
  const categoria = cats.some((c) => c.slug === one(sp.categoria)) ? one(sp.categoria) : undefined;
  const list = categoria ? all.filter((p) => p.category === categoria) : all;
  const quote = `Olá, Qualilan! Gostaria de um orçamento de produtos ${b.name}.`;
  const [intro, ...more] = b.history;

  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active ? "border-profundo bg-profundo text-white" : "border-profundo/15 bg-white text-profundo hover:border-profundo/40"
    }`;

  const jsonLd = { "@context": "https://schema.org", "@type": "Brand", name: b.name, alternateName: b.aliases, logo: b.logo, description: b.tagline };

  return (
    <main className="bg-offwhite">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Topo da marca */}
      <section className="border-b border-profundo/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 md:pb-12">
          <nav aria-label="Trilha" className="text-sm text-marinho/55">
            <Link href="/catalogo" className="hover:text-profundo">
              Catálogo
            </Link>{" "}
            / <span className="text-marinho/80">Marcas</span> / <span className="text-profundo">{b.name}</span>
          </nav>
          <div className="mt-8 grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            {/* Logo no tamanho próximo do arquivo original: maior que isso, as logos em PNG pequeno borram */}
            <div className="grid h-24 w-52 place-items-center rounded-2xl border border-profundo/10 px-7">
              <Image src={b.logo} alt={`Logo ${b.name}`} width={b.logoW} height={b.logoH} quality={90} className="h-auto max-h-11 w-auto max-w-full object-contain" preload />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-profundo md:text-4xl">
                {b.name}
                {b.aliases?.length ? <span className="font-medium text-marinho/45"> (antiga {b.aliases.join(", ")})</span> : null}
              </h1>
              <p className="mt-2 max-w-xl text-marinho/70">{b.tagline}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-profundo">
                <span aria-hidden className="icon icon-fill text-lg! text-laranja">
                  verified
                </span>
                Qualilan é distribuidor autorizado {b.name}
              </p>
            </div>
            <a href={whatsappLink(quote)} target="_blank" rel="noopener" className={whatsappButtonClass}>
              <WhatsAppIcon />
              Pedir orçamento
            </a>
          </div>
        </div>
      </section>

      {/* Produtos da marca */}
      <section id="produtos" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 md:py-12">
        {all.length > 0 ? (
          <>
            {cats.length > 1 && (
              <nav aria-label="Categorias" className="mb-6 flex flex-wrap gap-2">
                <Link href={`/marcas/${b.slug}`} className={chip(!categoria)} aria-current={!categoria ? "page" : undefined}>
                  Todos <span className="opacity-60">{all.length}</span>
                </Link>
                {cats.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/marcas/${b.slug}?categoria=${c.slug}`}
                    className={chip(categoria === c.slug)}
                    aria-current={categoria === c.slug ? "page" : undefined}
                  >
                    {c.name} <span className="opacity-60">{c.count}</span>
                  </Link>
                ))}
              </nav>
            )}
            <ProductListing
              products={list}
              base={`/marcas/${b.slug}`}
              params={{ categoria }}
              sort={parseSort(one(sp.ordem))}
              page={one(sp.pagina)}
              empty={null}
            />
          </>
        ) : (
          <div className="rounded-2xl bg-white p-8 text-center md:p-12">
            <h2 className="text-xl font-bold text-profundo">Linha {b.name} sob consulta</h2>
            <p className="mx-auto mt-2 max-w-md text-marinho/70">
              Os produtos {b.name} ainda não estão no catálogo online. A nossa equipe monta o orçamento e indica o modelo certo. {site.hours}.
            </p>
            <a href={whatsappLink(quote)} target="_blank" rel="noopener" className={`mt-6 ${whatsappButtonClass}`}>
              <WhatsAppIcon />
              Pedir orçamento {b.name}
            </a>
          </div>
        )}
      </section>

      {/* Sobre a marca: curto, com o resto em "Ler mais" */}
      <section className="border-t border-profundo/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr] md:py-16">
          <div>
            <h2 className="text-xl font-bold text-profundo">Sobre a {b.name}</h2>
            <p className="mt-3 leading-relaxed text-marinho/75">{intro}</p>
            {more.length > 0 && (
              <details className="group mt-3">
                <summary className="cursor-pointer list-none text-sm font-semibold text-royal hover:underline [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Ler mais</span>
                  <span className="hidden group-open:inline">Ler menos</span>
                </summary>
                <div className="mt-3 space-y-3 leading-relaxed text-marinho/75">
                  {more.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </details>
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold text-profundo">Linhas {b.name}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {b.solutions.map((s) => (
                <li key={s.title} title={s.text} className="rounded-full bg-offwhite px-4 py-2 text-sm font-medium text-profundo">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
