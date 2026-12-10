import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { calcularSegmentos } from "./cortes";
import { Enquadramento } from "./Enquadramento";
import type { Janela } from "./janela";
import { JanelaVideo, useProgressoJanela } from "./JanelaVideo";
import { Legendas } from "./Legendas";
import type { EdicaoProps } from "./tipos";

export type VideoPrincipalProps = EdicaoProps & {
  // Camada do agente Motion: acima do vídeo, abaixo das legendas.
  camadaMotion?: React.ReactNode;
  // Só na V02: reduz o vídeo para dentro da moldura.
  janela?: Janela;
  // Só na V03: realce leve de nitidez e cor no vídeo original.
  realce?: boolean;
  // Só na V03: placa da legenda mais estreita (largura em px, centralizada).
  larguraPlaca?: number;
};

export const VideoPrincipal: React.FC<VideoPrincipalProps> = (p) => {
  const { fps } = useVideoConfig();
  const progresso = useProgressoJanela(p.janela, p.trechos);

  if (!p.video) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#0f1115",
          color: "#fff",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Arial, sans-serif",
          fontSize: 56,
        }}
      >
        Aguardando vídeo e transcrição
      </AbsoluteFill>
    );
  }

  const video = (
    <>
      {calcularSegmentos(p.trechos, fps).map((s, i) => (
        <Sequence
          key={i}
          name={`Trecho ${i + 1}`}
          from={s.from}
          durationInFrames={s.duracao}
        >
          <Enquadramento
            video={p.video!}
            larguraFonte={p.larguraFonte}
            alturaFonte={p.alturaFonte}
            focos={p.focos}
            trimBefore={s.trimBefore}
            duracao={s.duracao}
            emendaAntes={i > 0}
            emendaDepois={i < p.trechos.length - 1}
            realce={p.realce}
          />
        </Sequence>
      ))}
    </>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: p.janela ? "#0B1F33" : "#000" }}>
      {p.janela ? (
        <JanelaVideo janela={p.janela} trechos={p.trechos}>
          {video}
        </JanelaVideo>
      ) : (
        video
      )}
      {p.camadaMotion}
      <Legendas
        palavras={p.palavras}
        trechos={p.trechos}
        placaOpaca={p.placaOpaca}
        opacidadePlaca={Math.max(0, 1 - progresso * 4)}
        larguraPlaca={p.larguraPlaca}
      />
    </AbsoluteFill>
  );
};
