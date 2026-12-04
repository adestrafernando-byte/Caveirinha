# Exu Caveirinha e o Gato — A Travessia

Revisão de design e plano de produção • 04/12/2026  
Direção criativa: Fernando Blue Wolf

## Decisões e escopo

**Confirmado na missão.** Plataforma 2D de ação e exploração em pixel art sombria, com raízes na Umbanda e na Quimbanda. Joana pede ajuda diante da oferenda, o Gato mia e Caveirinha surge em espírito, invisível a ela. Caveirinha já escolta uma garota sem nome. Após o primeiro chefe, um anjo de luz alado a recebe no portão dourado, visto de dentro do cemitério. A missão contra a maldição de Joana começa depois da entrega. O Gato percebe presenças, revela caminhos, espanta espíritos e luta na montaria guerreira. O cemitério alterna vibrações celeste, infernal e de limbo. A apresentação usa caixas de diálogo com retratos e sem dublagem prevista. O arsenal é foice original, daga, corrente, punhos e garras, com transformação alada e uma foice espectral, a mais poderosa.

**Proposto para a primeira fase.** Uma rota de 12–18 minutos com abertura, ensino por situações, um cruzeiro de retorno, combate contra Quiumba como candidato, um atalho, dois desvios opcionais, chefe de duas fases e a entrega da garota. Foice como arma inicial completa, daga como alternativa rápida, salto duplo, esquiva, defesa perfeita, contra-ataque e um encadeamento aéreo que funcione no toque. Gato companheiro orienta a exploração e a alma segue os trechos seguros por âncoras. Testar o espectral em sala própria ou após o encerramento da fase, com ativação, asas, mobilidade aérea limitada e golpe exclusivo. Desenvolver corrente, punhos, garras e montaria a partir da matriz do jogo maior.

**Pendente de decisão ou evidência.** Papel das três chamas, identidade definitiva do chefe e do inimigo inicial, nomes de golpes, momento de desbloqueio espectral, regras e tuning do arsenal, papel da montaria em campanha, layouts finais, retratos, paletas e motor. A versão 3 e a Alfa 0.4 são registros históricos recuperados pela missão. A presença de uma mecânica nesses registros não determina seu lugar no jogo final.

## Identidade e referências

De **Castlevania**, usar a orientação por marcos, atalhos que encurtam o retorno e as mudanças de alcance que afetam posicionamento. De **Blasphemous**, usar preparação e recuperação legíveis, contraste entre primeiro plano e cenário, e o impacto de um contra-ataque bem lido. Traduzir essas qualidades no cemitério de Caveirinha por meio do Gato como guia, da escolta como compromisso narrativo e da foice como extensão da silhueta e do gesto. Enquadramento, iconografia, inimigos, arquitetura, música, código e recursos terão produção própria.

As três vibrações devem funcionar como estados percebidos do mesmo espaço. Sinalizar cada uma com textura, luz, movimento e som. Tratar personagens, práticas e símbolos de matriz afro-brasileira com coerência e, quando houver criação de material religioso novo, prever leitura contextual antes de fechar a arte ou a narrativa. A vibração infernal pode indicar perigo do lugar sem associar as tradições do projeto à origem da ameaça.

## Relatórios por especialidade

| Frente | Responsabilidade e documento |
|---|---|
| Narrativa e fases | Sequência, diálogos, mapa, escolta, três chamas, exploração, chefes e expansão. [Narrativa e fase](NARRATIVA-E-FASE.md) |
| Combate e animação | Matriz de movimentos, armas, combos e transições, respostas dos inimigos, montaria e estado espectral. [Combate e movimentação](COMBATE-E-MOVIMENTACAO.md) |
| Arte e áudio | Especificações por família de recurso, produção de sprites, efeitos, cenário, interface e áudio. [Arte e áudio](ARTE-E-AUDIO.md) |
| Engenharia e QA | Recuperação de protótipos, decisão de motor, módulos e arquivos, toque, desempenho e verificação. [Engenharia e QA](ENGENHARIA-E-QA.md) |
| Produção | Backlog, dependências, saída de cada etapa e registro de riscos neste documento. [Inventário de fontes](INVENTARIO-DE-FONTES.md) |

