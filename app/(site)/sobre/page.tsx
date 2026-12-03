import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconTile } from "@/components/icon-tile";
import { WhatsAppIcon, whatsappButtonClass } from "@/components/whatsapp-icon";
import { googleRating, site, whatsappLink } from "@/lib/site";
import { FiberLines } from "@/components/fiber-lines";
import { PhotoCarousel } from "@/components/photo-carousel";
import { socialIcons } from "@/components/social-icons";
import { Spotlight } from "@/components/spotlight";
import condominios from "@/public/ref/instagram/condominios-treinamento.jpg";
import equipe from "@/public/ref/instagram/next-business-equipe.jpg";
import palestra from "@/public/ref/instagram/next-business-palestra.jpg";
import smartfast from "@/public/ref/instagram/smartfast-treinamento.jpg";

export const metadata: Metadata = {
  title: "Quem somos | Qualilan",
  description:
    "Desde 2001 distribuindo soluções de infraestrutura de rede, data center, segurança eletrônica e elétrica. Cinco unidades com pronta entrega em SP e MG.",
};

// Fontes: LinkedIn da Qualilan (fundação, missão, "Top 5", áreas), loja.qualilan.com.br/quem-somos e Instagram @grupo.qualilan.
const facts = [
  { value: "2001", label: "Ano de fundação", visual: "timeline" },
  { value: "Top 5", label: "Entre os distribuidores de cabeamento estruturado do Brasil", visual: "medal" },
  { value: "5", label: "Unidades com pronta entrega em SP e MG", visual: "pins" },
  { value: googleRating.score, label: `No Google, com ${googleRating.count} avaliações`, visual: "stars" },
] as const;

// Detalhe acima de cada número: linha 2001→hoje, medalha, cinco pinos (um por unidade) e cinco estrelas.
function FactVisual({ kind }: { kind: (typeof facts)[number]["visual"] }) {
  if (kind === "timeline")
    return (
      <span className="flex w-full max-w-40 items-center gap-1.5 text-xs font-semibold text-marinho/50">
        <span className="size-2 rounded-full bg-profundo" />
        <span className="h-px flex-1 bg-gradient-to-r from-profundo to-laranja" />
        <span className="size-2 rounded-full bg-laranja" />
        hoje
      </span>
    );
  if (kind === "medal") return <span className="icon icon-fill text-[26px]! text-laranja">workspace_premium</span>;
  if (kind === "pins")
    return (
      <span className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={`icon icon-fill text-[22px]! ${i === 0 ? "text-laranja" : "text-profundo/80"}`}>
            location_on
          </span>
        ))}
      </span>
    );
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="icon icon-fill text-[22px]! text-laranja">
          star
        </span>
      ))}
    </span>
  );
}

const areas = [
  { icon: "settings_ethernet", title: "Infraestrutura de rede e conectividade", text: "Cabeamento estruturado, fibra óptica, switches e wireless.", href: "/catalogo/cabos-lan", cta: "Ver cabos de rede" },
  { icon: "dns", title: "Data center", text: "Soluções para salas técnicas, racks e conectividade de alta densidade.", href: "/#projetos", cta: "Ver projetos de data center" },
  { icon: "videocam", title: "Segurança eletrônica", text: "CFTV e controle de acesso, do projeto à capacitação da equipe.", href: "/catalogo/cftv", cta: "Ver CFTV" },
  { icon: "electrical_services", title: "Elétrica", text: "Cabos elétricos e acabamento para instalações organizadas e seguras.", href: "/catalogo/cabos-eletricos", cta: "Ver cabos elétricos" },
];

// Topo: fotos reais da Qualilan, trocando sozinhas.
const heroPhotos = [
  { src: equipe, alt: "Equipe Qualilan com parceiros premiados no Next Business Bauru 2026", caption: "Next Business Bauru 2026" },
  { src: palestra, alt: "Palestra no Next Business Bauru, com o telão do evento e a plateia", caption: "Next Business Bauru 2026" },
  { src: smartfast, alt: "Instrutor da Control iD treinando a equipe técnica da SmartFast", caption: "Capacitação Control iD" },
  { src: condominios, alt: "Turma do treinamento de controle de acesso para condomínios, em Bauru", caption: "Treinamento em Bauru" },
];

