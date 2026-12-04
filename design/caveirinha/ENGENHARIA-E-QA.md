# Engenharia e QA da primeira fase

**Status da revisão em 04/12/2026.** Propostas de arquitetura, critérios de decisão e roteiro de validação. A referência de produto é a [missão](MISSAO-REVISAO.md). Os papéis de direção técnica, programação de gameplay, UX e liderança de QA orientam esta revisão.

## Estado verificável

| Linha | O que consta na missão | O que testar quando houver uma cópia |
| --- | --- | --- |
| V3 | Três chamas, Guardião do Esquecimento, cruzeiro de retorno, combos, esquiva, percepção e evolução | Reproduzir fluxo chama → condição de avanço → Guardião, morte e retorno ao cruzeiro. Registrar o alcance da percepção e quais estados a evolução persiste. |
| Alfa 0.4, reconstrução de 21/11/2026 | Foice de três golpes, punhal espiritual, pulo duplo, defesa perfeita, teclado, toque e Quiumba | Medir sequências com ambas as entradas, checar interrupções, simultaneidade de toque, altura do pulo e build no celular. Gravar a leitura do Quiumba e a resposta ao acerto. |
| Checkout inspecionado | `src/` contém instruções e `.gitkeep`. Ausentes código de jogo, ponto de entrada, pacote executável, manifestos do motor e mídias do Caveirinha. | Abrir cada snapshot recuperado separadamente, com hashes, data, versão, instruções e licenças. Distinguir imagens e documentação de um executável e de fonte editável. |

**Executado:** enumeração de arquivos, Git e busca por entradas e formatos de projeto no checkout. **Bloqueado pela ausência de uma build:** execução, medição de desempenho, testes de jogo, inspeção de APIs e comparação de engines. As descrições da V3 e da Alfa são registros distintos. A coexistência das duas linhas em uma única implementação está pendente.

## Decisão de tecnologia

1. Preservar e etiquetar qualquer snapshot recuperado como referência. Construí-lo em cópia isolada com a cadeia original e anotar dependências, comandos, caminhos de assets, perfis de FPS/memória e bugs observados. Capturar teclado, toque, morte/retorno e exportação numa mesma sala. Se apenas um binário estiver disponível, usá-lo como baseline de comportamento e documentar quais pontos de engenharia ficaram invisíveis.
2. Comparar uma sala equivalente, com uma plataforma, um alvo, um combo no chão, um no ar e três ações de toque simultâneas. Timebox sugerido de até dois dias úteis para a recuperação e até dois por spike. Registrar esforço de adaptação, assets convertidos, tempo de primeira interação, percentis de frame e casos QA-01 a QA-08. Fixar versões, aparelho, versão de browser e densidade de texturas para a comparação.
3. Registrar decisão e evidências num ADR após o spike. Priorizar recuperação e evolução do código se a base reproduzir a sala, atingir os critérios de celular e permitir separar input, combate e apresentação sem reescrita ampla. A decisão de migração fica pendente do resultado.

| Caminho candidato | Quando vale avaliar | Ônus |
| --- | --- | --- |
| Base recuperada | Build reproduzível, código editável e dados reaproveitáveis. Consegue reproduzir os comportamentos em aparelho físico. | Dependências legadas, diferenças entre snapshots, eventual refatoração do relógio e dos controles. |
| Phaser em TypeScript | Distribuição por link móvel for prioridade e a base faltar ou falhar nos critérios acima. Spike web com versões fixas, câmera pixel art e controles multitoque. | Física e dados de golpes precisam ser aferidos em ticks. Reload, suspensão de aba e duração de vida das texturas exigem testes móveis. |
| Godot 4.x ou motor original recuperado | Prioridade for build nativa ou houver pipeline de cenas/arte comprovadamente recuperável nesse motor. Medir também export web se for requisito. | Ferramentas e recursos próprios. Avaliar empacotamento, latência de carregamento no navegador e suporte aos celulares-alvo. |

Se a fonte continuar indisponível ao fim da busca, construir uma sala descartável para medir o caminho web. Qualquer projeto novo segue com identidade visual provisória geométrica e referências autorais recuperadas antes da arte final. Um spike separa avaliação técnica de decisão de produção.

