import { useCurrentFrame } from "remotion";
import { entrada } from "./animacao";
import { fontes } from "./fontes";
import { tema } from "./theme";

type Props = {
  texto: string;
  inicioFrame: number;
  // "ambar" só para um destaque por tela.
  cor?: "turquesa" | "ambar";
  tamanho?: number;
};

// Palavra-chave com um filete que cresce embaixo dela.
export const PalavraDestaque: React.FC<Props> = ({
  texto,
  inicioFrame,
  cor = "turquesa",
  tamanho = 36,
}) => {
  const quadro = useCurrentFrame();
  const k = entrada(quadro, inicioFrame, tema.animacao.entradaFrames);
  const filete = entrada(quadro, inicioFrame + 4, 14);
  const corFilete = cor === "ambar" ? tema.cores.ambar : tema.cores.turquesa;
  const corTexto = cor === "ambar" ? tema.cores.ambar : tema.cores.branco;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        fontFamily: fontes.titulo,
        fontWeight: 700,
        fontSize: tamanho,
        color: corTexto,
        opacity: k,
        transform: `translateY(${(1 - k) * 22}px) scale(${0.94 + 0.06 * k})`,
        transformOrigin: "left center",
        paddingBottom: 10,
      }}
    >
      {texto}
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          borderRadius: 3,
          background: corFilete,
          transformOrigin: "left center",
          transform: `scaleX(${filete})`,
        }}
      />
    </div>
  );
};
