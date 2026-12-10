import { loadFont } from "@remotion/google-fonts/Inter";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AREA_SEGURA, FAIXA_LEGENDA } from "./areaSegura";

const { fontFamily } = loadFont("normal", {
  weights: ["600"],
  subsets: ["latin", "latin-ext"],
});

type Props = {
  texto: string;
  // Janela em que a tarja fica no ar, em segundos da timeline.
  inicioS: number;
  fimS: number;
};

const ALTURA = 96;
const FOLGA_ACIMA_DA_LEGENDA = 36;
const FADE_S = 0.3;

// Tarja de nome (T01): acima da faixa da legenda, dentro da área segura.
export const TarjaNome: React.FC<Props> = ({ texto, inicioS, fimS }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const opacidade = interpolate(
    t,
    [inicioS, inicioS + FADE_S, fimS - FADE_S, fimS],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  if (opacidade <= 0) return null;
  const deslocamento = (1 - opacidade) * 16;

  return (
    <div
      style={{
        position: "absolute",
        left: AREA_SEGURA.esquerda,
        top: FAIXA_LEGENDA.top - FOLGA_ACIMA_DA_LEGENDA - ALTURA,
        height: ALTURA,
        display: "flex",
        alignItems: "center",
        opacity: opacidade,
        transform: `translateY(${deslocamento}px)`,
        backgroundColor: "rgba(11, 31, 51, 0.94)",
        borderLeft: "8px solid #17C3B2",
        borderRadius: 16,
        padding: "0 36px 0 28px",
        color: "#F7FAFC",
        fontFamily,
        fontWeight: 600,
        fontSize: 46,
        whiteSpace: "nowrap",
      }}
    >
      {texto}
    </div>
  );
};
