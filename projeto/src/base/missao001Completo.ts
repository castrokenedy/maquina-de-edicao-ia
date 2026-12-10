import { MISSAO_001_AMOSTRA } from "./missao001";
import { montarPaginas } from "./paginas";
import { PALAVRAS_MAPA } from "./palavrasCompleto.generated";
import type { EdicaoProps, Palavra } from "./tipos";

// Vídeo completo: 0–78,667 s (2360 quadros), um único trecho, sem cortes.
// A amostra aprovada (33,60–41,60 s) entra com as palavras, tempos,
// destaques e quebras da V01 r2, sem alteração.
const INICIO_AMOSTRA_MS = 33600;
const FIM_AMOSTRA_MS = 41600;

const doMapa: Palavra[] = PALAVRAS_MAPA.map(([texto, inicioMs, fimMs, d]) => ({
  texto,
  inicioMs,
  fimMs,
  ...(d ? { destaque: true } : {}),
})).filter((p) => {
  const meio = (p.inicioMs + p.fimMs) / 2;
  return meio < INICIO_AMOSTRA_MS || meio > FIM_AMOSTRA_MS;
});

// Garante que a primeira página da amostra comece igual à V01 r2.
const daAmostra: Palavra[] = MISSAO_001_AMOSTRA.palavras.map((p, i) =>
  i === 0 ? { ...p, quebra: true } : p,
);

const TRECHOS = [{ inicioMs: 0, fimMs: 78667 }];

// Palavras curtas que não devem ficar sozinhas no fim de uma página
// ("as", "e", "que"...): a quebra passa a abrir a página seguinte.
const FUNCOES = new Set([
  "a", "as", "o", "os", "e", "de", "da", "do", "das", "dos", "em", "no", "na",
  "nos", "nas", "um", "uma", "que", "com", "para", "por", "pra", "ao", "ou",
  "mas", "se",
]);
const limpa = (t: string) => t.toLowerCase().replace(/[^a-zà-ú]/g, "");
const naAmostra = (p: Palavra) => {
  const meio = (p.inicioMs + p.fimMs) / 2;
  return meio >= INICIO_AMOSTRA_MS && meio <= FIM_AMOSTRA_MS;
};

// Só mexe fora da amostra aprovada (ela segue idêntica à V01 r2).
const evitarFimEmPalavraCurta = (palavras: Palavra[]): Palavra[] => {
  const atual = palavras.map((p) => ({ ...p }));
  for (let passo = 0; passo < 80; passo++) {
    const paginas = montarPaginas(atual, TRECHOS, 30);
    let mudou = false;
    for (const pagina of paginas) {
      const todas = pagina.linhas.flat();
      // Trecho final só de palavras curtas ("com que"): vai junto para a
      // página seguinte, começando na primeira delas.
      let i = todas.length;
      while (i > 0 && FUNCOES.has(limpa(todas[i - 1].texto))) i--;
      if (i === todas.length || i === 0) continue;
      const ultima = todas[i];
      const alvo = atual.find((p) => p.inicioMs === ultima.inicioMs);
      if (!alvo || alvo.quebra || naAmostra(alvo)) continue;
      alvo.quebra = true;
      mudou = true;
      break;
    }
    if (!mudou) break;
  }
  return atual;
};

export const MISSAO_001_COMPLETO: EdicaoProps = {
  ...MISSAO_001_AMOSTRA,
  trechos: TRECHOS,
  palavras: evitarFimEmPalavraCurta(
    [...doMapa, ...daAmostra].sort((a, b) => a.inicioMs - b.inicioMs),
  ),
};

// Palavras que a transcrição automática marcou como incertas (não confirmadas).
export const INCERTAS_MS = PALAVRAS_MAPA.filter((p) => p[4]).map((p) => p[1]);