const sustainability = [
  { icon: "cable", title: "GigaLAN Green, da Lightera", text: "Cabeamento estruturado com proposta mais sustentável, para projetos que olham para o impacto ambiental." },
  { icon: "local_hospital", title: "Programa Green IT", text: "Projeto de tecnologia e sustentabilidade com a Unimed Araraquara, um dos nossos cases." },
  { icon: "bolt", title: "Redes ópticas Laserway", text: "Redes 100% ópticas que reduzem o uso de plástico e o consumo de energia." },
];

export default function AboutPage() {
  return (
    <main className="overflow-x-clip bg-white">
      {/* Hero dividido: texto e foto real da equipe */}
      <section className="relative isolate overflow-hidden bg-profundo text-white">
        {/* Fundo: grade técnica + brilho atrás das fotos (sem os fios, pedido da Qualilan) */}
        <div aria-hidden className="tech-grid absolute inset-0 -z-10" />
        <div aria-hidden className="q-glow absolute right-[8%] top-1/2 -z-10 size-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(49_46_127/0.9),transparent)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-28 md:pt-24 md:pb-36 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="hero-title text-[2.5rem] font-bold leading-[1.05] tracking-[-0.03em] md:text-[3.5rem]">
              Há 25 anos conectando empresas à tecnologia certa.
            </h1>
            <p style={{ "--i": 1 } as React.CSSProperties} className="hero-in mt-6 max-w-lg text-lg leading-relaxed text-white/75">
              Distribuidora de soluções de valor agregado em infraestrutura de rede, data center, segurança eletrônica e
              elétrica, com time técnico especializado.
            </p>
          </div>
          {/* shortcut: só fotos de eventos por enquanto; entram as fotos de cada unidade quando a Qualilan (Maira) enviar */}
          <PhotoCarousel
            photos={heroPhotos}
            preload
            sizes="(min-width: 1024px) 520px, 100vw"
            imageClassName="hero-photo object-cover object-top"
            className="aspect-[16/11] rounded-3xl ring-1 ring-white/15 shadow-[0_30px_80px_-30px_rgba(0,0,26,0.9)]"
          />
        </div>
      </section>

      {/* Fatos: card que sobe sobre o fim do hero; cada número tem um detalhe visual ligado ao que ele significa */}
      <section className="relative z-10 -mt-16 px-5 md:-mt-20">
        <dl className="reveal-title mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-[0_30px_70px_-35px_rgba(18,23,68,0.55)] ring-1 ring-profundo/5 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex flex-col items-center p-6 text-center md:p-8 ${i % 2 === 1 ? "border-l border-profundo/10" : ""} ${i >= 2 ? "border-t border-profundo/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="sr-only">{f.label}</dt>
              <dd aria-hidden className="flex h-7 w-full items-center justify-center">
                <FactVisual kind={f.visual} />
              </dd>
              <dd className="mt-5 text-4xl font-bold leading-none tracking-[-0.03em] text-profundo tabular-nums md:text-5xl">{f.value}</dd>
              <dd className="mt-3 max-w-[15rem] text-sm leading-snug text-marinho/60">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Quem somos + missão */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="max-w-xl space-y-5 text-[17px] leading-relaxed text-marinho/80">
            <h2 className="text-3xl font-bold tracking-[-0.02em] text-profundo md:text-[2.5rem]">Quem somos</h2>
            <p>
              A Qualilan é reconhecida pelo atendimento, pelos preços competitivos e pela disponibilidade de materiais.
              Atuamos na distribuição de soluções de tecnologia da informação e cabeamento estruturado para empresas de
              todos os portes.
            </p>
            <p>
              Construímos relações duradouras com base em ética e transparência, ao lado de fabricantes líderes. Nosso
              time se atualiza constantemente e ouve cada cliente para indicar a solução mais eficiente e econômica para o
              projeto.
            </p>
          </div>
          <blockquote className="reveal-title relative overflow-hidden rounded-3xl bg-offwhite p-10 md:p-14">
            <Image src="/brand/q-azul.png" alt="" width={1204} height={1244} aria-hidden className="pointer-events-none absolute -bottom-16 -right-16 w-72 opacity-[0.07]" />
            <p className="relative text-sm font-semibold text-royal">Nossa missão</p>
            <p className="relative mt-4 text-3xl font-bold leading-tight tracking-[-0.02em] text-profundo md:text-4xl">
              Apoiar parceiros na conquista de novos negócios.
            </p>
            {/* Valores: página "Quem somos" da loja atual */}
            <p className="relative mt-6 text-sm leading-relaxed text-marinho/65">
              <span className="font-semibold text-profundo">Valores:</span> ética e transparência, disciplina, humildade,
              excelência e proatividade.
            </p>
          </blockquote>
        </div>
      </section>

      {/* Áreas de atuação */}
      <section className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="reveal-title max-w-2xl text-3xl font-bold tracking-[-0.02em] text-profundo md:text-[2.5rem]">
            Um ecossistema integrado para o seu projeto
          </h2>
          <Spotlight>
          <ul className="reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <li key={a.title}>
                <Link href={a.href} data-spot className="spot lift group flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6">
                  <IconTile icon={a.icon} />
                  <h3 className="mt-5 font-semibold leading-snug text-profundo">{a.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-marinho/65">{a.text}</p>
                  <span className="mt-5 text-sm font-semibold text-royal group-hover:underline">{a.cta}</span>
                </Link>
              </li>
            ))}
          </ul>
          </Spotlight>
        </div>
      </section>

      {/* Por dentro: eventos e treinamentos do Instagram */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="reveal-title max-w-2xl text-3xl font-bold tracking-[-0.02em] text-profundo md:text-[2.5rem]">
            Por dentro da Qualilan
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-marinho/65">
            Eventos, treinamentos e capacitações que aproximam fabricantes, integradores e clientes.
          </p>
          <div className="reveal mt-12 grid gap-5 lg:grid-cols-3">
            {/* Foto diferente da do topo: o palco do evento, com o telão do Next Business */}
            <article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl p-8 text-white lg:col-span-2">
              <PhotoCarousel
                photos={[
                  { src: palestra, alt: "Palestra no Next Business Bauru, com o telão do evento e a plateia" },
                  { src: equipe, alt: "Equipe Qualilan com parceiros premiados no Next Business Bauru 2026" },
                ]}
                sizes="(min-width: 1024px) 760px, 100vw"
                imageClassName="object-cover object-[50%_30%]"
                className="absolute! inset-0 -z-20"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-marinho via-marinho/60 to-marinho/0" />
              <p className="text-sm font-semibold text-amarelo">Evento, novembro de 2026</p>
              <h3 className="mt-2 text-2xl font-bold">Next Business Bauru</h3>
              <p className="mt-2 max-w-lg text-white/80">
                Uma imersão no futuro da tecnologia e da segurança, com parceiros e clientes, sobre como otimizar a
                infraestrutura das empresas.
              </p>
            </article>
            <article className="group flex flex-col overflow-hidden rounded-3xl border border-profundo/10">
              <div className="relative aspect-[4/3] overflow-hidden">
                <PhotoCarousel
                  photos={[{ src: smartfast, alt: "Instrutor da Control iD treinando a equipe técnica da SmartFast" }]}
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="absolute! inset-0"
                />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold text-royal">Capacitação, setembro de 2026</p>
                <h3 className="mt-2 text-lg font-bold text-profundo">Control iD com a SmartFast</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-marinho/65">
                  Treinamento mão na massa para a equipe técnica instalar, configurar e manter os produtos de um grande
                  projeto.
                </p>
              </div>
            </article>
            <article className="group grid overflow-hidden rounded-3xl bg-offwhite sm:grid-cols-2 lg:col-span-2">
              <div className="relative aspect-[16/11] overflow-hidden sm:aspect-auto">
                <PhotoCarousel
                  photos={[{ src: condominios, alt: "Turma do treinamento de controle de acesso para condomínios, em Bauru" }]}
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="absolute! inset-0"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-sm font-semibold text-royal">Treinamento, setembro de 2026</p>
                <h3 className="mt-1 text-lg font-bold text-profundo">Controle de acesso para condomínios</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-marinho/65">
                  Em Bauru, com a Control iD: reconhecimento facial, registro de visitantes e gestão de acessos pensados
                  para a rotina do condomínio de um cliente.
                </p>
              </div>
            </article>
            <Link
              href="/blog"
              className="lift group flex flex-col rounded-3xl bg-offwhite p-6 md:p-8"
            >
              <IconTile icon="school" size="lg" />
              <h3 className="mt-6 text-lg font-bold text-profundo">Conteúdo técnico</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-marinho/65">
                Artigos no blog e dicas de especificação no Instagram: fibra óptica, 5G, cabeamento sustentável e mais.
              </p>
              <span className="mt-5 text-sm font-semibold text-royal group-hover:underline">Ler os artigos do blog</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Sustentabilidade */}
      <section className="relative isolate overflow-hidden bg-profundo py-20 text-white md:py-28">
        <div aria-hidden className="tech-grid absolute inset-0 -z-10" />
        {/* Fios só na metade de baixo: passam atrás dos cards e nunca pelo título e subtítulo */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-1/2 -z-10">
          <FiberLines tone="green" />
        </div>
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal-title max-w-2xl">
            <span className="grid size-14 place-items-center rounded-2xl bg-[#7DDB8E]/15 text-[#7DDB8E] ring-1 ring-[#7DDB8E]/30">
              <span className="icon icon-fill text-3xl!">eco</span>
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-[-0.02em] md:text-[2.5rem] md:leading-[1.1]">
              Tecnologia com responsabilidade
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/70">
              Infraestrutura de rede também pode ser uma escolha mais consciente.
            </p>
          </div>
          {/* Cada card tem fundo próprio: na entrada, o fade não deixa aparecer cinza por trás */}
          <ul className="reveal mt-12 grid gap-5 md:grid-cols-3">
            {sustainability.map((s) => (
              <li
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#1A2056] p-7 transition-colors hover:border-[#7DDB8E]/50"
              >
                {/* "Fibra" acesa no topo do card */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7DDB8E] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                <span className="grid size-12 place-items-center rounded-xl bg-[#7DDB8E]/12 text-[#7DDB8E]">
                  <span className="icon text-2xl!">{s.icon}</span>
                </span>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Redes e contato */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
          <div className="rounded-3xl border border-profundo/10 p-8 md:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-profundo">Acompanhe a Qualilan</h2>
            <p className="mt-3 text-marinho/65">Lançamentos, eventos e dicas técnicas no Instagram e no LinkedIn.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.socials
                .filter((s) => s.label === "Instagram" || s.label === "LinkedIn")
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${s.label} da Qualilan`}
                    className="grid size-14 place-items-center rounded-2xl border-2 border-profundo/15 text-profundo transition-colors hover:border-profundo hover:bg-profundo hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
                      {socialIcons[s.label]}
                    </svg>
                  </a>
                ))}
            </div>
          </div>
          <div className="rounded-3xl bg-offwhite p-8 md:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-profundo">Vamos conversar sobre o seu projeto</h2>
            <p className="mt-3 text-marinho/65">Atendimento: {site.hours.toLowerCase()}.</p>
            <a href={whatsappLink("Olá, Qualilan! Gostaria de falar com um especialista.")} className={`mt-6 ${whatsappButtonClass}`}>
              <WhatsAppIcon />
              Falar com um especialista
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
