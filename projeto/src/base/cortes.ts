import type { Trecho } from "./tipos";

export type Segmento = { from: number; trimBefore: number; duracao: number };

export const calcularSegmentos = (
  trechos: Trecho[],
  fps: number,
): Segmento[] => {
  let from = 0;
  return trechos.map((t) => {
    const trimBefore = Math.round((t.inicioMs / 1000) * fps);
    const duracao = Math.round((t.fimMs / 1000) * fps) - trimBefore;
    const segmento = { from, trimBefore, duracao };
    from += duracao;
    return segmento;
  });
};

export const duracaoTotal = (trechos: Trecho[], fps: number) =>
  calcularSegmentos(trechos, fps).reduce((soma, s) => soma + s.duracao, 0);

// Tempo do original -> tempo da timeline (ms). null se caiu em um corte.
export const msFonteParaComposicao = (
  ms: number,
  trechos: Trecho[],
  fps: number,
): number | null => {
  const segmentos = calcularSegmentos(trechos, fps);
  for (let i = 0; i < trechos.length; i++) {
    if (ms >= trechos[i].inicioMs && ms <= trechos[i].fimMs) {
      const s = segmentos[i];
      return ((s.from - s.trimBefore) / fps) * 1000 + ms;
    }
  }
  return null;
};