## Arquitetura proposta

Árvore ilustrativa para uma implementação web. O contrato entre sistemas também se aplica ao motor reaproveitado. Estes arquivos estão planejados.

| Arquivo ou pasta | Responsabilidade e contrato |
| --- | --- |
| `package.json`, `package-lock.json`, `tsconfig.json`, `index.html`, `src/main.ts` | Dependências fixadas, build repetível e entrada. Em outra engine usar manifesto e ponto de entrada equivalentes. |
| `src/game/scenes/boot.ts`, `cemetery.ts`, `combat-lab.ts` | Preload crítico, jogo jogável, laboratório de golpes/sistemas de expansão. Descarregar sala anterior ao trocar de zona. O laboratório recebe estados explicitamente, sem escrever progressão da campanha. |
| `src/game/input/actions.ts`, `keyboard.ts`, `touch.ts` | Fontes entregam eventos com tick, ação, origem e borda. O consumidor lê `ActionFrame` com direção, ações mantidas e bordas. Gatilhos descartam repetição do sistema operacional. |
| `src/game/simulation/tick.ts`, `motor.ts`, `collision.ts` | Passo de simulação de 60 Hz proposto, apresentação independente. Movimento em coordenadas lógicas e testes de plataforma, limite, queda e varredura para golpes/deslocamentos rápidos. |
| `src/game/combat/state.ts`, `hit-resolution.ts`, `data/moves.json`, `data/weapons.json` | `MoveDefinition` ordena preparação, atividade, recuperação, cancelamentos e shapes por tick. `HitResult` descreve bloqueio, defesa perfeita, quebra/postura, dano e reação. Validação de IDs, duração, intervalos e transições na carga. |
| `src/game/actors/player.ts`, `cat.ts`, `escort.ts`, `enemies.ts`, `data/bosses.json` | Máquinas explícitas para jogador, companheiro, escolta e IA. A IA emite sinal com antecedência em ticks e compartilha a resolução de contato. Cada personagem tem raiz de física e âncoras de apresentação. |
| `src/game/world/rooms.ts`, `progression.ts`, `checkpoint.ts`, `data/rooms/` | Grafo de salas e habilidades, marcadores de câmera e checkpoints por ID, entradas e saídas com predicados. Progressão validada contra IDs existentes e alcançáveis. |
| `src/game/persistence/save.ts` | `SaveV1` com versão, checkpoint, habilidades, eventos narrativos persistentes e chaves de atalhos aprovadas. Escrever snapshot inteiro validado, verificar leitura e manter cópia anterior válida quando possível. Simular armazenamento cheio, bloqueado e corrompido. |
| `src/game/presentation/animation.ts`, `audio.ts`, `camera.ts`, `hud.ts`, `dialogue.ts` | Traduzir eventos de gameplay em clipes, SFX e UI. Feedback pode cair de qualidade mantendo o mesmo contato. Texto e retratos com IDs por fala e opção de avanço. |
| `assets/manifest.json`, `assets/atlases/`, `assets/maps/`, `assets/audio/`, `assets/i18n/pt-BR.json` | Inventário de caminhos, formatos, proveniência e importação. Atlas e mapa de colisão versionados com metadados de origem, licença, pivô e tags de clipe. |
| `tests/unit/`, `tests/integration/`, `tests/smoke/` | Testes determinísticos de ticks, casos de progressão/save e build iniciável. Logs e overlays por flag de debug em build interna. |

**Ordem de um tick proposta.** Capturar entradas, atualizar temporizadores e estados, aplicar deslocamento e colisões, coletar contatos e resolvê-los em ordem estável, publicar eventos, aplicar transições terminais uma vez. Marcar alvos atingidos por `(ataque, alvo, etapa)` para evitar dano repetido na mesma janela. Definir prioridade de morte, reação e cancelamento no mesmo tick. Separar hitstop de tempo real usado por UI/input. Suspensão de aba limpa entradas mantidas e pausa a sessão sem simular o tempo em segundo plano. Sem fase jogável ativa, câmeras e diálogos têm seu próprio relógio e serviço de avanço.

