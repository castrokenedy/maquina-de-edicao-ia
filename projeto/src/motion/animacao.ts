import { Easing, interpolate } from "remotion";

const limite = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Curva de entrada: começa rápida e desacelera com precisão (expo-out suave).
const curvaEntrada = Easing.bezier(0.16, 1, 0.3, 1);

// Sobe de 0 a 1 entre `inicio` e `inicio + duracao` (quadros), com saída suave.
export const entrada = (
  quadro: number,
  inicio: number,
  duracao: number,
): number =>
  interpolate(quadro, [inicio, inicio + duracao], [0, 1], {
    ...limite,
    easing: curvaEntrada,
  });

// Desce de 1 a 0 entre `inicio` e `inicio + duracao` (quadros), com saída suave.
export const saida = (quadro: number, inicio: number, duracao: number): number =>
  interpolate(quadro, [inicio, inicio + duracao], [1, 0], {
    ...limite,
    easing: Easing.in(Easing.cubic),
  });
