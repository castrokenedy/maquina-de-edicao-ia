import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { msFonteParaComposicao } from "../base/cortes";
import { JANELA } from "../base/janela";
import { MISSAO_001_AMOSTRA } from "../base/missao001";
import { entrada } from "./animacao";
import { CamadasRetina } from "./CamadasRetina";
import { fontes, useFontesProntas } from "./fontes";
import { OlhoEsquematico } from "./OlhoEsquematico";
import { PalavraDestaque } from "./PalavraDestaque";
import { TituloCinetico } from "./TituloCinetico";
import { tema } from "./theme";

// Tempo do original (ms) -> quadro desta composição (quadro 0 = 33,60 s).
// Usa a mesma conversão da base, para acompanhar cortes futuros.
const quadroDe = (msOriginal: number, fps: number): number => {
  const ms = msFonteParaComposicao(msOriginal, MISSAO_001_AMOSTRA.trechos, fps);
  if (ms === null) {
    throw new Error(`Motion: ${msOriginal} ms do original cai num corte.`);
  }
  return Math.round((ms * fps) / 1000);
};

// Legenda de apoio sob o olho. Entra junto com o desenho do olho (38,36 s).
const Legenda: React.FC<{ inicioFrame: number }> = ({ inicioFrame }) => {
  const quadro = useCurrentFrame();
  const k = entrada(quadro, inicioFrame, tema.animacao.entradaFrames);
  return (
    <span
      style={{
        fontFamily: fontes.texto,
        fontWeight: 600,
        fontSize: 44,
        lineHeight: 1.15,
        maxWidth: 416,
        color: tema.cores.branco,
        opacity: 0.92 * k,
        textAlign: "center",
      }}
    >
      Ilustração esquemática
    </span>
  );
};

// Inserções da amostra 33,60–41,60 s. Âncoras: palavras de missao001.ts.
// Camada: acima do vídeo, abaixo das legendas. Sem borda: a borda do vídeo é da base.
// Layout: vídeo reduzido da V02 (src/base/janela.ts). Áreas livres:
//   topo (x 90–990, y 200–567) e esquerda (x 90–506, y 597–1250).
export const CamadaMotion: React.FC = () => {
  useFontesProntas();
  const { fps } = useVideoConfig();
  const q = (ms: number) => quadroDe(ms, fps);
  const { topo, esquerda } = tema.layout;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Fundo discreto. Ao reduzir o vídeo (35,30 s) as linhas ficam só fora da janela. */}
      <CamadasRetina inicioFrame={0} janela={JANELA} janelaFrame={q(35300)} />

      {/* "terapia gênica" (33,84 s): título na faixa livre abaixo do rosto.
          Termina a saída em 35,30 s (fade de saidaFrames antes disso). */}
      <TituloCinetico
        palavras={["TERAPIA", "GÊNICA"]}
        inicioFrame={q(33840)}
        saidaFrame={q(35300) - tema.animacao.saidaFrames}
        topo={tema.layout.tituloTopo}
      />

      {/* "biofábricas" (36,20 s): no topo livre, com o vídeo já reduzido. */}
      <div
        style={{
          position: "absolute",
          left: topo.x,
          top: topo.y,
          width: topo.largura,
          height: topo.altura,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: 16,
        }}
      >
        <PalavraDestaque texto="BIOFÁBRICAS" inicioFrame={q(36200)} cor="ambar" tamanho={84} />
      </div>

      {/* Coluna esquerda: olho ampliado e legenda. "transformar" (38,36 s): o olho se desenha.
          "produz" (39,94 s): as células produzem. */}
      <div
        style={{
          position: "absolute",
          left: esquerda.x,
          top: esquerda.y,
          width: esquerda.largura,
          height: esquerda.altura,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ width: 380 }}>
          <OlhoEsquematico
            inicioDesenhoFrame={q(38360)}
            inicioProducaoFrame={q(39940)}
          />
        </div>
        <Legenda inicioFrame={q(38360)} />
      </div>
    </AbsoluteFill>
  );
};
