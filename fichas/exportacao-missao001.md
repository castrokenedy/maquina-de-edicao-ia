# MISSÃO 001: verificação e exportação

Registro de 2026-12-08. Estado: **não exportado** (sem vídeo original e sem aprovação).

## Atualização (16h30): V01 e V02 prontas para prévia

Esta seção substitui o que estiver abaixo sobre composições, falta de vídeo e comando de exportação.

| Versão | Prévia (no computador do OpenBot) | Conferido |
|---|---|---|
| V01 | http://localhost:3000/MeuPrimeiroProjeto | abre, 1080x1920, 30 fps, 8 s |
| V02 | http://localhost:3000/Missao001-V02 | abre, 1080x1920, 30 fps, 8 s |

Em `~/edicao/projeto`, simulação (não renderiza):

```
node scripts/exportar.mjs MeuPrimeiroProjeto MISSAO001-V01-8s
node scripts/exportar.mjs Missao001-V02 MISSAO001-V02-8s
```

Exportação, **só com aprovação explícita**: acrescentar `--aprovado` à versão aprovada.
O script grava em `entregas/`, recusa sobrescrever e exige 1080x1920, 30 fps e 240 quadros.
Acrescentados também a este projeto: `@remotion/google-fonts` 4.0.549.
Licença: ver `fichas/licenca-remotion.md`.

## Verificado na primeira fase

| Item | Resultado |
|---|---|
| Prévia (no computador do OpenBot) | http://localhost:3000/Missao001-Amostra |
| `npm run lint` (ESLint + TypeScript, só `src/`) | sem erros |
| `Missao001-Amostra` | 1080x1920, 30 fps, 240 quadros (8 s), tela de espera, sem áudio |
| `MeuPrimeiroProjeto` (teste) | 1080x1920, 30 fps, 150 quadros (5 s), sem áudio |
| `scripts/preparar-video.mjs` | erro de sintaxe (`node --check`, linha 15) |
| Studio | aviso "Can't save default props" (edição visual das props não salva) |

## Versões

| Ferramenta | Versão |
|---|---|
| Windows | 11 Pro 10.0.26200 |
| Node.js / npm | 24.19.0 / 11.17.0 |
| remotion, @remotion/cli, captions, media, eslint-config-flat | 4.0.549 |
| FFmpeg (embutido no Remotion) | n7.1, com libx264 e aac |
| React / React DOM | 19.3.1 |
| TypeScript / ESLint / Prettier | 5.9.3 / 10.15.0 / 3.8.1 |

Dependências travadas em `projeto/package-lock.json`. Restaurar com `npm ci`.

## Configuração atual (`projeto/remotion.config.ts`)

Rspack ligado, quadros em JPEG, **sobrescrever saída ligado**, premount de 2 s.
Por isso a exportação final usa `--overwrite=false`.

## Exportação final (só após autorização do Chefe)

Executar em `~/edicao/projeto`. Trocar `<ID>` pela composição completa aprovada, que ainda não existe
(`Missao001-Amostra` é só a amostra).

```
npx remotion render src/index.ts <ID> ../entregas/missao001-final.mp4 --codec=h264 --audio-codec=aac --audio-bitrate=192k --crf=18 --pixel-format=yuv420p --color-space=bt709 --jpeg-quality=95 --overwrite=false
```

Parâmetros propostos para Reels, ainda não testados em renderização.
Resolução, fps e duração vêm da composição aprovada. Renderização local.

## Conferência do arquivo exportado

- [ ] `npx remotion ffprobe ../entregas/missao001-final.mp4`: h264, aac, 1080x1920, fps e duração aprovados
- [ ] Áudio presente e voz preservada
- [ ] Sincronia no início, meio e fim
- [ ] Legenda (até 2 linhas, dentro da área segura)
- [ ] Enquadramento
- [ ] CTA (o aprovado, ou nenhum)

## Onde fica cada coisa

`originais/` (intocável) · `assets/` · `projeto/` (editável) · `projeto/public/` (cópias tratadas) · `entregas/` (finais) · `fichas/` (registros)
