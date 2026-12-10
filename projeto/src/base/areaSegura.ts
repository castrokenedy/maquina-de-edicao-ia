// Suposição conservadora para Reels em 1080x1920 (briefing da MISSÃO 001).
// Não existe área segura universal: conferir na plataforma de destino.
export const AREA_SEGURA = {
  topo: 200,
  base: 320,
  esquerda: 90,
  direita: 90,
} as const;

// Faixa das legendas (motion não deve ocupar). Coincide com a legenda
// já gravada no original, que fica coberta pela placa.
export const FAIXA_LEGENDA = { top: 1270, height: 170 } as const;