As frentes foram delegadas a quatro subagentes Codex orientados pelas definições de papéis e pelos fluxos locais do Codex Game Studios. A revisão consolida propostas para o diretor e preserva as decisões registradas na missão.

## Percurso e critérios da primeira fase

1. **Abertura.** Joana, o Gato e a aparição de Caveirinha estabelecem o vínculo. A escolta já está em curso. Os diálogos têm avanço controlado pelo jogador e retornam o controle em posição segura.
2. **Primeiro combate.** Na Alameda, um inimigo com leitura clara ensina alcance de foice e esquiva. O encontro do Pátio permite praticar daga, lançador e contra-ataque. A rota principal aceita ataques básicos e esquiva.
3. **Cruzeiro e exploração.** O cruzeiro reduz repetição após derrota. O Gato sinaliza perigo ou caminho alternativo. A grade do Pátio devolve ao cruzeiro. Dois desvios recompensam percepção e salto duplo, ensinado no Ossário. A escolta pode ser concluída sem visitar esses desvios.
4. **Chefe e portão.** A arena apresenta dois ritmos com ameaças claramente distintas e aberturas para foice e daga. Após a vitória, o percurso até o portão preserva o ponto de vista interno e a entrega da garota precede o gancho sobre Joana. O registro persistente acompanha vitória, entrega e atalhos.
5. **Laboratório opcional.** Exercita ativação, planeio ou impulso delimitado, ataque espectral e saída da forma. O ensaio pode sair junto com a demo, sem atribuir à transformação um desbloqueio narrativo ainda pendente.

Meta de aceitação proposta: concluir o percurso do início ao portão por teclado e tela sensível ao toque, recuperar de mortes e interrupções sem perda indevida de progresso e terminar o chefe com qualquer arma disponível. Em sessões de observação, registrar onde jogadores erram janelas, perdem o Gato de vista ou deixam de entender o destino da escolta. A fase deve poder avançar com ataques básicos e esquiva, e os encadeamentos devem recompensar domínio com novas rotas de ataque e posicionamento.

## Backlog de implementação

P0 cobre a primeira fase. P1 inclui a prova espectral separada e refinamentos. P2 amplia o jogo. Esforços são ordens de grandeza em dias-pessoa por frente, sujeitos à recuperação de arquivos e à revisão do primeiro lote de animação.

| ID | Pri. | Trabalho / responsável | Depende de | Esforço | Aceite |
|---|---|---|---|---|---|
| CV-01 | P0 | Recuperar fontes, versões executáveis e pranchas / produção e engenharia | — | 1–3 após acesso | Manifesto com origem, versão, hash e derivação. Ausências documentadas e áreas liberadas para blocagem. |
| CV-02 | P0 | Triagem e prova técnica / engenharia e QA | CV-01 para comparar originais | 2–4 | Decisão registrada por dados da prova mínima. Validar captura simultânea de movimento, salto e ataque em aparelho. |
| CV-03 | P0 | Controlador, câmera, colisão e entrada / gameplay | CV-02 | 3–6 | Corrida, salto, salto duplo e esquiva consistentes no chão, borda e parede. Retomada sem tecla ou toque preso. |
| CV-04 | P0 | Laboratório de combate e dados / gameplay, design, animação | CV-03 | 5–9 | Foice, daga, defesa perfeita, lançador, sequência aérea e reação verificáveis por tick e confortáveis no toque. |
| CV-05 | P0 | Blocagem, escolta, Gato, atalhos e checkpoint / fases, narrativa, gameplay | CV-03 | 4–7 | Percurso principal e desvio funcionam com retorno após morte. Âncoras mantêm a garota acessível na sequência prevista. |
| CV-06 | P0 | Quiumba e chefe / design, gameplay, áudio, QA | CV-04, CV-05 | 4–8 | Golpes leíveis, duas fases do chefe e reentrada íntegra após derrota. Vitória libera o portão uma vez. |
| CV-07 | P0 | Pranchas e lote piloto de sprites / arte e animação | Referências originais de CV-01, contrato de CV-04 | 4–8 | Lote piloto da foice, Caveirinha e Gato passa em recorte, pivô, leitura em escala real e sincronismo. |
| CV-08 | P0 | Arte, retratos, tiles, VFX, HUD e áudio da fase / arte, UX, som | CV-05–CV-07 | 10–20 | Inventário P0 integrado, legível nas três vibrações e com mixagem de avisos de combate. |
| CV-09 | P0 | Persistência, roteiro testável e passagem em aparelho / engenharia e QA | CV-05, CV-06, CV-08 | 4–8 | Fluxo abertura→entrega, reentrada e casos de toque documentados com build, aparelho e evidência. |
| CV-10 | P1 | Ensaio da forma alada e da foice espectral / design, gameplay, animação | CV-04, CV-07 | 4–8 | Ciclo completo, limite de mobilidade verificável, golpe exclusivo e chefes testados sem exigir transformação. |
| CV-11 | P2 | Corrente, punhos, garras e montaria / design, gameplay, arte | CV-04 e feedback da demo | Reestimar por lote | Cada estilo tem papel distinto, encadeamentos legíveis e teste de transições e cancelamentos. |
| CV-12 | P2 | Expansão interconectada e arco de Joana / direção, fases, narrativa | CV-09, revisão narrativa | Reestimar por área | Cada habilidade nova abre retorno significativo, com chefes que testam decisões variadas de movimento e combate. |

