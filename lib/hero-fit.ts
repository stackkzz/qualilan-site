// Banner do topo no computador (1280 px ou mais de largura): espaços, título e ícones acompanham a altura da tela.
// --hf vai de 0 (tela de 650 px de altura útil ou menos: tudo no mínimo) a 1 (900 px ou mais: tamanho cheio);
// a largura e o alinhamento com o cabeçalho não mudam. O script inline define antes da 1ª pintura (sem pulo)
// e o HeroBackdrop atualiza no resize e na navegação pelo site.
export const heroFit = (w: number, h: number) => (w >= 1280 ? Math.min(1, Math.max(0, (h - 650) / 250)).toFixed(3) : "1");

export const heroFitScript = `document.documentElement.style.setProperty("--hf",innerWidth>=1280?Math.min(1,Math.max(0,(innerHeight-650)/250)).toFixed(3):"1")`;
