"use client";

import Link from "next/link";

// Erro inesperado: mensagem simples, sem detalhes do servidor (o detalhe fica no log da Vercel).
// O código "digest" ajuda a equipe a achar o erro no log sem expor nada ao visitante.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex flex-1 items-center justify-center bg-offwhite px-5 py-24">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold text-profundo">Algo deu errado</h1>
        <p className="mt-3 text-marinho/70">Não foi possível carregar esta página agora. Tente de novo em instantes.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-md bg-profundo px-5 py-3 text-sm font-semibold text-white hover:bg-royal"
          >
            Tentar de novo
          </button>
          <Link href="/" className="rounded-md px-5 py-3 text-sm font-semibold text-profundo hover:bg-white">
            Ir para o início
          </Link>
        </div>
        {error.digest && <p className="mt-8 text-xs text-marinho/40">Código do erro: {error.digest}</p>}
      </div>
    </main>
  );
}
