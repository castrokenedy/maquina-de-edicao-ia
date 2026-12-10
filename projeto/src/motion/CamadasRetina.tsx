import { interpolate, useCurrentFrame } from "remotion";
import { entrada } from "./animacao";
import { tema } from "./theme";

type Janela = { x: number; y: number; largura: number; altura: number; raio: number };

type Props = {
  inicioFrame: number;
  // Vídeo reduzido (janela da base). A partir de `janelaFrame` as linhas ficam só
  // fora dela, atrás da moldura do vídeo; antes, cobrem o quadro inteiro.
  janela?: Janela;
  janelaFrame?: number;
  transicaoFrames?: number;
  camadas?: number;
  opacidade?: number;
};

const QUADRO = { x: 0, y: 0, largura: 1080, altura: 1920 };

// Linhas curvas em camadas, como um corte de exame de retina (OCT).
// Desenhadas quadro a quadro; finas e discretas.
export const CamadasRetina: React.FC<Props> = ({
  inicioFrame,
  janela,
  janelaFrame = 0,
  transicaoFrames = 12,
  camadas = 5,
  opacidade = 0.18,
}) => {
  const quadro = useCurrentFrame();

  // Furo da máscara acompanha o vídeo: quadro inteiro (k=0) até a janela (k=1),
  // no mesmo ritmo da transição do vídeo. Antes de janelaFrame, sem máscara.
  const k = interpolate(quadro, [janelaFrame, janelaFrame + transicaoFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const furo =
    janela && quadro >= janelaFrame
      ? {
          x: QUADRO.x + (janela.x - QUADRO.x) * k,
          y: QUADRO.y + (janela.y - QUADRO.y) * k,
          largura: QUADRO.largura + (janela.largura - QUADRO.largura) * k,
          altura: QUADRO.altura + (janela.altura - QUADRO.altura) * k,
          raio: janela.raio * k,
        }
      : null;

  return (
    <svg
      viewBox="0 0 1080 1920"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: opacidade,
      }}
    >
      {furo && (
        <defs>
          <mask id="retina-fora-da-janela" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
            <rect x={0} y={0} width={1080} height={1920} fill="white" />
            <rect
              x={furo.x}
              y={furo.y}
              width={furo.largura}
              height={furo.altura}
              rx={furo.raio}
              fill="black"
            />
          </mask>
        </defs>
      )}
      <g mask={furo ? "url(#retina-fora-da-janela)" : undefined}>
        {Array.from({ length: camadas }, (_, i) => {
          const base = 980 + (i - (camadas - 1) / 2) * 70;
          const amplitude = 60 + i * 26;
          const t = entrada(quadro, inicioFrame + i * 5, 36);
          return (
            <path
              key={i}
              d={`M -40 ${base} C 300 ${base - amplitude}, 780 ${base + amplitude}, 1120 ${base}`}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - t}
              fill="none"
              stroke={tema.cores.turquesa}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </svg>
  );
};
