# Máquina de Edição IA (OpenBot + Remotion)

Sistema multiagentes local para produção e revisão de vídeos verticais (1080x1920, 30 fps) com **OpenBot** e **Remotion**, estruturado com portões humanos de aprovação e preservação integral dos arquivos originais.

## Arquitetura da Equipe (OpenBot)

| Agente | Papel |
|---|---|
| **Chefe** | Orquestra o fluxo, aplica contratos de delegação e trava nos portões humanos de aprovação |
| **Briefing** | Mapeia o vídeo bruto, gera transcrição/tempos (	imeline-completo.json) e aponta lacunas |
| **Editor Base** | Monta enquadramento, tratamento visual, tarjas e legendas sincronizadas no Remotion (src/base/) |
| **Motion** | Cria títulos cinéticos, destaques visuais e animações sincronizadas pela fala (src/motion/) |
| **Revisor** | Audita sincronia, legibilidade, áreas seguras, formato de cor (yuv420p/t709) e pendências |
| **Entrega** | Executa exportação final aprovada em entregas/ e registra métricas em ichas/ |

## Estrutura do Repositório

- kit-openbot/ — Prompts de criação dos 6 agentes (CRIAR-AGENTES.md) e fluxo de canais/aprovação (CANAL-E-FLUXO.md).
- .claude/skills/ — Skills operacionais da Máquina de Edição (meia-*) e boas práticas do Remotion (emotion-*).
- projeto/ — Aplicação Remotion (TypeScript + React) com composições base, motion e scripts de preparo/exportação.
- docs/ — Relatórios técnicos e histórico de revisão (REVISAO.md).
- ichas/ — Fichas de revisão, controle de custos, matriz de variações e checklist de exportação/licença.
- originais/ — Entrada somente leitura dos vídeos brutos (ignorados no Git).
- ssets/ — Materiais visuais e sonoros auxiliares.
- entregas/ — Saída final aprovada para publicação (ignorada no Git).
- CLAUDE.md & COMANDOS-ESSENCIAIS.md — Regras de implementação e comandos-chave de operação.

## Como Rodar Localmente

1. Instale as dependências do motor de vídeo:
   `ash
   cd projeto
   npm install
   `
2. Coloque o vídeo bruto em originais/ (e a cópia de trabalho em projeto/public/).
3. Inicie o estúdio de pré-visualização do Remotion:
   `ash
   npm run dev
   `
4. Valide a tipagem TypeScript:
   `ash
   npx tsc --noEmit
   `

## Portões Humanos de Aprovação

1. **Amostra de 8 s** antes de expandir para o vídeo inteiro.
2. **Prévia do vídeo completo** antes da renderização final.
3. **Aprovação explícita antes de exportar** em entregas/.
4. **Custo zero extra** sem autorização prévia.