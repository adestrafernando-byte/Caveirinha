# Narrativa e primeira fase de Exu Caveirinha e o Gato — A Travessia

Revisão de narrativa e design de nível orientada pelos perfis `narrative-director` e `level-designer` do Codex Game Studios. Os acontecimentos confirmados vêm da [missão](MISSAO-REVISAO.md). A fase abaixo é um projeto de teste. Nomes de salas, nomes de golpes, falas, medidas e recompensas são propostas.

## Acontecimentos confirmados

- Joana, médium de Caveirinha e dona do Gato, está abatida e pede ajuda diante de uma oferenda. O Gato mia. Caveirinha aparece em espírito, invisível a Joana. Os diálogos usam caixa com retrato, sem dublagem prevista.
- Caveirinha já escoltava a alma de uma garota sem nome. A entrega acontece no final da primeira fase, após o chefe, no portão dourado do cemitério. Um anjo de luz com asas recebe a garota, enquanto a câmera permanece dentro do cemitério. A missão contra a maldição de Joana começa depois dessa entrega.
- O Gato percebe presenças, revela caminhos, espanta espíritos e combate na montaria guerreira. O cemitério tem vibrações celeste, infernal e de limbo. A tradição religiosa que informa o universo e o visual existente dos protagonistas orientam a ambientação.
- As três chamas, o Guardião do Esquecimento e o cruzeiro de retorno aparecem no registro da versão 3. O Quiumba aparece no registro da Alfa 0.4. A função das chamas e as identidades dos adversários dependem da recuperação dos materiais originais e da direção criativa.

## Proposta de arco e diálogos

| Momento | Acontecimento e função | Texto proposto por chave |
| --- | --- | --- |
| `intro` | Abertura junto à oferenda. O Gato reage e percebe Caveirinha. A mudança de enquadramento até a alameda mostra a garota já a caminho, com Caveirinha como escolta. | `intro.joana.01` Joana — Se puder me ouvir… preciso de ajuda. / `intro.caveirinha.01` Caveirinha, ao Gato — Primeiro vamos levá-la ao portão. |
| `escort` | No primeiro descanso, a garota pergunta pelo caminho. O Gato inclina a cabeça para o próximo marco. | `escort.garota.01` Garota — Ainda falta muito? / `escort.caveirinha.01` Caveirinha — O portão fica depois daquele pátio. Eu vou com você. |
| `arena` | O Gato alerta antes da arena. A garota espera no marco de abrigo da antessala. Caveirinha entra e o combate começa após o encerramento da caixa. | `arena.caveirinha.01` Caveirinha — Espera aqui. Eu aviso quando puder passar. |
| `delivery` | Após a derrota do chefe, a garota atravessa o portão dourado e o anjo de luz a recebe. A câmera fixa-se do lado interno. | `delivery.anjo.01` Anjo — Pode vir. Eu recebo você daqui. |
| `joana` | Depois da entrega, o objetivo muda e o Gato olha na direção de onde vieram. A primeira versão jogável encerra neste ponto. | `joana.caveirinha.01` Caveirinha — Agora vamos ver o que está acontecendo com a Joana. |

O arco de Caveirinha nesta fase vai do compromisso assumido à entrega concluída. A garota passa da incerteza a um último passo próprio. Joana abre um segundo arco, de pedido de ajuda a participação ativa na investigação, com papel, causas e desfecho pendentes. O Gato orienta o jogador com postura, olhar, deslocamento e miado. Uns poucos gestos distintos podem transmitir medo, alerta e confiança em jogo, sem novas caixas de texto. Símbolos, oferenda e linguagem ritual dependem da referência autoral recuperada e de revisão cultural antes do polimento. As vibrações descrevem o espaço ficcional e assinalam condições de jogo.

Caixas aguardam avanço ou salto voluntário da cena. O primeiro comando de avançar completa o texto digitado, o seguinte troca a caixa. Botões de diálogo consomem o comando sem iniciar ataque ou salto. O histórico e a opção de repetição da cena podem ficar para expansão. Usar chaves consistentes e verificar que retratos, texto e prompts de controle cabem na área segura em paisagem.

