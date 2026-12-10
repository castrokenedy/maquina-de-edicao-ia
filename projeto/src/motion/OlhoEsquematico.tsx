import { useCurrentFrame } from "remotion";
import { entrada } from "./animacao";
import { tema } from "./theme";

type Props = {
  // Quadro em que o olho começa a se desenhar.
  inicioDesenhoFrame: number;
  // Quadro em que as células começam a liberar pontos (fala: "produz").
  inicioProducaoFrame: number;
  celulas?: number;
};

const CX = 200;
const CY = 110;
const RAIO_CELULAS = 34;

// Ilustração esquemática: olho desenhado, íris e células que "produzem" pontos.
// Não é imagem de exame nem de paciente.
export const OlhoEsquematico: React.FC<Props> = ({
  inicioDesenhoFrame,
  inicioProducaoFrame,
  celulas = 6,
}) => {
  const quadro = useCurrentFrame();
  const desenho = entrada(quadro, inicioDesenhoFrame, tema.animacao.desenhoFrames);
  const iris = entrada(quadro, inicioDesenhoFrame + 18, 12);

  return (
    <svg viewBox="0 0 400 260" style={{ width: "100%", height: "auto" }}>
      <path
        d="M 20 110 Q 200 -30 380 110 Q 200 250 20 110 Z"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - desenho}
        fill="none"
        stroke={tema.cores.turquesa}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <circle
        cx={CX}
        cy={CY}
        r={58}
        fill="none"
        stroke={tema.cores.turquesa}
        strokeWidth={5}
        opacity={iris}
      />
      {Array.from({ length: celulas }, (_, i) => {
        const angulo = (i / celulas) * Math.PI * 2;
        const cx = CX + Math.cos(angulo) * RAIO_CELULAS;
        const cy = CY + Math.sin(angulo) * RAIO_CELULAS;
        const aparece = entrada(quadro, inicioDesenhoFrame + 24 + i * 2, 8);
        const p = entrada(quadro, inicioProducaoFrame + i * 4, 30);
        const distancia = RAIO_CELULAS + 60 * p;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={10} fill={tema.cores.turquesa} opacity={aparece} />
            <circle
              cx={CX + Math.cos(angulo) * distancia}
              cy={CY + Math.sin(angulo) * distancia}
              r={7}
              fill={tema.cores.branco}
              opacity={p}
            />
          </g>
        );
      })}
    </svg>
  );
};
