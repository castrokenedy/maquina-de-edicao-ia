import { CalculateMetadataFunction, Composition } from "remotion";
import { duracaoTotal } from "./base/cortes";
import { MISSAO_001_AMOSTRA } from "./base/missao001";
import { VideoPrincipal, VideoPrincipalProps } from "./base/VideoPrincipal";
import { MISSAO_001_COMPLETO } from "./base/missao001Completo";
import { VideoCompleto } from "./base/VideoCompleto";
import { VideoV02 } from "./base/VideoV02";
import { VideoV03 } from "./base/VideoV03";
import { MeuPrimeiroProjeto } from "./Composition";

const FPS = 30;

const duracao: CalculateMetadataFunction<VideoPrincipalProps> = ({
  props,
}) => ({
  durationInFrames: duracaoTotal(props.trechos, FPS) || 8 * FPS,
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Endereço de prévia pedido para a MISSÃO 001. */}
      <Composition
        id="MeuPrimeiroProjeto"
        component={VideoPrincipal}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={8 * FPS}
        defaultProps={MISSAO_001_AMOSTRA}
        calculateMetadata={duracao}
      />
      {/* Mesmo conteúdo, no nome usado pelas fichas da equipe. */}
      <Composition
        id="Missao001-Amostra"
        component={VideoPrincipal}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={8 * FPS}
        defaultProps={MISSAO_001_AMOSTRA}
        calculateMetadata={duracao}
      />
      {/* V02: mesma base, com o motion integrado. */}
      <Composition
        id="Missao001-V02"
        component={VideoV02}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={8 * FPS}
        defaultProps={MISSAO_001_AMOSTRA}
        calculateMetadata={duracao}
      />
      {/* V03: o vídeo original em tela cheia, só melhorado. */}
      <Composition
        id="Missao001-V03"
        component={VideoV03}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={8 * FPS}
        defaultProps={MISSAO_001_AMOSTRA}
        calculateMetadata={duracao}
      />
      {/* Vídeo completo (0–78,667 s), estilo V03. Só prévia; sem export. */}
      <Composition
        id="Missao001-Completo"
        component={VideoCompleto}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={2360}
        defaultProps={MISSAO_001_COMPLETO}
        calculateMetadata={duracao}
      />
      <Composition
        id="Demo-Inicial"
        component={MeuPrimeiroProjeto}
        durationInFrames={150}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
