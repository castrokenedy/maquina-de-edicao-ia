import { msFonteParaComposicao } from "./cortes";
import type { Palavra, Trecho } from "./tipos";

export type Pagina = { inicioMs: number; fimMs: number; linhas: Palavra[][] };

const MAX_CARACTERES_LINHA = 24;
const MAX_LINHAS = 2;
const PAUSA_NOVA_PAGINA_MS = 500;
const SOBRA_MS = 200;

const tamanho = (linha: Palavra[]) =>
  linha.map((p) => p.texto).join(" ").length;

// Converte para o tempo da timeline e agrupa em blocos de até duas linhas.
export const montarPaginas = (
  palavras: Palavra[],
  trechos: Trecho[],
  fps: number,
): Pagina[] => {
  const visiveis = palavras.flatMap((p) => {
    const meio = (p.inicioMs + p.fimMs) / 2;
    const naTimeline = msFonteParaComposicao(meio, trechos, fps);
    if (naTimeline === null) return [];
    const metade = (p.fimMs - p.inicioMs) / 2;
    return [
      { ...p, inicioMs: naTimeline - metade, fimMs: naTimeline + metade },
    ];
  });

  const paginas: Pagina[] = [];
  let atual: Pagina | null = null;
  for (const p of visiveis) {
    const anterior: Palavra | undefined = atual?.linhas.at(-1)?.at(-1);
    const quebraDeFala =
      anterior !== undefined &&
      (p.inicioMs - anterior.fimMs > PAUSA_NOVA_PAGINA_MS ||
        /[.!?…]$/.test(anterior.texto));
    const linha: Palavra[] | undefined = atual?.linhas.at(-1);
    const cabeNaLinha =
      linha !== undefined && tamanho([...linha, p]) <= MAX_CARACTERES_LINHA;

    if (
      !atual ||
      p.quebra ||
      quebraDeFala ||
      (!cabeNaLinha && atual.linhas.length === MAX_LINHAS)
    ) {
      atual = { inicioMs: p.inicioMs, fimMs: p.fimMs, linhas: [[p]] };
      paginas.push(atual);
    } else if (cabeNaLinha) {
      linha!.push(p);
      atual.fimMs = p.fimMs;
    } else {
      atual.linhas.push([p]);
      atual.fimMs = p.fimMs;
    }
  }

  return paginas.map((pagina, i) => ({
    ...pagina,
    fimMs: Math.min(
      pagina.fimMs + SOBRA_MS,
      paginas[i + 1]?.inicioMs ?? Infinity,
    ),
  }));
};
