import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FAIXA_LEGENDA, AREA_SEGURA } from "./areaSegura";
import { msFonteParaComposicao } from "./cortes";
import type { Janela } from "./janela";
import type { Trecho } from "./tipos";

type Props = {
  janela: Janela;
  trechos: Trecho[];
  children: React.ReactNode;
};

// 0 = tela cheia, 1 = vídeo na moldura.
export const useProgressoJanela = (
  janela: Janela | undefined,
  trechos: Trecho[],
): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!janela) return 0;
  const inicio = Math.round(
    ((msFonteParaComposicao(janela.inicioMs, trechos, fps) ?? 0) * fps) / 1000,
  );
  return interpolate(
    frame,
    [inicio, inicio + janela.transicaoQuadros],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );
};

// Leva o vídeo da tela cheia para a moldura. Na moldura entra só a parte acima
// da legenda gravada; durante a redução, uma tarja presa ao vídeo a cobre.
export const JanelaVideo: React.FC<Props> = ({ janela, trechos, children }) => {
  const { width, height } = useVideoConfig();
  const k = useProgressoJanela(janela, trechos);
  const mix = (a: number, b: number) => a + (b - a) * k;

  const w = mix(width, janela.largura);
  const h = mix(height, janela.altura);
  const alturaUtil = mix(height, FAIXA_LEGENDA.top);
  const escala = Math.max(w / width, h / alturaUtil);

  return (
    <div
      style={{
        position: "absolute",
        left: mix(0, janela.x),
        top: mix(0, janela.y),
        width: w,
        height: h,
        overflow: "hidden",
        borderRadius: mix(0, janela.raio),
      }}
    >
      <div
        style={{
          position: "absolute",
          left: (w - width * escala) / 2,
          top: 0,
          width,
          height,
          transform: `scale(${escala})`,
          transformOrigin: "top left",
        }}
      >
        {children}
        <div
          style={{
            position: "absolute",
            left: AREA_SEGURA.esquerda,
            right: AREA_SEGURA.direita,
            top: alturaUtil,
            height: FAIXA_LEGENDA.height + (FAIXA_LEGENDA.top - alturaUtil),
            backgroundColor: "#0B1F33",
            borderRadius: 24,
          }}
        />
      </div>
      <AbsoluteFill
        style={{
          border: `${janela.filete}px solid #17C3B2`,
          borderRadius: mix(0, janela.raio),
          opacity: k,
        }}
      />
    </div>
  );
};
