// Banner do topo no computador (1280 px ou mais): o conteúdo escala com a altura da tela, para o notebook ver o
// mesmo enquadramento do monitor grande. Base: 900 px de altura útil = tamanho cheio; telas maiores não crescem.
// O valor vai na variável --hz do <html>: o script inline define antes da 1ª pintura (sem pulo) e o
// HeroBackdrop atualiza no resize e na navegação pelo site.
export const HERO_BASE_H = 900;

export function heroZoom(w: number, h: number) {
  return w >= 1280 ? Math.min(1, h / HERO_BASE_H).toFixed(3) : "1";
}

export const heroZoomScript = `document.documentElement.style.setProperty("--hz",innerWidth>=1280?Math.min(1,innerHeight/${HERO_BASE_H}).toFixed(3):"1")`;
