// Todos os tempos são em milissegundos do ARQUIVO ORIGINAL.
export type Trecho = { inicioMs: number; fimMs: number };

export type Palavra = {
  texto: string;
  inicioMs: number;
  fimMs: number;
  destaque?: boolean;
  // Força o início de um novo bloco de legenda nesta palavra.
  quebra?: boolean;
};

// x/y: ponto do original (0 a 1) que deve ficar no centro do quadro.
export type Foco = { ms: number; x: number; y: number; zoom: number };

export type EdicaoProps = {
  // Cópia tratada dentro de public/. null = aguardando material.
  video: string | null;
  larguraFonte: number;
  alturaFonte: number;
  // Partes mantidas, em ordem (pausas longas ficam de fora).
  trechos: Trecho[];
  focos: Foco[];
  palavras: Palavra[];
  // Placa opaca permanente (cobre legenda já gravada no original).
  placaOpaca?: boolean;
};
