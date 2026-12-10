import { AbsoluteFill, Composition, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Video } from "@remotion/media";
import { CamadaMotion } from "../CamadaMotion";
import { JANELA } from "../../base/janela";

// Prévia de teste: vídeo real da amostra (33,60 s) + camada de motion.
// Mesmo quadro da base: trimBefore = 1008 (33,60 s x 30 fps). Não usa Root.tsx.
// Simula o vídeo reduzido da V02 (janela da base) a partir de 35,30 s (quadro 51),
// encolhendo em 12 quadros. Só para teste; a janela real é da base.
const Teste: React.FC = () => {
  const quadro = useCurrentFrame();
  const inicio = Math.round((JANELA.inicioMs * 30) / 1000) - 33.6 * 30;
  const k = interpolate(quadro, [inicio, inicio + JANELA.transicaoQuadros], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x = JANELA.x * k;
  const y = JANELA.y * k;
  const largura = 1080 + (JANELA.largura - 1080) * k;
  const altura = 1920 + (JANELA.altura - 1920) * k;
  const raio = JANELA.raio * k;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: largura,
          height: altura,
          borderRadius: raio,
          overflow: "hidden",
        }}
      >
        <Video
          src={staticFile("snapinsta-1796752336234.mp4")}
          trimBefore={1008}
          style={{ width: 1080, height: 1920, objectFit: "cover", transformOrigin: "top left", transform: `scale(${largura / 1080})` }}
        />
      </div>
      <CamadaMotion />
    </AbsoluteFill>
  );
};

export const RaizTeste: React.FC = () => (
  <Composition
    id="CamadaMotionTeste"
    component={Teste}
    durationInFrames={240}
    fps={30}
    width={1080}
    height={1920}
  />
);
