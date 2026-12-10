import { loadFont } from "@remotion/google-fonts/Inter";
import { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { AREA_SEGURA, FAIXA_LEGENDA } from "./areaSegura";
import { montarPaginas } from "./paginas";
import type { Palavra, Trecho } from "./tipos";

const { fontFamily } = loadFont("normal", {
  weights: ["600"],
  subsets: ["latin", "latin-ext"],
});

type Props = {
  palavras: Palavra[];
  trechos: Trecho[];
  placaOpaca?: boolean;
  // 1 = placa cheia. Na V02 ela some quando o vídeo começa a encolher.
  opacidadePlaca?: number;
  // Largura fixa da placa, centralizada. Sem valor: toda a área segura.
  larguraPlaca?: number;
};

export const Legendas: React.FC<Props> = ({
  palavras,
  trechos,
  placaOpaca,
  opacidadePlaca = 1,
  larguraPlaca,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const paginas = useMemo(
    () => montarPaginas(palavras, trechos, fps),
    [palavras, trechos, fps],
  );
  const ms = (frame / fps) * 1000;
  const pagina = paginas.find((p) => ms >= p.inicioMs && ms < p.fimMs);
  if (!pagina && !placaOpaca) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: FAIXA_LEGENDA.top,
        height: FAIXA_LEGENDA.height,
        ...(larguraPlaca
          ? { left: "50%", width: larguraPlaca, marginLeft: -larguraPlaca / 2 }
          : { left: AREA_SEGURA.esquerda, right: AREA_SEGURA.direita }),
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: `rgba(11, 31, 51, ${opacidadePlaca})`,
        textShadow:
          opacidadePlaca < 1 ? "0 2px 10px rgba(0, 0, 0, 0.85)" : undefined,
        borderRadius: 24,
        color: "#F7FAFC",
        fontFamily,
        fontWeight: 600,
        fontSize: 58,
        lineHeight: 1.2,
      }}
    >
      {pagina?.linhas.map((linha, i) => (
        <div key={i} style={{ whiteSpace: "nowrap" }}>
          {linha.map((p, j) => (
            <span key={j} style={{ color: p.destaque ? "#17C3B2" : undefined }}>
              {j > 0 ? " " : ""}
              {p.texto}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};
