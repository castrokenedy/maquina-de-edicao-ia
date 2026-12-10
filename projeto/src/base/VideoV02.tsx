import { CamadaMotion } from "../motion/CamadaMotion";
import { JANELA } from "./janela";
import { VideoPrincipal, VideoPrincipalProps } from "./VideoPrincipal";

// Revisão só da V02: o "e" (39,36 s) abre a página seguinte, em vez de sobrar
// no fim de "no olho". A V01 fica como foi entregue.
const QUEBRAS_V02 = new Map([
  [39360, true],
  [39940, false],
]);

// V02 = base V01 + vídeo na moldura + camada do agente Motion.
export const VideoV02: React.FC<VideoPrincipalProps> = (p) => (
  <VideoPrincipal
    {...p}
    palavras={p.palavras.map((w) => ({
      ...w,
      quebra: QUEBRAS_V02.get(w.inicioMs) ?? w.quebra,
    }))}
    janela={JANELA}
    camadaMotion={<CamadaMotion />}
  />
);
