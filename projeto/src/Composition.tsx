import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Animação 100% pela timeline do Remotion (useCurrentFrame).
export const MeuPrimeiroProjeto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Entrada: 0–0,8 s sobe e aparece. Saída: últimos 0,5 s some.
  const entrada = interpolate(frame, [0, 0.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const saida = interpolate(
    frame,
    [durationInFrames - 0.5 * fps, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const escalaLenta = interpolate(frame, [0, durationInFrames], [1, 1.06]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f1115",
        justifyContent: "center",
        alignItems: "center",
        padding: "100px 80px",
      }}
    >
      <div
        style={{
          opacity: entrada * saida,
          transform: `translateY(${(1 - entrada) * 80}px) scale(${escalaLenta})`,
        }}
      >
        <Interactive.Div
          name="Título"
          style={{
            color: "#ffffff",
            fontFamily: "Inter, Helvetica, Arial, sans-serif",
            fontSize: 120,
            fontWeight: 800,
            lineHeight: 1.1,
            textAlign: "center",
          }}
        >
          Meu primeiro projeto
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
