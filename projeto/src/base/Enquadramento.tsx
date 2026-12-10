import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Foco } from "./tipos";

type Props = {
  video: string;
  larguraFonte: number;
  alturaFonte: number;
  focos: Foco[];
  trimBefore: number;
  duracao: number;
  emendaAntes: boolean;
  emendaDepois: boolean;
  // Só na V03: contraste e cor leves (filtro barato; a nitidez vem da
  // ampliação Lanczos feita antes, no arquivo de entrada).
  realce?: boolean;
};

const FILTRO_REALCE = "contrast(1.05) saturate(1.08) brightness(1.02)";

const valorEm = (ms: number, focos: Foco[], chave: "x" | "y" | "zoom") => {
  if (focos.length === 0) return chave === "zoom" ? 1 : 0.5;
  if (focos.length === 1) return focos[0][chave];
  return interpolate(
    ms,
    focos.map((f) => f.ms),
    focos.map((f) => f[chave]),
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
};

const limitar = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

// Preenche o quadro vertical mantendo a proporção e centraliza o ponto de foco.
export const Enquadramento: React.FC<Props> = (p) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const ms = ((frame + p.trimBefore) / fps) * 1000;

  const escala =
    Math.max(width / p.larguraFonte, height / p.alturaFonte) *
    Math.max(1, valorEm(ms, p.focos, "zoom"));
  const w = p.larguraFonte * escala;
  const h = p.alturaFonte * escala;
  const left = limitar(width / 2 - valorEm(ms, p.focos, "x") * w, width - w, 0);
  const top = limitar(
    height / 2 - valorEm(ms, p.focos, "y") * h,
    height - h,
    0,
  );

  // Rampa de 2 quadros só nas emendas entre trechos; no resto, volume 1.
  const volume = (f: number) => {
    if (p.emendaAntes && f < 2) return f / 2;
    if (p.emendaDepois && f > p.duracao - 2)
      return Math.max(0, (p.duracao - f) / 2);
    return 1;
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left,
          top,
          width: w,
          height: h,
          filter: p.realce ? FILTRO_REALCE : undefined,
        }}
      >
        <Video
          src={staticFile(p.video)}
          trimBefore={p.trimBefore}
          volume={volume}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </AbsoluteFill>
  );
};
