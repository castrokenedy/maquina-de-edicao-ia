# MISSÃO 001: revisão V01 × V02 (amostra de 8 s, 33,60–41,60 s do original)

Data: 08/12/2026. Revisor. Arquivos revisados: `projeto/out/V01-simples-amostra-8s.mp4` (16h08) e
`projeto/out/V02-motion-amostra-8s.mp4` (16h46). Tempos abaixo são **da amostra** (0,00–8,00 s).

## Veredito

- **V01 pode ir para você assistir e aprovar como base**, depois de uma escuta atenta da legenda.
- **V02 pode ser vista como teste de direção, mas ainda não deve ser aprovada.** O rosto ficou livre; sobram defeitos de acabamento.
- Nenhuma categoria atinge a meta de 9/10 em todos os casos.
- **Nenhuma das duas pode ser publicada** antes de fechar as pendências do fim deste relatório.

## Notas (0 a 10, meta 9)

| Categoria | V01 | V02 | Por quê |
|---|---|---|---|
| Edição | 8 | 7 | V01: enquadramento e legenda bons; quebra "no olho e" e cor do arquivo. V02: soma degraus na transição e faixa vazia na moldura |
| Motion | não se aplica | 7 | V01 não tem motion por definição. V02: título e olho acompanham a fala; sobreposição na saída do título e rótulo sem desenho por 2 s |
| Áudio | 8 | 8 | Voz idêntica ao original, sem atraso (medido). Nota só por medição: não ouvi |
| Identidade visual | 7 | 8 | V01: só as cores da legenda. V02: paleta e fontes próprias; linhas de retina somem quando o vídeo reduz |
| Storytelling | 7 | 7 | O trecho começa no meio da ideia e não tem CTA. V02 ilustra a fala, mas passa 2 s com a tela quase vazia e o médico pequeno |

## Critérios de aceite (nesta ordem)

| # | Critério | V01 | V02 |
|---|---|---|---|
| 1 | Mensagem e dados: legenda e gráficos dizem só o que o médico diz; sem dose, via, resultado ou promessa | ✓ | ✓ |
| 1 | Termos médicos confirmados de ouvido e pelo médico | — | — |
| 1 | Desenho identificado como "Ilustração esquemática" | não se aplica | ✓ |
| 2 | Voz preservada: volume do trecho ±0,5 LU do original (-15,9 LUFS), pico ≤ -1 dBTP | ✓ (-15,96 / -1,01) | ✓ (-15,96 / -1,01) |
| 2 | Legenda no tempo da fala (±3 quadros), até 2 linhas, sem palavra solta no fim | — ("no olho e") | — ("no olho e") |
| 2 | Legenda antiga gravada totalmente escondida | ✓ | ✓ |
| 3 | Rosto sem nada por cima em todos os quadros | ✓ | ✓ |
| 3 | Legível no celular: título ≥ 84 px, apoio ≥ 44 px, margens respeitadas | ✓ | — |
| 4 | Transições sem sobreposição, degrau ou área com cara de erro | ✓ | — |
| 4 | Identidade própria, diferente da referência (sem creme/laranja, logo ou cartões dela) | ✓ | ✓ |
| 4 | 1080x1920, 30 fps, 240 quadros, H.264 + AAC | ✓ | ✓ |
| 4 | Cor no padrão (yuv420p, bt709) | — | — |

A sincronia foi conferida contra os tempos da transcrição automática, não de ouvido.

## Correções (não refazer o vídeo inteiro)

| Início–fim | Problema | Mudança verificável | Preservar | Dono |
|---|---|---|---|---|
| V02 1,77–2,00 s | Duas tarjas escuras (a da legenda e a que esconde a legenda antiga) desencontradas durante a redução: degraus | Na transição, uma só tarja visível; conferir quadros 51–63 | Legenda antiga escondida | Editor Base |
| V02 2,07–8,00 s | Faixa vazia de cerca de 118 px no pé da moldura | Enquadrar a janela só com a parte do vídeo acima de y=1270 (escala por `FAIXA_LEGENDA.top`): some a faixa e o rosto cresce | Tamanho e posição da moldura | Editor Base |
| V02 1,73–1,93 s | Título "TERAPIA GÊNICA" ainda visível por cima do vídeo que encolhe | Saída do título 8 quadros antes (terminar em q51) | Entrada, posição e sincronia do título | Motion |
| V02 2,60–4,77 s | "Ilustração esquemática" aparece cerca de 2 s antes de existir desenho | Rótulo entra junto com o olho (q143) | Texto do rótulo | Motion |
| V02 2,60–8,00 s | "BIOFÁBRICAS" (44 px) menor que a legenda: hierarquia invertida; rótulo com 32 px | Palavra ≥ 84 px; rótulo ≥ 44 px (em duas linhas se preciso) | Âmbar só nessa palavra | Motion |
| V02 1,70–8,00 s | Linhas de "camadas da retina" somem: fundo azul liso, marca própria fraca | Manter linhas discretas **atrás** da moldura | Rosto e textos limpos | Motion + Editor Base |
| V01/V02 5,33–6,33 s | Legenda "no olho e" termina em "e" solto | Mover a quebra (`Q`) de "produz" para antes de "e" em `missao001.ts` | Tempos das palavras | Editor Base |
| V01/V02 0–8 s | Arquivo sai em yuvj420p / bt470bg; original é yuv420p / bt709 | Renderizar com `--pixel-format=yuv420p --color-space=bt709` | Resolução, fps, áudio | Editor Base / Entrega |
| Briefing e timeline | Citam -14,25 LUFS para o trecho; medi -15,92 no trecho (arquivo inteiro: -14,49) | Corrigir o valor; não aplicar ganho por causa dele | Voz sem processamento | Briefing |