**Checkpoints propostos.** O cruzeiro grava o ponto de retorno. Desbloqueios, chamas e atalhos persistem ao ocorrer. A morte restaura a posição e a última âncora válida da escolta, limpa projéteis, entradas e efeitos temporários e reinicia a IA. A máquina narrativa serializa derrota do chefe, entrega e início da missão seguinte como eventos ordenados e idempotentes. Se fechar durante a cena do portão, repetir a cena a partir do início com a vitória gravada. Testar ambas as fronteiras, antes e depois da gravação.

## Controle e apresentação no celular

- Em paisagem, mão esquerda para direção, mão direita para salto, ataque e defesa/esquiva com ações claramente separadas. Troca de arma secundária longe do polegar principal, próxima se exigida em combo após o playtest. Mapear os mesmos verbos no teclado e usar rótulos consistentes. Reservar área para diálogo e barra de ação sem cobrir porção jogável decisiva.
- Cada `pointerId` ocupa um controle virtual até `up`, `cancel` ou perda de captura. Usar captura de ponteiro nas superfícies de controle e `touch-action` restrito às áreas interativas do jogo. No lado direcional, permitir deslizamento esquerdo/direito sem trocar ação da outra mão. Reutilizar o controle liberado sem preservar comando anterior. Em `blur`, suspensão ou mudança de viewport, soltar todos antes de aceitar novo ciclo.
- Alvos iniciais de 48 × 48 CSS px, com folga entre botões, zonas seguras de notch e escala de interface ajustável. Simular proporções 16:9 e 20:9 e verificar com duas mãos e em uso sentado. Testar manter direção + salto + ataque e direção + defesa + ataque no mesmo instante. Se dois comandos de defesa competirem, consumir um conforme tabela explícita e cobrir a prioridade em QA.
- Animação de preparação com contorno e pose, som espacial com redundância visual e opção para reduzir tremor, flashes e rastro. Ajuste de opacidade dos controles e de volume de música, ambiente e impactos. Com modo reduzido e jogo mudo, todos os estados obrigatórios devem permanecer identificáveis.

### Orçamento inicial a medir

Em aparelho físico Android de entrada e iPhone com Safari, com modelos e versões registrados, medir 5 minutos por sessão após carregamento. Usar rota completa e repetir por 3 sessões, incluindo dois minutos de arena com VFX e uma troca de sala. Proposta inicial de QA: p95 de frame ≤ 20 ms em jogo a 60 Hz, nenhuma pausa > 100 ms com controle ativo após preload, p95 de entrada até primeiro sinal visual ≤ 100 ms medido por vídeo, transferência inicial comprimida ≤ 12 MB e 20 mortes/recarregamentos sem crescimento monotônico de recursos. Registrar separadamente falhas de captura e frames de transição. Se o aparelho básico exigir redução, testar VFX e densidade antes de avaliar modo a 30 FPS, preservando a simulação. Decisão baseada em medições.

Carregar boa parte do pequeno mapa apenas se o perfil justificar. Usar atlas por região, buffers reaproveitáveis para VFX/projéteis e zoom que preserve pixels e legibilidade. Limitar partículas concorrentes e sobreposição de planos. Medir requisições, tamanho dos atlases em GPU, ocupação de memória onde a plataforma permitir, frames e tempo input→ação antes e depois. Medida ausente fica registrada como indisponível, com o sinal alternativo usado.

## Casos de QA planejados

