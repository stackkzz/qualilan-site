import Image from "next/image";
import { MailIcon, WhatsAppIcon } from "@/components/whatsapp-icon";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { brands } from "@/lib/brands";
import { categories, site, telHref, units, whatsappLink } from "@/lib/site";
import { CurrentYear } from "./current-year";
import { FooterBrandLockup } from "./footer-brand";
import { legalPages } from "./legal-page";
import { socialIcons } from "./social-icons";

function Column({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 text-sm md:space-y-2.5">{children}</ul>
    </div>
  );
}

const linkClass = "inline-block py-2 text-white/60 transition-colors hover:text-white md:py-0"; // área de toque maior no celular

// Rodapé: faixa de marca em cima (logo da Qualilan e as logos dos fabricantes, em branco, levando às vitrines),
// colunas discretas embaixo. Limpo: sem cards e sem fios.
export function SiteFooter() {
  return (
    <footer className="bg-marinho text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" aria-label="Qualilan, página inicial">
              <Image src="/brand/logo-branco.svg" alt="Qualilan" width={300} height={74} className="h-auto w-40" />
            </Link>
            <Suspense>
              <FooterBrandLockup />
            </Suspense>
          </div>
          <nav aria-label="Marcas">
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-5">
              {brands.map((b) => (
                <li key={b.slug}>
                  <Link href={`/marcas/${b.slug}`} aria-label={`Produtos ${b.name}`} className="block opacity-55 transition-opacity hover:opacity-100">
                    {/* Logos em branco chapado: mesma cor para todas, sem brigar com o fundo */}
                    <Image src={b.logo} alt="" width={b.logoW} height={b.logoH} className="h-5 w-auto max-w-24 object-contain brightness-0 invert" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-12 px-5 py-12 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 lg:col-span-1">
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            Distribuidora de infraestrutura de rede, segurança eletrônica e conectividade, com 5 unidades em SP e MG.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li>
              <a href={whatsappLink("Olá, Qualilan! Gostaria de um orçamento.")} className="flex items-center gap-2 text-white/85 hover:text-[#25D366]">
                <WhatsAppIcon className="size-[18px] text-[#25D366]" />
                WhatsApp {site.whatsappLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-white/85 hover:text-laranja">
                <MailIcon className="size-[18px] text-laranja" />
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-2 text-white/60">
              <span aria-hidden className="icon text-lg! text-laranja">
                schedule
              </span>
              {site.hours}
            </li>
          </ul>
          <ul className="mt-6 flex gap-2" aria-label="Redes sociais">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-laranja hover:bg-laranja hover:text-profundo"
                >
                  <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
                    {socialIcons[s.label]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Column title="Navegação">
          {[
            { label: "Catálogo", href: "/catalogo" },
            { label: "Quem somos", href: "/sobre" },
            { label: "Unidades", href: "/#unidades" },
            { label: "Cases de sucesso", href: "/#cases" },
            { label: "Blog", href: "/blog" },
            { label: "Minha conta", href: "/conta" },
          ].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkClass}>
                {l.label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Categorias">
          {categories.slice(0, 6).map((c) => (
            <li key={c.slug}>
              <Link href={`/catalogo/${c.slug}`} className={linkClass}>
                {c.name}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Unidades" className="col-span-2 lg:col-span-1">
          {units.map((u) => (
            <li key={u.city} className="flex items-baseline justify-between gap-4">
              <span className="text-white/60">
                {u.city}
                {u.note && <span className="ml-1.5 text-xs text-amarelo">{u.note}</span>}
              </span>
              <a href={telHref(u.phone)} className="inline-block whitespace-nowrap py-2 font-medium text-white/85 hover:text-laranja md:py-0">
                {u.phone}
              </a>
            </li>
          ))}
        </Column>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-white/55 sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> Qualilan. CNPJ {site.cnpj}.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalPages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="hover:text-white">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