Para ouvir: a legenda antiga sugere "é que a gente" e "né", que não estão na nova. Conferir.

## Comparação com a referência

- A referência é 720x1280 e tem RMS (nível médio) de -17,3 dBFS. As amostras saem em 1080x1920, mas ampliadas de uma fonte 720x1280: o vídeo não ganha nitidez.
- A referência liga cartões e telas de motion à fala. A V02 faz o mesmo com identidade própria; falta o acabamento acima.

## Pendências antes de publicar

- **CTA:** não definido.
- **Datas:** data da gravação desconhecida; "mês que vem" e "até o final do ano" podem estar vencidos (vídeo completo).
- **Termos médicos:** "biofábricas" (nesta amostra); Axpaxli, vorolanibe, axitinibe, 4DMT, PRIMA, "eletrovoltaico" e demais (vídeo completo). Quem valida é o médico.
- **Origem e direitos:** arquivo baixado de rede social (nome snapinsta); falta confirmar a origem e obter a gravação limpa, sem legenda.
- **Autorizações:** imagem, menção a paciente (por volta de 0:57 do original) e regras de publicidade médica (nome, CRM, RQE).
- **Licença do Remotion:** enquadramento comercial não confirmado (`fichas/licenca-remotion.md`).
- **Escuta humana** da amostra e conferência no celular.

## Não conferido

Áudio de ouvido, reprodução em celular, fluidez em reprodução contínua (olhei quadros), vídeo completo.
Nenhum serviço pago extra; tempo e consumo não medidos.

---

# Revisão final da V02 r2 (`projeto/out/V02-motion-amostra-8s-r2.mp4`, render de 20h42)

Conferido: 1080x1920, 30 fps, 240 quadros, H.264 + AAC, **yuv420p / bt709** (corrigido). Áudio: -16,0 LUFS e -1,0 dBTP, igual ao V01 (mesma voz, sem ganho). Quadros vistos: 0, 40–63, 78, 100, 140–150, 168, 175, 185, 205, 239.

## Correções da rodada anterior

| Item | Resultado na r2 |
|---|---|
| Faixa vazia no pé da moldura | Resolvido (q150–239 sem faixa) |
| Título sobre o vídeo que encolhe | Resolvido (q51–56 sem sobreposição) |
| Rótulo "Ilustração esquemática" antes do desenho | Resolvido (entra com o arco, q~100) |
| "BIOFÁBRICAS" e rótulo pequenos | Resolvido (84 px e 44 px no código) |
| Linhas de retina sumindo | Resolvido (linhas discretas atrás da moldura) |
| Legenda terminando em "e" solto | Resolvido na V02 ("no olho" / "e produz o seu próprio remédio."). **V01 ainda tem o defeito** (render de 16h08) |
| Cor yuvj420p / bt470bg | Resolvido na V02. **V01 ainda em yuvj420p** |
| Degraus de tarja na redução | Quase resolvido: em q60 sobra uma faixa escura fina (cerca de 24 px) sob a moldura, só durante a transição |
| Rosto livre | Confirmado em todos os quadros vistos |

## Notas finais (0 a 10, meta 9)

| Categoria | V01 | V02 r2 | Por quê |
|---|---|---|---|
| Edição | 7 | 8 | V01 mantém "e" solto e cor fora do padrão. V02: corte e enquadramento limpos; resta a faixa fina na transição |
| Motion | não se aplica | 8 | Título, palavra, olho e rótulo no tempo da fala. Não vi em reprodução contínua |
| Áudio | 8 | 8 | Voz idêntica ao original, pico -1 dBTP. Só medido, não ouvido |
| Identidade visual | 7 | 8 | V02 com paleta e fontes próprias, sem nada da referência. V01 só tem cor da legenda |
| Storytelling | 7 | 7 | Trecho começa no meio da ideia, sem CTA; terço inferior da V02 fica vazio |

Nenhuma categoria chega a 9. Sem falha crítica na V02 r2. Na V01, a cor fora do padrão e o "e" solto continuam abertos.

## Pendências

- **Editor Base:** re-renderizar a V01 com yuv420p/bt709 e a quebra de legenda nova; tirar a faixa de ~24 px da transição (q58–63) da V02.
- **Motion (opcional para chegar a 9):** usar o terço inferior vazio (ex.: mais respiro ou o médico maior).
- **Briefing:** o valor -14,25 LUFS não vale para o trecho (medido -16,0).
- **Bloqueios de publicação, sem mudança:** CTA, datas, termos médicos validados pelo médico, origem e direitos do vídeo, autorizações, licença do Remotion, escuta humana e teste no celular.

## Não conferido

Som de ouvido, celular, fluidez em reprodução contínua (olhei quadros parados), vídeo completo.

---

# Ajuste de critérios (decisão do Kennedy: vídeo informativo, sem CTA)

- **CTA: não aplicável (vídeo informativo).** Deixa de ser pendência de publicação e deixa de descontar nota de storytelling. Não inventar chamada nem oferta.
- **Storytelling passa a avaliar:** clareza da explicação, ordem das ideias, fala e gráfico dizendo a mesma coisa, ritmo, e início do trecho sem cortar a ideia. O terço inferior vazio da V02 continua contando (respiro e uso do espaço).
- **Pendências de publicação que continuam:** datas, termos médicos validados pelo médico, origem e direitos, autorizações, licença do Remotion, escuta humana e teste no celular.
- **Reavaliação de V01 e V02 r4:** com a mesma régua de 0 a 10 (meta 9), aguardando a nova fonte e os motions do Motion. Notas atuais, sem o desconto de CTA, ainda não foram recalculadas: não vou estimá-las antes de ver a entrega.
