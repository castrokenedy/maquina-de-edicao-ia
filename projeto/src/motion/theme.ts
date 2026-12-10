// Identidade "Camadas da Retina" (briefing da MISSÃO 001, seção 4).
// Original: não copia a referência. Trocar se o cliente enviar material oficial.

export const tema = {
  nome: "Camadas da Retina",
  cores: {
    azulNoite: "#0B1F33",
    turquesa: "#17C3B2",
    // Destaque pontual: no máximo um elemento âmbar por tela.
    ambar: "#F2C14E",
    branco: "#F7FAFC",
  },
  // Layout (px no quadro 1080x1920), com o vídeo reduzido da V02 (src/base/janela.ts).
  // O vídeo e sua borda são do Editor Base: nada de borda desenhada em volta dele.
  // Áreas livres informadas pelo Editor Base:
  //   topo:     x 90–990, y 200–567
  //   esquerda: x 90–506, y 597–1250
  // Título (fase de vídeo inteiro): faixa abaixo do queixo, sem cobrir rosto.
  layout: {
    topo: { x: 90, y: 200, largura: 900, altura: 367 },
    esquerda: { x: 90, y: 597, largura: 416, altura: 653 },
    tituloTopo: 930,
  },
  animacao: {
    entradaFrames: 10,
    saidaFrames: 8,
    passoPalavra: 4,
    desenhoFrames: 30,
  },
} as const;

export type Tema = typeof tema;