## Fase 01 proposta · Cemitério da Travessia

Meta de 12–18 min na primeira passagem em ritmo normal, incluindo uma incursão lateral curta. Sala introdutória e portão são cenas compactas. Jazigos, Ossário, Pátio e arena ensinam e testam comportamentos distintos, cada um com linha de visão para um marco. Tempos, distâncias e dimensões são hipóteses para o graybox.

```text
[00 Oferenda] → [01 Alameda] ↔ [02 Cruzeiro] ↔ [03 Jazigos] ↔ [04 Ossário]
                                      ↑              ↕              ↕    │
                                    atalho       [S1 Nicho]    [S2 Terraço]
                                      │                                  ↕
                                      └─────────────────────── [05 Pátio das Grades]
                                                                         ↓
                                                                    [06 Arena]
                                                                         ↓
                                                                    [07 Portão]
```

Cada sala normal ocupa de um a três quadros de câmera. Use a altura de salto medida na implementação para definir o graybox. O primeiro desnível deve usar aproximadamente metade do alcance vertical do salto simples e oferecer piso de retorno. O terraço opcional pode usar cerca de 120% do alcance simples e até 75% do duplo depois de medir a física. Degraus e saídas da rota principal deixam margem de pouso de aproximadamente duas larguras do corpo de Caveirinha. Plataformas, zonas de pouso e obstáculos ficam no plano de jogo de alto contraste, enquanto a atmosfera muda nos planos de fundo e nas bordas da cena.

| Sala | Ação e encontro | Guia visual e sonoro | Intensidade alvo |
| --- | --- | --- | --- |
| 00 · Oferenda | Cena curta. Passa o controle a Caveirinha na alameda com a garota já escoltada. | Imagem e enquadramento dependem da arte autoral. Miado antes da manifestação, pausa na trilha antes do corte. | 1/5 |
| 01 · Alameda | Piso de prática, salto curto e um Quiumba candidato, isolado, com espaço de fuga e recuperação. | Lápides espaçadas anunciam o piso útil. Rastejo e pausa sonora precedem o avanço. | 2/5 |
| 02 · Cruzeiro | Primeiro ponto de retorno. Vista do portão ao fundo e grade do futuro atalho em primeiro plano. | Contorno alto, marca de retorno com som curto. | 1/5 |
| 03 · Jazigos | Vibração celeste. O Gato reage à primeira chama junto a uma passagem encoberta. O jogador ativa percepção e revela uma abertura de largura confortável. Nicho S1 opcional. | Silhueta dentro de um arco, luz segmentada e aviso por ícone além da cor. | 2/5 |
| 04 · Ossário | Vibração de limbo. Introdução proposta ao salto duplo em ambiente seguro, seguida de desnível com área de recuperação. Em expansão, Vigia de Fresta aéreo num ponto de pouso largo. | Repetição de saliências marca as alturas. No terraço S2, partículas quebram a linha do piso e o Gato fixa o olhar na pista. | 3/5 |
| 05 · Pátio das Grades | Vibração infernal. Arena curta com até dois Quiumbas. Ataques alternados na primeira versão. Grade destravada por este lado abre retorno ao Cruzeiro. Antes do chefe, uma âncora abriga a garota e um ponto de retomada salva a rota. | Arcos de alvenaria mostram a saída. Metal da grade distingue atalho e portão dourado. Redução de trilha na antessala. | 4/5 → 1/5 |
| 06 · Arena | Guardião candidato. Espaço para esquiva, salto e ataque por ambos os lados. Bordas contínuas, sem buracos e sem perigos simultâneos no primeiro confronto. | Centro legível, chão livre de partículas e música em duas camadas para mudança de fase. | 5/5 |
| 07 · Portão | Aproximação sem combate. A garota atravessa para o anjo. O jogador retoma objetivo somente após o fim da travessia. | Dourado concentrado no contorno e contraluz suave com silhuetas preservadas. Câmera do lado interno. | 1/5 |

### Três chamas e atalhos

