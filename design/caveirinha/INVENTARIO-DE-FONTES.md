# Inventário de fontes e arquivos

Auditoria de 04/12/2026. Checkout `work` em `0798bcf4d5f82b5595cfd9620e645ac0d23500be` e GitHub `main` no mesmo commit.

## Fontes do projeto

| Fonte | Estado na auditoria | Uso e ação |
|---|---|---|
| [MISSAO-REVISAO.md](MISSAO-REVISAO.md) | Localizada e lida. Inclui a missão, a síntese dos registros e o arsenal de 04/12/2026 | Base de decisões confirmadas e ponto de partida para hipóteses. |
| `Prompt_Caveirinha_Game_Studios.md` | Citado, arquivo não localizado | Recuperar briefing integral e comparar com a missão. |
| `LEIA-ME.txt`, Reconstrução Alfa 0.4, 21/11/2026 | Citado, arquivo não localizado | Recuperar com o pacote e verificar instalação, comandos e limitações. |
| `Caveirinha_Estudo_e_Roteiro.pdf` | Citado, arquivo não localizado | Recuperar estudo e roteiro. Indexar cenas, imagens, revisões e decisões conflitantes por página. |
| Protótipo versão 3 | Descrito na missão, fonte e build não localizadas | Procurar pacote executável e fonte, mídias, dados das três chamas, chefe, cruzeiro, percepção e progressão. |
| Reconstrução Alfa 0.4 | Descrita na missão, fonte e build não localizadas | Procurar pacote executável e fonte, incluindo dependências, controles, clips e colisores da foice, punhal e Quiumba. |
| 47 artes conceituais e pranchas de poses | Conjunto citado, sem arquivos ou lista nominal | Recuperar imagens, pranchas e, quando existentes, fontes editáveis e índices. Contar e identificar individualmente somente após inspeção. |
| Referências Blue Wolf | Identidade e exigência de preservação registradas. Imagens da foice e personagens não localizadas | Localizar os modelos aprovados de Caveirinha, Gato, foice e demais personagens antes de fechar a arte. |
| Codex Game Studios | Estrutura de processo localizada | Ler `AGENTS.md`, `.agentlens/INDEX.md`, roteador e perfis locais para conduzir a revisão. `design/registry/entities.yaml` tem listas vazias e serve de modelo. |

**Rastro de busca.** A busca cobriu os 498 arquivos rastreados da revisão base, o estado do checkout (inclusive ignorados), as quatro revisões no histórico local e os diretórios compartilhados `library-files/`, `scratch/` e `shared/` no workspace. Foram procurados os nomes citados, pacotes, imagens, áudio e arquivos de motor ou código web. Em `src/` existem apenas instruções e `.gitkeep`. O GitHub listou somente `main`, no mesmo SHA, sem tags, releases ou artefatos de Actions. A árvore recursiva remota não truncada mostrou a mesma missão e nenhum pacote ou mídia candidata. O inventário cobre as origens acessíveis, sem inferir perda ou inexistência em backups privados. [Revisão base](https://github.com/adestrafernando-byte/Caveirinha/tree/0798bcf4d5f82b5595cfd9620e645ac0d23500be)

## Arquivos a recuperar ou produzir

| Prioridade | Grupo | Recuperar quando existir | Produzir se faltar |
|---|---|---|---|
| P0 | Identidade visual | Pranchas, imagens de referência, foice original, arte-fonte e direitos de uso | Planilha de correspondência, ficha de escala, pontos de fixação, paleta amostrada e sprites recortados a partir dos modelos confirmados. |
| P0 | Protótipos | Fonte, binário ou página exportada, licenças, dependências e instruções de V3 e 0.4 | Reprodução documentada ou projeto isolado com manifesto de dependências, configuração de build e README. |
| P0 | Código e dados | Scripts de entrada, colisão, combate, IA, câmera, cenas, inventário, progressão e save | Módulos propostos, mapas e dados editáveis, timings, transições, eventos, colisores, estados e esquema de persistência. |
| P0 | Fase e roteiro | Diálogos, retratos, referências de cenários, cronologia e mapa | Mapas editáveis/exportados, texto pt-BR por chave, objetos, camadas, checkpoints, saídas, gatilhos e cena do portão. |
| P0 | Pipeline de arte e áudio | Pranchas, fontes editáveis, sprites e atlas, tiles, VFX, UI, efeitos sonoros, ambiências, música, fontes tipográficas e créditos | Arquivos-fonte, exports, metadados, IDs e eventos sincronizados para os itens P0 do [inventário artístico](ARTE-E-AUDIO.md). |
| P0 | QA e distribuição | Builds reproduzíveis e evidências, se existirem | Testes de dados e fluxo, build web ou equivalente, matriz de aparelhos, evidências e instruções de execução em [Engenharia e QA](ENGENHARIA-E-QA.md). |
| P1 | Forma espectral | Referências de asas, transformação e foice espectral | Produzir a sequência para o ensaio, com atlas, pivôs, VFX, sons, parâmetros e sala de teste. |
| P2 | Arsenal e campanha | Pranchas e dados da corrente, punhos, garras, montaria e fases futuras | Reaproveitar poses compatíveis, produzir clips distintos, montar encontros de validação e expandir mapas e conteúdo. |

## Protocolo de recuperação

1. Catalogar cada pacote em cópia de leitura, preservando caminho e nome de origem, revisão ou data, formato, licença e SHA-256. Manter originais e derivados em áreas distintas. Arquivos de fontes diferentes com o mesmo nome recebem entradas separadas até comparação.
2. Amarrar cada conceito à entidade, sua roupa e arma, direção, versão e ações representadas. Registrar duplicatas e variantes. Comparar com o inventário artístico e reduzir a lista de produção antes de gerar imagens.
3. Separar os estados **citado**, **localizado**, **conceito inspecionado**, **sprite pronto**, **animação integrada** e **testado**. Validar renderização, pivôs, escala, transparência e autorização de uso. Guardar link para build, cena e artefato de QA ao marcar execução.
4. Priorizar importação ou derivação a partir das fontes. Caso falte uma ação específica, usar a ficha e o pedido de geração do inventário artístico, com referência Blue Wolf anexada e revisão por lote. No estado atual, o conjunto de 47 é uma lacuna de recuperação, sem contagem verificada de imagens novas a produzir.

[Documento mestre e backlog](REVISAO-MESTRE.md)
