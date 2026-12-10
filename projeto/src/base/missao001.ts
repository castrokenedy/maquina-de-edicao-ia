import type { EdicaoProps, Palavra } from "./tipos";

type Extra = Pick<Palavra, "destaque" | "quebra">;
const w = (
  texto: string,
  inicioMs: number,
  fimMs: number,
  extra: Extra = {},
): Palavra => ({ texto, inicioMs, fimMs, ...extra });

const D = { destaque: true };
const Q = { quebra: true };

// Amostra V01-simples: 33,60–41,60 s do original (quadros 1008–1247).
// Tempos: docs/timeline.json (legendas_amostra). Transcrição automática,
// ainda sem conferência de ouvido.
export const MISSAO_001_AMOSTRA: EdicaoProps = {
  video: "snapinsta-1796752336234.mp4",
  larguraFonte: 720,
  alturaFonte: 1280,
  trechos: [{ inicioMs: 33600, fimMs: 41600 }],
  // Rosto já centralizado no trecho: sem zoom adicional.
  focos: [],
  placaOpaca: true,
  palavras: [
    w("a", 33680, 33840),
    w("terapia", 33840, 34120, D),
    w("gênica", 34120, 34440, D),
    w("transformadora", 34440, 35300),
    w("e", 35300, 36200, Q),
    w("biofábricas", 36200, 37360, D),
    w("que", 37360, 37720, Q),
    w("a", 37720, 37840),
    w("gente", 37840, 37960),
    w("consegue", 37960, 38360),
    w("transformar", 38360, 38920),
    w("no", 38920, 39040, Q),
    w("olho", 39040, 39360),
    w("e", 39360, 39940, Q),
    w("produz", 39940, 40360),
    w("o", 40360, 40520),
    w("seu", 40520, 40640),
    w("próprio", 40640, 40820, D),
    w("remédio.", 40820, 41380, D),
  ],
};
