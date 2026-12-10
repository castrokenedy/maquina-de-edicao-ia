# MISSÃO 001: briefing audiovisual

**Status:** briefing pronto. Edição NÃO iniciada. Nenhuma API paga usada.
Mapa temporal: `timeline.json` (mesma pasta).

## Bloqueios e perguntas (responder antes da versão final)
1. **Legendas já gravadas no original** (faixa y 1270–1440 em 1080×1920). Existe a gravação limpa, sem legenda? (recomendado). Sem ela: placa opaca nessa faixa em tela cheia e recorte acima de y≈850 do original na moldura.
2. **CTA:** não há na fala. Qual é, ou sai sem CTA?
3. **Atualidade:** a fala diz "mês que vem" e "até o final do ano". Quando foi gravado? Em dezembro/2026 essas frases podem estar vencidas.
4. **Revisão médica:** grafia de Axpaxli, vorolanibe, axitinibe, 4DMT, Prima; o termo ouvido como "Excelto"; "eletrovoltaico" (confirmar se o correto na tela é "fotovoltaico"; a voz não muda); o trecho "[ter?] um retorno" (70,9 s).
5. **Autorizações:** uso de imagem da equipe no centro cirúrgico, menção a paciente (56,8 s) e regras de publicidade médica.
6. **Origem do vídeo:** o nome `snapinsta` sugere download de rede social. Quem é o dono, há autorização de uso e existe o arquivo original?

## 1. Material
| Item | Valor |
|---|---|
| Original | `videos/snapinsta-1796752336234.mp4` (11,3 MB) |
| Vídeo | H.264 High, 720×1280 (9:16), 30 fps, 2360 quadros, 78,67 s, ~1,08 Mb/s, bt709 |
| Áudio | AAC, 44,1 kHz, estéreo, ~68 kb/s, 78,78 s; português |
| Quem aparece | Dr. Laurentino Biccas Neto, oftalmologista (nome lido no gorro) |
| Já editado | B-roll cirúrgico 4,8–16,7 s, fusões e legendas |
| Referência | `videos/snapinsta-1796752555219.mp4` (97,5 s, 720×1280, 30 fps) |
| Assets | Nenhum logo, foto ou fonte fornecido |

## 2. Objetivo e público (suposição, confirmar)
- **Objetivo:** explicar o que vem pela frente no tratamento da retina e posicionar o médico como quem já participa dos estudos.
- **Público:** pacientes e familiares com doenças da retina; secundário, médicos.
- **Mensagem:** o tratamento da retina deve mudar muito nos próximos anos.
- Não prometer cura, resultado nem disponibilidade de tratamento.

## 3. Formato
1080×1920, 30 fps, H.264 + AAC, 78,7 s. A origem é 720×1280 (ampliação de 1,5×, sem ganho real de nitidez). Destino suposto: Reels.

## 4. Estilo e identidade visual original: "Camadas da Retina"
| Uso | Cor / regra |
|---|---|
| Fundo de motion | Azul-noite `#0B1F33` |
| Destaque principal | Turquesa `#17C3B2` |
| Destaque pontual | Âmbar `#F2C14E` (um por tela) |
| Texto | Branco `#F7FAFC` |
| Títulos / legendas | Sora 700 / Inter 600 (fontes livres) |
| Motivo gráfico | Linhas curvas em camadas, como um exame de retina (OCT), desenhadas no projeto |
| Moldura | Cantos 32 px, filete turquesa 3 px, canto inferior direito, ~42% × 34% |

- Legenda: até 2 linhas, ~28 caracteres por linha, 54–60 px, placa azul-noite, base acima de y=1440.
- Títulos: até 5 palavras. Não repetir a legenda inteira.
- Um elemento principal por vez; nada sobre o rosto (em tela cheia, rosto ≈ y 250–850).
- Margens: 90 px laterais; evitar os 320 px de baixo e os 200 px de cima para texto essencial.
- Entradas de 8–12 quadros, deslocamento curto; animação pela timeline do Remotion.

**Da referência aproveitar:** alternância entre pessoa e tela explicativa, um gráfico por ideia, números e termos em destaque, cartões sincronizados à fala.
**Não copiar:** marrom/laranja/creme, logo e anéis do instituto, tela branca com título gigante, textos, datas e ofertas.