| ID | Exercício | Esperado | Evidência |
| --- | --- | --- | --- |
| QA-01 | Abrir build limpa, iniciar, pausar, retomar, usar teclado e toque | Tela jogável, áudio após gesto, UI e inputs respondem. Rota curta chega ao primeiro checkpoint. | Teste de fumaça e vídeo da build. |
| QA-02 | Pular em borda e pressionar salto cedo/tarde, cair junto à quina, rolar contra parede e piso estreito | Buffer e tolerância nos limites definidos, sem atravessar sólido, teleporte ou segunda carga indevida. | Teste em ticks ±1 e overlay de colisão. |
| QA-03 | Manter direção + salto + ataque; cancelar um toque; perder foco e recuperar | Três ações chegam ao sim, liberar uma preserva as demais e reativação não produz entradas fantasma. | Trace de ações/ticks e vídeo físico. |
| QA-04 | Encadear foice 1→2→3 e daga com entrada nos limites, pressionar antes/depois da janela | Só transições previstas ocorrem, recuperação visível e nenhuma repetição por botão travado. | Tabela de transições automatizada e log. |
| QA-05 | Lançar Quiumba, atacar no ar, aterrissar ou trocar de arma durante reação | Limite de sustentação é respeitado, hitstop coerente, alvo sensível reage, chefe resiste a lançamento quando configurado. | Replay em ticks e vídeo a 30/60/120 Hz. |
| QA-06 | Esquiva e defesa perfeita antes, dentro e depois da janela; ataque de áreas sobrepostas | Resultado coincide com tick e classe de ataque, dano por acerto é aplicado uma vez, contra-ataque usa janela própria. | Teste de resolução, overlay e vídeo. |
| QA-07 | Morrer antes/depois de cruzeiro, gravar simultaneamente atalho e morte, suspender durante gravação, reabrir com save inválido | Estado restaurável e consistente, sem duplicar recompensas ou reativar inputs. Erro de armazenamento apresentado e sessão atual jogável. | Snapshots, testes de corrompimento e logs. |
| QA-08 | Formas de toque em telas 16:9 e 20:9, hitbox com safe area, resize/orientação e opção de contraste | Direção e botões alcançáveis, nenhuma ação acidental ou obstrução dos sinais de ataque no recorte testado. | Capturas e observação física em Android/Chrome e iOS/Safari. |
| QA-09 | Tentar portão e atalhos antes da habilidade; voltar após Gato e pulo duplo; chamar Gato junto à quina | Condições de mapa coerentes, rota principal e alternativa acessíveis após desbloqueio, companheiro se recupera sem prender jogador. | Busca no grafo, replay e execução manual. |
| QA-10 | Observar transições de fase do chefe com VFX limitados, jogo mudo e tela reduzida. Pausar durante ataque. | Pelo menos dois sinais redundantes por perigo crítico, antecipação visível e fases sem disparo duplo ou dano na pausa. | Vídeo lado a lado e log de eventos. |
| QA-11 | Derrotar chefe, interromper antes/durante/depois da entrega e recarregar | Entrega uma vez, câmera continua no cemitério, transição de Joana ocorre após entrega. | Teste de estado narrativo e vídeo do fluxo. |
| QA-12 | Ativar espectral a pé no chão, tentar ativar no ar, acabar recurso durante ataque, sofrer interrupção, forçar pouso junto a parede e repetir | No ensaio base, aceitar ativação no chão e rejeitar no ar. Transições e regeneração correspondem à configuração, retorno a um estado válido, asas e foice legíveis, laboratório sem gravar save de campanha. | Trace de estado/recurso e vídeo do ensaio. |
| QA-13 | Corrente, punhos, garras e montaria nos recortes futuros | Cada estilo cumpre seus papéis sem loops infinitos, colisão independente do sprite e entrada/saída da montaria seguras. | Casos por arma e versão quando entrarem no escopo. |
| QA-14 | Execução longa de arena, 20 mortes/reloads, reduzir efeitos em aparelho de entrada | Cumprir orçamento registrado ou tratar desvios antes da entrega. Nenhum aumento contínuo de recursos vivos. | Perfil com modelo, SO, browser, build, sessão e percentis. |

### Saída de QA

Rodar fumaça em cada build de teste. Usar ambiente headless para fronteiras de lógica e jornadas integradas, teclado físico no desktop e toque físico nos dois sistemas móveis. Registrar commit/build, dispositivo, OS/browser, modo gráfico, método de controle, sequência, resultado e arquivo de evidência. Playtest proposto com 5 pessoas e observação de um combate em 3 tentativas por pessoa. Registrar causa da morte percebida, entrada perdida/acidental, compreensão do papel do Gato e chegada ao portão. Usar os resultados para ajustar janelas, layout e leitura.

Critério proposto de entrega da fase: percurso completo sem falha de progressão, crash ou perda de save, QA-01 a QA-11 e QA-14 com evidência em build candidata, falhas graves corrigidas e resultados de aparelho anexados. QA-12 acompanha a entrega do laboratório espectral e QA-13, a expansão. Os números e critérios acima continuam hipóteses até a primeira build instrumentada.