| Opção | Comportamento | Efeito na escolta |
| --- | --- | --- |
| A · Marcos de travessia, recomendada para teste | Chama 1 obrigatória e no caminho, perceptível por sinal do Gato. Chama 2 revela o Nicho dos Jazigos, onde uma pista antecipa a leitura da arena. Chama 3 marca a subida do Terraço do Ossário e recompensa com recurso ou memória opcional. O atalho principal do Pátio ao Cruzeiro abre por alavanca no próprio Pátio. | A primeira chama ensina percepção. As duas restantes motivam exploração sem prender a garota a uma coleta completa. |
| B · Três chamas obrigatórias | Cada vibração contém uma âncora curta e todas antecedem a abertura da arena. O mapa precisa indicar a ordem flexível e o estado das três. | Reforça a estrutura tripla da versão 3 e aumenta percurso obrigatório e casos de salvamento. |

A primeira chama pode estar acesa desde a chegada e funcionar como marco que o jogador aprende a perceber. O verbo concreto, revelar, tocar ou acender, segue pendente até verificação das fontes. Em qualquer opção, guardar identificador por chama, abrir o respectivo acesso de forma idempotente e manter diferença de forma, som e cor entre pistas e estados. Testar retorno pela rota principal antes e depois do atalho. Em S1 e S2, a garota espera no último marco seguro e volta a seguir na saída. A recompensa nunca fica a montante de uma queda sem retorno.

### Gato, garota e retomada

- **Percepção.** Na aproximação da pista, cabeça e orelhas apontam para o alvo, há miado breve e ícone contextual dentro do alcance. A ação revela o caminho e registra o estado. A área de ativação inclui chão seguro e fica distante de transições automáticas.
- **Espantar.** Proposta para o primeiro encontro com espírito menor. O Gato arqueia o corpo e abre distância para a garota, com efeito curto e sem dano obrigatório. Prioridade inicial na demonstração contextual. Um comando dedicado e o uso ativo recorrente podem ser comparados quando o multitoque estiver validado.
- **Escolta.** Garota segue por âncoras de sala `aguarda`, `segue`, `abrigo` e `entregue`. Gato usa pontos de acompanhamento e pode alcançar o jogador entre salas. Durante incursão opcional ou combate, a garota espera em posição protegida sem barra de vida no protótipo. Se o jogador se afastar demais, após cruzar uma transição os acompanhantes são reconciliados na primeira âncora legal fora do quadro. Nenhum deles bloqueia passagem física nem sustenta o estado lógico da porta por posição instantânea.
- **Cruzeiro.** Ativação explícita grava o ponto de retorno. Novos desbloqueios, chamas e atalho são gravados ao ocorrer, inclusive no trajeto entre o Cruzeiro e a antessala. A derrota restaura PV, posição e a última âncora legal da escolta, com inimigos comuns restaurados conforme política de checkpoint. Uma derrota na arena reinicia o chefe na fase 1. A vitória fica gravada na retomada da antessala, com possibilidade de repetir a cena final completa se o jogo fechar antes da entrega. O estado da entrega só é gravado quando o plano final conclui ou é voluntariamente pulado. O objetivo de Joana só pode iniciar com a entrega gravada.
- **Montaria guerreira.** Proposta para arena opcional ou fase posterior, num corredor largo com bolsão de entrada e de desmontagem. Confirmar a disponibilidade na campanha com a direção. Testar passagem de colisão, troca de escala, interrupção por dano e desmontagem perto de um portal. A garota espera numa âncora durante a troca.

## Chefes e inimigos

### Primeiro chefe proposto · Guardião do Esquecimento

O nome é candidato recuperado da versão 3. A luta testa a leitura do espaço e de três telegráficos. A tensão vem do controle do caminho até o portão. Definir a origem, aparência definitiva e se o Guardião deve ser destruído, dissipado ou simplesmente ceder a passagem quando as fontes estiverem disponíveis. Uma proposta alternativa é usar um Vigia do Portão autoral como teste e reservar o Guardião para a função que o protótipo original esclarecer. O Guardião dá continuidade a um registro existente, enquanto o Vigia reduz a chance de presumir o papel de um personagem ainda sem fonte primária.

