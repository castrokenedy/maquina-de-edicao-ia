import { useCurrentFrame } from "remotion";
import { entrada, saida } from "./animacao";
import { fontes } from "./fontes";
import { tema } from "./theme";

type Props = {
  // Palavras que entram uma a uma, sincronizadas com a fala.
  palavras: string[];
  // Quadro em que a primeira palavra começa a entrar.
  inicioFrame: number;
  // Quadro em que o título começa a sair (opcional).
  saidaFrame?: number;
  // Posição vertical em px (quadro 1080x1920).
  topo: number;
  tamanho?: number;
  cor?: string;
};

export const TituloCinetico: React.FC<Props> = ({
  palavras,
  inicioFrame,
  saidaFrame,
  topo,
  tamanho = 128,
  cor = tema.cores.branco,
}) => {
  const quadro = useCurrentFrame();
  const opacidade =
    saidaFrame === undefined
      ? 1
      : saida(quadro, saidaFrame, tema.animacao.saidaFrames);

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: topo,
        textAlign: "center",
        fontFamily: fontes.titulo,
        fontWeight: 700,
        fontSize: tamanho,
        lineHeight: 1.02,
        color: cor,
        opacity: opacidade,
      }}
    >
      {palavras.map((palavra, i) => {
        const k = entrada(
          quadro,
          inicioFrame + i * tema.animacao.passoPalavra,
          tema.animacao.entradaFrames,
        );
        return (
          <span
            key={`${palavra}-${i}`}
            style={{
              display: "inline-block",
              marginRight: "0.2em",
              opacity: k,
              // Subida com leve escala: a palavra "assenta" em vez de só aparecer.
              transform: `translateY(${(1 - k) * 36}px) scale(${0.92 + 0.08 * k})`,
            }}
          >
            {palavra}
          </span>
        );
      })}
    </div>
  );
};
