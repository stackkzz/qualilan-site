// Bloco de ícone padrão do site: redondo como o símbolo da marca, com fundo da marca; o ícone se preenche no hover do pai (.group).
export function IconTile({ icon, size = "md" }: { icon: string; size?: "sm" | "md" | "lg" }) {
  const box = { sm: "size-10", md: "size-12", lg: "size-14" }[size];
  const glyph = { sm: "text-xl!", md: "text-2xl!", lg: "text-[1.75rem]!" }[size];
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-royal/8 text-royal transition-colors duration-300 group-hover:bg-profundo group-hover:text-amarelo ${box}`}
    >
      <span className={`icon icon-hover-fill ${glyph}`}>{icon}</span>
    </span>
  );
}