| Padrão | Sinal antecipado | Ação do jogador e resultado | Janela inicial a testar |
| --- | --- | --- | --- |
| Varredura | Desloca o peso, firma o pé e recua o braço de ataque. Arrasto grave crescente. | Defesa perfeita no contato dá stagger breve e abre contra-ataque. Esquiva para fora do arco deixa espaço para ataque em movimento. | Preparação 550–750 ms, golpe em uma passagem, recuperação 500–700 ms. |
| Pancada de fissura | Eleva os braços e imprime uma faixa estreita no piso antes do dano. Som seco no início da preparação. | Salto ou esquiva para fora da faixa. Punir na aterrissagem ou no lado oposto ao impacto. Proteger o tempo de leitura pela silhueta e pela faixa. | Preparação 700–900 ms, fissura atravessa o piso por 250–450 ms, recuperação 600–900 ms. |
| Avanço | Abaixa o tronco, orienta o corpo e raspa o chão. Para de rastrear o alvo antes de sair. | Trocar de lado pelo ar ou esquivar. No fim do avanço, a guarda quebra brevemente e permite sequência curta. | Preparação 450–650 ms, deslocamento de 250–400 ms, recuperação 550–800 ms. |
| Transição de fase | Guarda cai, a aura muda de contorno e entra uma batida extra na trilha. | Espaço para reposicionar e preparar a próxima leitura. Transição sem dano de contato. | Gatilho inicial em cerca de metade da vida, duração 800–1.200 ms. |

Na fase 1, a varredura aparece primeiro e alterna com a pancada. Na fase 2, acrescentar o avanço e permitir uma sequência com dois sinais distintos, mantendo uma pausa segura no final. Cada ataque principal fixa direção antes do deslocamento e desliga a área de dano no fim da ação. A arena deve caber no enquadramento durante preparações críticas. Se o jogador estiver junto à borda, a seleção do próximo ataque precisa permitir saída visível pelo menos para um lado. O chefe resiste a lançamentos e encadeamentos perpétuos. Acertos ainda produzem reação visual breve, defesa perfeita e recuperações previstas permitem contra-ataques. Habilidades e armas bônus encurtam o confronto. A rota principal deve permitir vitória com arsenal básico e sem montaria ou forma espectral.

**Quiumba candidato.** Ameaça terrestre de silhueta baixa. Intercala rastejo e investida com recuo reconhecível. Admite interrupção em preparação leve, lançamento e reação aérea para ensinar a diferença entre oponentes leves e o chefe. **Vigia de Fresta candidato.** Voador para expansão do Ossário. Tenta mergulho na diagonal após pairar e deixa uma janela de aterrissagem para quem ainda evita verticalidade. A primeira implementação pode usar um alvo de treino suspenso no lugar desse segundo conjunto de animações.

### Propostas de chefes para expansão

| Área e chefe de trabalho | Fase inicial | Mudança e contra-jogo | Habilidade enfatizada |
| --- | --- | --- | --- |
| Galerias das Grades · Sentinela das Travas | Um braço longo varre o corredor, precedido de um estalo de pedra. Entre golpes, o corpo expõe o ponto fraco. | Abre a segunda pista e muda de plano após tocar a parede. Indício vem pelo movimento da corrente e pelo relevo do chão. Gancho ambiental na recuperação permite aproximar ou flanquear. | Corrente e reposicionamento. Rota de contorno preserva espaço para punhos e foice. |
| Passarela da Névoa · Vigia do Desnível | Indica a coluna que vai cair ao inclinar o tronco. Plataformas seguras alternam com pousos claramente marcados. | Um segundo ritmo de queda cria brecha maior no fim da série. Rajada alada atravessa a abertura e o salto duplo com rota inferior oferece alternativa. | Asa espectral em uma janela controlada. O chefe continua alcançável sem a forma ativa. |
| Entorno de Joana · Presença da Maldição | Distorce o ambiente e alterna aproximação falsa com avanço real. O Gato reage ao sinal verdadeiro. | O sinal é precedido por pausa de som e gesto do Gato. Alterna entre ameaça no piso e exposição após ataque. | Percepção como pista complementar a animação e som. Identidade, origem e vínculo com Joana pendentes. |

## Progressão e interconexão

