// Exportação local em MP4 H.264 + AAC, 1080x1920, 30 fps, 8 s.
// Conferir (não renderiza):  node scripts/exportar.mjs <composição> <nome>
// Exportar (só com aprovação humana explícita): acrescentar --aprovado
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ESPERADO = { width: 1080, height: 1920, fps: 30, quadros: 240 };

const args = process.argv.slice(2);
const aprovado = args.includes("--aprovado");
const [id, nome] = args.filter((a) => !a.startsWith("--"));
const parar = (msg) => {
  console.error(msg);
  process.exit(1);
};
if (!id || !/^[\w-]+$/.test(nome ?? "")) {
  parar("Uso: node scripts/exportar.mjs <composição> <nome> [--aprovado]");
}

const raiz = fileURLToPath(new URL("..", import.meta.url));
const cli = path.join(raiz, "node_modules/@remotion/cli/remotion-cli.js");
const saida = path.join(raiz, "..", "entregas", `${nome}.mp4`);
const rodar = (argumentos, capturar = true) => {
  const r = spawnSync(process.execPath, [cli, ...argumentos], {
    cwd: raiz,
    encoding: "utf8",
    stdio: capturar ? ["ignore", "pipe", "pipe"] : "inherit",
  });
  if (r.status !== 0) parar(r.stderr || "Falha no Remotion.");
  return r.stdout;
};

if (existsSync(saida)) parar(`Já existe, não sobrescrevo: ${saida}`);

const lista = rodar(["compositions", "src/index.ts"]);
const linha = lista.split("\n").find((l) => l.trim().split(/\s+/)[0] === id);
if (!linha) parar(`Composição não encontrada: ${id}`);
const [, fps, tamanho, quadros] = linha.trim().split(/\s+/);
if (
  Number(fps) !== ESPERADO.fps ||
  tamanho !== `${ESPERADO.width}x${ESPERADO.height}` ||
  Number(quadros) !== ESPERADO.quadros
) {
  parar(`Fora do padrão: ${linha.trim()}`);
}

const render = [
  "render",
  "src/index.ts",
  id,
  saida,
  "--codec=h264",
  "--audio-codec=aac",
  "--audio-bitrate=192k",
  "--crf=18",
  "--pixel-format=yuv420p",
  "--color-space=bt709",
  "--jpeg-quality=95",
  "--overwrite=false",
];

console.log(`Composição conferida: ${linha.trim()}`);
console.log(`remotion ${render.join(" ")}`);
if (!aprovado) {
  console.log("Simulação: nada foi renderizado.");
  process.exit(0);
}

mkdirSync(path.dirname(saida), { recursive: true });
rodar(render, false);
console.log(
  rodar([
    "ffprobe",
    "-v",
    "error",
    "-show_entries",
    "stream=codec_name,width,height,r_frame_rate:format=duration",
    "-of",
    "compact",
    saida,
  ]),
);
console.log("Abrir o arquivo e conferir áudio, sincronia, legenda, enquadramento e CTA.");
