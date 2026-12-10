import { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { loadFont as carregarUnbounded } from "@remotion/google-fonts/Unbounded";
import { loadFont as carregarInter } from "@remotion/google-fonts/Inter";

// Fontes livres (Google Fonts, licença SIL OFL, sem custo).
// Título: Unbounded 700 (display mais marcante que a Sora anterior).
// Apoio: Inter 600.
const unbounded = carregarUnbounded("normal", { weights: ["700"], subsets: ["latin"] });
const inter = carregarInter("normal", { weights: ["600"], subsets: ["latin"] });

export const fontes = {
  titulo: unbounded.fontFamily,
  texto: inter.fontFamily,
};

// Segura a renderização de um quadro até as fontes estarem carregadas.
export const useFontesProntas = (): void => {
  const [pendencia] = useState(() => delayRender("Carregando fontes"));
  useEffect(() => {
    Promise.all([unbounded.waitUntilDone(), inter.waitUntilDone()])
      .then(() => continueRender(pendencia))
      .catch((erro) => {
        continueRender(pendencia);
        throw erro;
      });
  }, [pendencia]);
};