## 5. Estrutura e sequência visual
| Parte | Tempo | Conteúdo |
|---|---|---|
| Gancho | 00:00–00:11 | Pergunta; "congresso mais transformador em 15 anos"; "muda tudo na retina" |
| Desenvolvimento 1 | 00:11–00:31 | Do anti-VEGF às terapias intracelulares; ensaios no ES |
| Desenvolvimento 2 | 00:31–00:56 | Terapia gênica, "biofábricas", centro em SP |
| Desenvolvimento 3 | 00:56–01:12 | Terapia celular e chip retiniano |
| Conclusão | 01:12–01:19 | "Em breve vai ser tudo diferente" |

Opção de gancho mais forte: abrir com "Nos próximos dois anos, muda tudo na retina" (8,48–11,00). Altera a ordem original; só com aprovação.

### Storyboard
| Tempo | Enquadramento | Visual | Nota |
|---|---|---|---|
| 00:00,00–00:04,00 | Tela cheia | Título: NOVIDADES DA RETINA / tarja com nome | punch-in leve |
| 00:04,00–00:11,00 | B-roll já existente | Selo ARVO; destaque MUDA TUDO NA RETINA (8,48s) | sem novas imagens |
| 00:11,00–00:16,70 | B-roll já existente | Chip 'anti-VEGF: o que já usamos' | entrada curta |
| 00:16,70–00:30,80 | Moldura | Linha do tempo anti-VEGF -> intracelulares; 3 cartões: Axpaxli (22,92) / vorolanibe (25,32) / axitinibe (26,34); pino Espírito Santo (29,66) | motion explicativo |
| 00:30,80–00:41,60 | Tela cheia -> moldura | TERAPIA GÊNICA; olho esquemático vira 'biofábrica' | amostra de 8 s: 33,6-41,6 |
| 00:41,60–00:56,20 | Moldura -> tela cheia | São Paulo (42,98); cartão 4DMT (48,98); doenças hereditárias (54,50) | cartões |
| 00:56,20–01:04,30 | Tela cheia | TERAPIA CELULAR; rota Brasil -> Califórnia | sem nome 'Excelto' até confirmar |
| 01:04,30–01:11,90 | Moldura | Esquema do chip sob a retina; VISÃO CENTRAL (70,28) | ilustração esquemática |
| 01:11,90–01:18,78 | Tela cheia | EM BREVE VAI SER TUDO DIFERENTE (75,14); CTA só se fornecido | respiro no sorriso final |

### Cortes
- Padrão: não cortar a fala. Se quiser enxugar, encurtar pausas para ~0,2 s: 00:03,64–00:04,04; 00:07,84–00:08,48; 00:11,00–00:11,44; 00:16,80–00:17,48; 00:30,44–00:31,14; 00:41,38–00:41,96; 00:55,82–00:56,76; 01:17,52–01:18,78.
- Fim da fala em 01:17,52; sobra ~1,2 s com o sorriso.
- Cortes mudam o sincronismo das legendas queimadas: testar antes.

### B-roll e animações
- **Já existe:** centro cirúrgico (4,8–16,7 s). Não há outro material.
- **Criar no projeto (grátis, vetorial):** olho/retina em corte, linha do tempo de terapias, cartões das moléculas, mapa ES/SP/Califórnia, chip sob a retina.
- Marcar esquemas médicos como "Ilustração esquemática". Sem imagens de exames ou pacientes inventadas.

## 6. Preservar
Voz original, ordem e sentido da fala, ressalvas ("muito em breve", "ensaios clínicos"), rosto livre, B-roll existente, arquivo original intacto.

## 7. Entrega esperada
1. **Preparar:** copiar o original para `originais/` e para `projeto/public/` (o original em `videos/` fica intacto). Em 08/12/2026, `originais/` estava vazia.
2. **Base V01-simples, 00:33,60–00:41,60** (quadros 1008–1247): só enquadramento em tela cheia, voz e legenda nova (com a placa sobre a antiga). Sem motion, imagens ou música. Aguardar aprovação.
3. **Motion, só com a base aprovada:** 00:31,14–00:41,60 (10,46 s, dentro dos 10–15 s do guia), contendo o trecho de 8 s. Tela cheia, transição, moldura, explicação, ícones e legendas. Uma inserção principal por vez. Aguardar aprovação.
4. **Vídeo inteiro:** só após aprovação humana da amostra; mostrar a prévia completa.
5. **Exportação:** só após aprovar o vídeo completo. MP4 H.264 + AAC, 1080×1920, 30 fps, em `entregas/`, sem sobrescrever o original; abrir o arquivo e conferir no celular.

