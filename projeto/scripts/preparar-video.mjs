// Uso: node scripts/preparar-video.mjs <original> [pastaSaida=public]
// Lê o original sem alterá-lo e gera: cópia com voz normalizada + análise JSON.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const [entrada, pasta = "public"] = process.argv.slice(2);
if (!entrada || !existsSync(entrada)) {
  console.error("Informe um vídeo original existente.");
  process.exit(1);
}
const cli = fileURLToPath(
  new URL("../node_modules/@remotion/cli/remotion-cli.js", import.meta.url),
);
const rodar = (...args) => {
  const r = spawnSync(process.execPath, [cli, ...args], {
    encoding: "utf8",
    maxBuffer: 1 << 28,
  });
  if (r.status !== 0) throw new Error(r.stderr || r.stdout);
  return r;
};

mkdirSync(pasta, { recursive: true });
const nome = path.parse(entrada).name;
const saida = path.join(pasta, `${nome}-audio-tratado.mp4`);
if (existsSync(saida)) throw new Error(`Já existe, não sobrescrevo: ${saida}`);

const info = JSON.parse(
  rodar(
    "ffprobe",
    "-v",
    "error",
    "-show_streams",
    "-show_format",
    "-of",
    "json",
    entrada,
  ).stdout,
);

// Mede já em estéreo: é como o render entrega (mono duplicado soa +3 dB).
const ESTEREO = "aformat=channel_layouts=stereo";
const ALVO = "I=-14:TP=-1.5:LRA=11";
const medida = JSON.parse(
  rodar(
    "ffmpeg",
    "-hide_banner",
    "-i",
    entrada,
    "-map",
    "0:a:0",
    "-af",
    `${ESTEREO},loudnorm=${ALVO}:print_format=json`,
    "-f",
    "null",
    "-",
  ).stderr.match(/\{[\s\S]*?\}/)[0],
);

const pausas = [];
const log = rodar(
  "ffmpeg",
  "-hide_banner",
  "-i",
  entrada,
  "-map",
  "0:a:0",
  "-af",
  `silencedetect=noise=${medida.input_thresh}dB:d=0.6`,
  "-f",
  "null",
  "-",
).stderr;
for (const m of log.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
  const ms = Math.round(Number(m[2]) * 1000);
  if (m[1] === "start") pausas.push({ inicioMs: ms, fimMs: null });
  else if (pausas.length) pausas.at(-1).fimMs = ms;
}

rodar(
  "ffmpeg",
  "-hide_banner",
  "-i",
  entrada,
  "-map",
  "0:v:0",
  "-map",
  "0:a:0",
  "-c:v",
  "copy",
  "-af",
  `${ESTEREO},loudnorm=${ALVO}:measured_I=${medida.input_i}:measured_TP=${medida.input_tp}` +
    `:measured_LRA=${medida.input_lra}:measured_thresh=${medida.input_thresh}` +
    `:offset=${medida.target_offset}:linear=true`,
  "-ar",
  "48000",
  "-c:a",
  "aac",
  "-b:a",
  "192k",
  saida,
);

const relatorio = path.join(pasta, `${nome}-analise.json`);
writeFileSync(
  relatorio,
  JSON.stringify({ original: entrada, info, medida, pausas }, null, 2),
);
const v = info.streams.find((s) => s.codec_type === "video");
console.log({
  saida,
  relatorio,
  resolucao: `${v.width}x${v.height}`,
  fpsNominal: v.r_frame_rate,
  fpsMedio: v.avg_frame_rate,
  rotacao: v.side_data_list?.find((d) => "rotation" in d)?.rotation ?? 0,
  volumeOriginalLUFS: medida.input_i,
  pausasLongas: pausas.length,
});