### Sequência de entrega

| Marco | Entrega e saída da etapa |
|---|---|
| M0 — Recuperação e prova | Rodar o protótipo recuperado em seu ambiente original quando ele estiver disponível. Fazer prova mínima de motor em espaço isolado com formas geométricas se a fonte continuar indisponível. Registrar por que cada parte será reaproveitada, portada ou reimplementada. |
| M1 — Sensação de controle | Laboratório cinza com jogador, inimigo único e logs. Testar em aparelho físico, medir comandos perdidos e escolher timings iniciais antes de encomendar todas as poses. |
| M2 — Fase cinza de ponta a ponta | Abertura, escolta, Gato, cruzeiro, atalho, chefe e portão com transições persistentes. Arte piloto de CV-07 pode avançar em paralelo após aferição dos contratos de animação. |
| M3 — Fase integrada | Substituir recursos de teste por lotes validados. Executar QA de combate, fluxo, persistência e desempenho em teclado e celular. Empacotar build com matriz de aparelhos e pendências reproduzíveis. |
| M4 — Expansão | Incorporar à campanha a forma espectral após validar o ensaio P1 em arena. Introduzir outras armas e montaria em áreas que evidenciem seus papéis. Fixar as regras de desbloqueio com base no jogo da fase e na direção. |

## Riscos e decisões de produção

| Risco | Efeito | Resposta / responsável |
|---|---|---|
| Originais ausentes | Perda de identidade, migração às cegas ou duplicação das 47 artes | Inventário e importação por hash. Desenvolver blocagem e dados em paralelo. Travar produção das silhuetas finais até recuperar referências / produção e arte |
| Animação de trocas cresce com o arsenal | Multiplicação de poses, recortes e bugs de cancelamento | Padronizar poses de entrada e saída. Aprovar um lote piloto e medir quantidade de transições realmente usada antes de ampliar / animação e gameplay |
| Combo expressivo sobrecarrega o toque | Comandos perdidos ou ilegíveis em encontros rápidos | Validar sequência de três comandos, botões remanejáveis, buffer e feedback já no laboratório / UX e QA |
| Asas ou corrente quebram travas de exploração | Acesso fora de ordem e travas de checkpoint | Ensaio isolado, limites por estado e casos de borda para cada habilidade e sala / gameplay e fases |
| Partículas, trilha e cenário abafam sinais | Dano percebido como arbitrário e queda de desempenho | Dar prioridade a antecipações, cortar VFX redundantes e aferir frame time e mixagem no aparelho mais fraco da matriz / arte, áudio e QA |
| Pressa em fechar as três chamas | Desvio do propósito da escolta e retrabalho narrativo | Prototipar caminhos e funções com nomes provisórios. Comparar esforço e ritmo das opções antes de integrar roteiro final / direção e narrativa |

**Estado desta revisão.** A auditoria abrangeu os arquivos do workspace, o histórico local e o GitHub vinculado. Esta entrega contém o desenho de implementação e o plano de teste. A verificação em jogo depende da recuperação ou construção posterior de um executável. A produção visual depende da comparação com as pranchas originais e do recorte proposto no inventário artístico.
