// Vídeo reduzido na V02 (briefing, seções 4 e 5): canto inferior direito,
// ~42% x 34% do quadro, acima da faixa da legenda (y 1270).
// x/y/largura/altura em px do quadro 1080x1920; inicioMs no arquivo original.
export const JANELA = {
  x: 536,
  y: 597,
  largura: 454,
  altura: 653,
  raio: 32,
  filete: 3,
  inicioMs: 35300,
  transicaoQuadros: 12,
};

export type Janela = typeof JANELA;
