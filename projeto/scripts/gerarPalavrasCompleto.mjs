// Gera src/base/palavrasCompleto.generated.ts a partir do mapa da equipe.
// Só leitura dos arquivos de entrada; nada é renderizado.
import { readFileSync, writeFileSync } from "node:fs";

const BASE = "E:/CLAUDE/Edicao de Videos";
const palavras = JSON.parse(
  readFileSync(`${BASE}/workspace/briefing/palavras-ms.json`, "utf8"),
);
const mapa = JSON.parse(readFileSync(`${BASE}/docs/timeline-completo.json`, "utf8"));

const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const lista = palavras.map((w) => ({
  texto: w.texto,
  inicioMs: w.startMs,
  fimMs: w.endMs,
  incerto: w.incerto,
  destaque: false,
}));

const naoEncontrados = [];
for (const d of mapa.palavras_destaque) {
  const ini = Math.round(d.inicio * 1000);
  const alvo = norm(d.texto);
  let achou = false;
  // O mapa às vezes marca o início da 2ª palavra da expressão: 2ª passada
  // aceita a 1ª palavra até 700 ms antes.
  for (const folga of [150, 700]) {
  for (let i = 0; i < lista.length && !achou; i++) {
    const dif = lista[i].inicioMs - ini;
    if (dif > 150 || dif < -folga) continue;
    let acc = "";
    for (let j = i; j < lista.length && acc.length < alvo.length; j++) {
      acc += norm(lista[j].texto);
      if (acc === alvo) {
        for (let k = i; k <= j; k++) lista[k].destaque = true;
        achou = true;
        break;
      }
    }
  }
  }
  if (!achou) naoEncontrados.push(`${d.inicio} ${d.texto}`);
}

const linhas = lista.map(
  (w) =>
    `  [${JSON.stringify(w.texto)}, ${w.inicioMs}, ${w.fimMs}, ${w.destaque ? 1 : 0}, ${w.incerto ? 1 : 0}],`,
);
writeFileSync(
  "src/base/palavrasCompleto.generated.ts",
  `// GERADO por scripts/gerarPalavrasCompleto.mjs. Não editar à mão.\n// [texto, inicioMs, fimMs, destaque, incerto]\nexport const PALAVRAS_MAPA: [string, number, number, 0 | 1, 0 | 1][] = [\n${linhas.join("\n")}\n];\n`,
);
console.log("palavras:", lista.length, "destaques marcados:", lista.filter((w) => w.destaque).length);
console.log("destaques sem correspondência:", naoEncontrados);