Fala da amostra: "a terapia gênica transformadora e biofábricas, que a gente consegue transformar no olho e produz o seu próprio remédio."
Roteiro do motion (tempos do original): 33,6–35,3 tela cheia + TERAPIA GÊNICA; 35,3–36,2 vai para moldura; 36,2 BIOFÁBRICA; 38,36–39,36 olho se desenha; 39,94–41,6 células produzem pontos.

## 8. Regras do guia
Guia lido por inteiro (122 páginas, texto extraído; imagens das páginas não conferidas).

### Aplicadas neste projeto
| Cap. | Regra | Onde |
|---|---|---|
| 1, 3 | Aprovar trecho curto antes; teto de gasto e regra de parada | Seção 7; extras R$ 0 |
| 2 | Pastas originais/assets/projeto/entregas; preservar o original; skill oficial do Remotion | Seção 7 |
| 3, 16, Ap. B | Registrar tempo ativo, espera, extras e peças aprovadas, só com dados observados (`fichas/controle-custos.csv`) | Cada etapa |
| 5, Ap. B/C | Briefing com os sete campos, critérios observáveis, lacunas sem inventar | Seções 1–7 |
| 5, Ap. B | Referência só como critério; não copiar marca, oferta ou assets | Seção 4 |
| 6 | Amostra de 8 s; legenda até 2 linhas; rosto centralizado; voz e sentido; ajustar volume sem distorcer; sem corte automático; base sem música nem motion; V01-simples; conferir no celular | Seção 7 |
| 8, 14 | Base e cortes aprovados antes do visual; sincronizar pela fala real; uma inserção por vez; só assets do projeto; ilustração identificada | Seções 5 e 7 |
| 9 | Moldura ~42% × 34% no canto inferior direito; ícones vetoriais com movimento; destaque de um item por vez; amostra de 10–15 s | Seções 4 e 7 |
| 12 (regra geral) | Animação por quadros da composição; sem CSS animations ou `useFrame` | Seção 9 |
| 15, Ap. B | Correção por intervalo (problema, mudança, o que preservar); erro repetido pede diagnóstico (`fichas/ficha-revisao.csv`) | Revisões |
| 16 | Exportar só o aprovado; H.264 + AAC; abrir o MP4 e conferir | Seção 7 |
| Ap. C (legendas) | Não completar palavra incerta; conferir com áudio e em tamanho de celular | Bloqueios; amostra |

### Não se aplicam agora
| Cap. | Regra | Motivo |
|---|---|---|
| 4 | Acompanhar tokens e planos | Não muda o vídeo; não há medição de consumo |
| 7 | Comparar ferramentas | Remotion já definido |
| 8 (kit cripto) | Imagens e oferta do exercício | São de outro projeto |
| 10 | Variações A/B/C | Só depois da base aprovada e se pedidas |
| 11 | Maquete 3D | Não pedido |
| 12 | Recorte de fundo e texto atrás da pessoa | Não pedido; a moldura mantém o fundo original |
| 13 | Aula horizontal 16:9 | O vídeo é vertical |
| 14 | Escolher tomadas e remover erros; ajuste de brilho | Não há gravação bruta nem roteiro; brilho só se a revisão apontar |
| 15, 16 | Roteiros de imóvel e restaurante; lote de vídeos | Exercícios de outros assuntos; há um vídeo só |
| Ap. D | Material de alunos do treinamento | Opcional |