A primeira fase ensina um duelo terrestre, depois percepção, travessia vertical, pressão de dois inimigos e leitura de chefe. Salto duplo proposto em 04 transforma um obstáculo recém-visto em oportunidade. Ensinar em duas tentativas sobre piso seguro antes de introduzir combate. O atalho aberto em 05 devolve o jogador a 02 e oferece revisão de 03 e 04 sem refazer toda a rota. O mapa marca passagem revelada, saída ainda fechada, checkpoint e sala visitada por símbolos. A vibração afeta fundo e atmosfera por sala, preservando referências espaciais quando a câmera retorna pelo mesmo trajeto.

Após a entrega, os arredores de Joana podem tornar-se ponto de partida para investigar a maldição. Proposta modular de expansão, com ordem e desbloqueios pendentes:

1. **Galerias das Grades.** A entrada é visível no retorno ao Cruzeiro e tem sinal de acesso compatível com corrente. Um ramal praticável usa a corrente em controle de distância. Só usar travessia de âncora se o sistema estiver aprovado. Após completar a galeria, uma saída lateral reaproxima o jogador do Ossário.
2. **Passarela da Névoa.** Pousos largos ensinam impulso e planeio espectrais em zona recuperável. Um salto incompleto leva a uma varanda de retorno. Qualquer percurso obrigatório exige ativação garantida no marco, alternativa acessível ou habilidade permanente. Manter o potencial de mobilidade da forma sob verificação para evitar atravessar gatilhos por fora do mapa.
3. **Corredor da montaria.** Rota entre o Pátio e um ponto de investigação, com área para montar e desmontar, curvas legíveis e abertura para duelo. Atalho aberto do lado distante mantém retorno a pé.
4. **Entorno de Joana.** Cada pista acessível retorna a pontos familiares e permite investigação em ordem flexível. A causa, a resolução, a participação de Joana e o desfecho da garota ficam com a direção criativa.

O desenho interconectado e os atalhos usam o princípio de releitura de um espaço familiar presente em Castlevania. As pausas deliberadas de ataque e o contraste de silhuetas buscam a legibilidade de Blasphemous. Cenários, personagens, símbolos, textos, progressão e encontros partem de A Travessia.

## Critérios de validação de nível e narrativa

| Caso planejado | Evidência esperada |
| --- | --- |
| Passagem crítica sem segredos | Uma partida começa em 00, avança até 07 sem S1/S2, vence com arsenal básico, entrega a garota com câmera dentro do cemitério e inicia objetivo de Joana. |
| Leitura de caminho | Em primeiro contato, jogadores identificam placa ou marco do Cruzeiro, ponto de percepção e saída do Pátio sem ajuda do moderador. Registrar tempo sem progresso e ponto em que perderam a rota. |
| Momento do salto duplo | Jogadores alcançam o passeio de treino e completam a travessia. Cair repõe no mesmo espaço seguro. Medir repetição, toque simultâneo e perdas de contato. |
| Laço de atalho e desvios | Atalho abre pelo Pátio, retorna ao Cruzeiro e mantém estado depois de derrota ou recarga. Nicho e Terraço aceitam ida e volta e reposicionam a garota numa âncora legal. |
| Entrada, derrota e vitória no chefe | Falhar na fase 2 reinicia ataque e arena da fase 1. Voltar após vitória conserva a passagem acessível. Testar reabertura antes de entrar na arena, no meio do diálogo e durante a cena do Portão. |
| Sinais em telas pequenas | Testar fase 1 e 2 sem som e com simulação de contraste reduzido. Cada decisão de salto, esquiva e defesa perfeita tem sinal distinguível. Capturar preparações nas duas orientações do chefe. |
| Ordem narrativa | Joana pede ajuda, o Gato reage, Caveirinha aparece invisível a ela e a garota já está sob escolta. Somente após a entrega o jogo apresenta a investigação da maldição. |

**Pendências para a próxima revisão** — recuperar as fontes primárias e conferir chefe e três chamas, escolher a opção de progressão, validar representações e linha autoral, medir alcance real de salto e esquiva, revisar o escopo dos recursos de Gato e verificar todos os gatilhos e checkpoints em uma build. A matriz acima registra testes planejados.
