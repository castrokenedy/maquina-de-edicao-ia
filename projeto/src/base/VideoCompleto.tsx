import { TarjaNome } from "./TarjaNome";
import { VideoPrincipal, VideoPrincipalProps } from "./VideoPrincipal";

// Vídeo completo no estilo V03: original em tela cheia (ampliação Lanczos),
// contraste/cor leves, placa de legenda cobrindo a legenda gravada em todo o
// vídeo e a tarja de nome T01 (0 a 4 s). Sem motion, sem CTA, sem cortes.
export const VideoCompleto: React.FC<VideoPrincipalProps> = (p) => (
  <VideoPrincipal
    {...p}
    video="snapinsta-1080p-lanczos.mp4"
    larguraFonte={1080}
    alturaFonte={1920}
    realce
    larguraPlaca={840}
    camadaMotion={
      <TarjaNome texto="Dr. Laurentino Biccas" inicioS={0} fimS={4} />
    }
  />
);