## 9. Notas técnicas do Remotion (para Editor Base e Motion)
- Projeto em 4.0.549. Instalados: `remotion`, `@remotion/media`, `@remotion/captions`. Para o motion faltam, se usados, `@remotion/transitions` e `@remotion/google-fonts` (`npx remotion add`, gratuito, baixa da internet).
- Vídeo com `<Video>` de `@remotion/media` e `staticFile()`: `trimBefore={1008}`, `durationInFrames={240}` na base.
- Movimento só com `useCurrentFrame()` + `interpolate()`; sem CSS animation/transition, classes de animação do Tailwind ou `useFrame`.
- Legendas em JSON no tipo `Caption`, com tempos do arquivo original (sem somar deslocamento) e espaço antes de cada palavra. As da amostra estão em `timeline.json` (`legendas_amostra`).
- Vídeo, legenda e sobreposições sincronizadas no mesmo componente, para o corte mover tudo junto.
- Volume 1, sem ganho: o trecho mede -15,92 LUFS, pico -1,02 dBTP (ganho extra pode distorcer).
- Margens mínimas da skill: 80 px nas laterais, 100 px em cima e embaixo; título ≥ 84 px, apoio ≥ 44 px. As do briefing são mais folgadas.
- A skill só autoriza renderizar com pedido explícito. Em teste usa-se `--is-production=false`.
- Licença do Remotion: confirmar se o uso se enquadra na licença gratuita antes de publicar (não verificado).

Skills do Remotion lidas: roteador, markup, edição de vídeo, vídeo e áudio, sequência, tempo, transições, recorte, fontes, silêncio, destaques de texto, legendas, layout, renderização e licença. Não lidas (fora do escopo): mapas, 3D, SaaS, recorte de fundo, efeitos e outras.

## Palavras importantes
| Início | Palavra |
|---|---|
| 00:00,56 | Biccas |
| 00:05,06 | ARVO |
| 00:06,18 | transformador |
| 00:09,40 | muda tudo |
| 00:10,02 | retina |
| 00:13,68 | anti-VEGF |
| 00:19,08 | terapias intracelulares |
| 00:21,24 | tirosina quinase |
| 00:22,92 | Axpaxli |
| 00:25,32 | vorolanibe |
| 00:26,34 | axitinibe |
| 00:28,36 | ensaios clínicos |
| 00:29,66 | Espírito Santo |
| 00:32,30 | terapia gênica |
| 00:36,20 | biofábricas |
| 00:40,64 | próprio remédio |
| 00:42,98 | São Paulo |
| 00:48,98 | 4DMT |
| 00:54,50 | doenças hereditárias |
| 00:58,86 | terapia celular |
| 01:05,44 | chip retiniano Prima |
| 01:10,28 | visão central |
| 01:16,94 | tudo diferente |

## Transcrição completa
Transcrição local (faster-whisper large-v3-turbo), com termos revisados pelo contexto. Falta conferência de ouvido. `[?]` = incerto.

| Tempo | Fala |
|---|---|
| 00:00,00–00:03,64 | Doutor Biccas, conta pra gente as novidades que você viu no congresso. |
| 00:04,04–00:07,84 | O congresso da ARVO foi o congresso mais transformador nos últimos 15 anos. |
| 00:08,48–00:11,00 | Nos próximos dois anos, muda tudo na retina, tudo. |
| 00:11,44–00:16,80 | Então, a gente passa de terapias com anti-VEGF, que estão já há bastante tempo |
| 00:17,48–00:20,38 | no nosso armamentário, passamos para terapias intracelulares, |
| 00:20,58–00:27,02 | como inibidores da tirosina quinase, o Axpaxli, por exemplo, o vorolanibe, o axitinibe. |
| 00:27,02–00:30,44 | Enfim, estamos já fazendo esses ensaios clínicos aqui no Espírito Santo. |
| 00:31,14–00:35,30 | Passamos a ter também a terapia gênica, a terapia gênica transformadora |
| 00:35,30–00:41,38 | e biofábricas, que a gente consegue transformar no olho e produz o seu próprio remédio. |
| 00:41,96–00:45,26 | Iniciamos mês que vem em São Paulo, o nosso centro de estudos lá, |
| 00:45,66–00:49,84 | a primeira terapia gênica para doenças vasculares da retina, a 4DMT. |
| 00:50,42–00:55,82 | Também teremos terapias gênicas, muito em breve, para doenças hereditárias da retina. |
| 00:56,76–00:59,76 | Levamos nosso primeiro paciente para os Estados Unidos para terapia celular com |
| 00:59,76–01:04,56 | [Excelto?] na Califórnia. É outro ponto que está vindo muito forte, e até o final do ano teremos |
| 01:04,56–01:10,28 | aqui no Brasil o chip retiniano Prima, que é o chip eletrovoltaico, para fazer com que a pessoa sem a |
| 01:10,28–01:17,52 | visão central [ter?] um retorno. Então, realmente, a ARVO transformadora: em breve vai ser tudo diferente. |
