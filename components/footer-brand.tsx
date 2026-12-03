"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brands } from "@/lib/brands";

// Na vitrine de um fabricante (/marcas/x), o rodapé mostra "Qualilan + logo da marca", como selo de distribuidor.
export function FooterBrandLockup() {
  const slug = usePathname().match(/^\/marcas\/([^/]+)/)?.[1];
  const b = brands.find((x) => x.slug === slug);
  if (!b) return null;
  return (
    <Link
      href={`/marcas/${b.slug}`}
      className="flex items-center gap-3 rounded-full border border-white/15 py-1.5 pl-4 pr-1.5 text-sm text-white/70 transition-colors hover:border-white/40 hover:text-white"
    >
      <span>Distribuidor autorizado</span>
      <span className="grid h-9 place-items-center rounded-full bg-white px-4">
        <Image src={b.logo} alt={b.name} width={b.logoW} height={b.logoH} className="h-5 w-auto max-w-24 object-contain" />
      </span>
    </Link>
  );
}
