import { VideoPrincipal, VideoPrincipalProps } from "./VideoPrincipal";

// V03 = o vídeo original, em tela cheia, só melhorado:
// ampliação Lanczos para 1080x1920 (feita antes, em public/), contraste e cor
// leves, placa de legenda mais enxuta e áudio normalizado (tratado depois da
// renderização). Sem moldura, sem motion.
export const VideoV03: React.FC<VideoPrincipalProps> = (p) => (
  <VideoPrincipal
    {...p}
    video="snapinsta-1080p-lanczos.mp4"
    larguraFonte={1080}
    alturaFonte={1920}
    realce
    larguraPlaca={840}
  />
);
