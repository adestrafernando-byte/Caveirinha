# Combate e movimentação

Revisão de design de 04/12/2026 · Exu Caveirinha e o Gato — A Travessia.

**Confirmado.** Foice original, daga (punhal), corrente, punhos, garras, Gato com funções de percepção e combate na montaria guerreira, transformação com asas e foice espectral, a mais poderosa das foices. O desenho dos protagonistas e da foice depende das referências originais. A descrição da alfa 0.4 na missão registra combo triplo de foice, punhal espiritual, pulo duplo, defesa perfeita e Quiumba. O estágio de implementação desses recursos ainda depende da recuperação do protótipo.

**Proposto.** O modelo abaixo permite ler a intenção inimiga, responder, ganhar posição e converter a abertura em uma cadeia curta no solo ou no ar. O recorte inicial prioriza foice, daga, defesa e evasão, com o Gato ensinando percepção. Castlevania orienta a leitura da distância e a exploração que reaproveita espaços. Blasphemous orienta o peso da recuperação, a clareza da silhueta e a pontuação do impacto. As poses, formas, nomes, efeitos e trilhas serão criados para o universo Blue Wolf.

**Pendente.** Validar a origem e o visual do arsenal secundário, a ordem de aquisição, o papel e a estreia da montaria e da forma espectral, o modelo de recurso e a escolha dos parâmetros após testes. Todos os números deste documento são propostas de calibração. Consulte a [missão original](MISSAO-REVISAO.md).

## Escopo e ensino

P0 cobre a primeira fase. A Alameda ensina distância, defesa e retorno ao neutro com o Quiumba candidato, em um encontro com rota de saída. A trilha do Gato permite introduzir a daga depois da foice. No Ossário, o salto duplo resolve primeiro um obstáculo sem pressão e depois aparece junto à sequência aérea curta. O atalho do Pátio dá uma rota de retorno pelo espaço já aprendido. Na arena do candidato Guardião do Esquecimento, foice e daga disputam a mesma abertura a distâncias diferentes. Usar uma varredura defensável, um avanço anunciado e uma fissura evitável pelo salto ou esquiva para recapitular as respostas. O chefe mantém o chão quando recebe um elevador e só sofre atordoamento breve nas janelas previstas. Toda abertura obrigatória aceita o kit P0 básico.

P1 acrescenta o laboratório espectral isolado, com as entradas e saídas ensaiadas fora da progressão da primeira fase. A esquiva aérea m-06, o ataque carregado f-08 e a variante de corrida f-09 são candidatos a teste P1 se houver atrito de controles ou custo de animação elevado. P2 amplia o arsenal com corrente, punhos, garras, montaria e finalizações. Os nomes e a ordem dos locais são propostas de revisão.

## Entrada e regras de combate

| Ação | Teclado de referência | Toque de referência |
| --- | --- | --- |
| Mover e indicar direção | Setas | Direcional horizontal e modificador vertical opcional. Testar a alternativa por intenção contextual para elevar e mergulhar |
| Saltar e saltar novamente | Espaço | Botão de salto |
| Atacar ou encadear | J | Botão de ataque. Pressionar executa a entrada prevista pela arma |
| Carregar, quando habilitado | K + segurar J ou ação remapeada | Segurar ataque durante guarda ou ação separada configurável |
| Guarda e defesa perfeita | K | Botão de guarda, separado da esquiva |
| Esquivar | L | Botão de esquiva |
| Trocar arma equipada | Q | Botão de troca entre dois espaços equipados. Menu em local seguro permite compor os espaços |
| Interagir ou chamar atenção do Gato | E | Botão contextual com ícone e verbo curto |
| Acionar forma espectral | R | Controle contextual dedicado disponível quando a forma estiver habilitada |

Comparar as duas opções de carregado para evitar latência em ataques leves. Na variante com guarda, começar a preparar ao pressionar ataque enquanto guarda está estável. O protótipo de toque usa regiões estáveis, com ponto de ativação de pelo menos 44 × 44 CSS px como partida, espaçamento e bordas seguras. Cada dedo tem papel independente até soltar ou cancelar. Testar movimento + salto + ataque no mesmo instante, inclusive ao arrastar o dedo para fora da região. Pausa, perda de foco e cancelamento do ponteiro limpam estados pressionados. Ajustar tamanho, posição, opacidade e lado dos botões. Oferecer alternativa direcional de elevação por botão configurável se o toque vertical impedir cadeias.

O buffer guarda uma próxima ação compatível por 5–7 ticks, com prioridade para o último comando válido. Entradas diretas disparam no mesmo tick elegível. A esquiva e a defesa entram do neutro ou das janelas explícitas, e a direção de um ataque se fixa ao entrar na preparação. Em um mesmo tick, resolver estado forçado e dano ambiental, defesa/esquiva já elegíveis, golpe e próximo comando. A esquiva só protege contra os contatos marcados como evitáveis. A câmera mantém jogador, alvo e telegráficos no enquadramento e preserva horizonte durante salto ou mergulho.

Guarda frontal absorve parte do dano e recebe impacto maior fora da janela perfeita. Uma defesa perfeita em contato marcado permite um contra por até 12 ticks após recuperar a postura, com faísca concentrada e toque seco. Investidas marcadas com carga grave e forma angular exigem saída da área. A recuperação de guarda falha deve aparecer no corpo antes do golpe seguinte. Para toque, testar janela perfeita de 5 e de 7 ticks sem mudar a antecipação inimiga.

Cada golpe ativo tem uma lista de alvos já atingidos. Variações multi-hit declaram pulsos separados. Contato testa colisão do cenário e caixa vulnerável do inimigo, com varredura para deslocamentos rápidos. Caixas de ataque seguem dados do golpe e o alcance visível, e caixas vulneráveis respeitam postura do personagem. Cada arma pode interromper preparação leve. Armadura e chefes acumulam quebra de postura em estados vulneráveis. Uma elevação exige alvo leve, postura quebrada ou propriedade específica. Limitar a dois contatos aéreos de sustentação por alvo antes de queda forçada, com contagem reiniciada após pouso. Pulo extra e esquiva aérea recarregam apenas em chão firme. Dano derruba o protagonista para uma posição válida antes de destruir ou substituir seu estado.

## Matriz de balanceamento

`H` é a altura lógica do protagonista base. Alcance mede da origem do personagem ao extremo ativo. Dano base relativo `1,0` corresponde ao primeiro golpe da foice. Multiplicadores, metas de progressão e capacidade ainda serão aferidos.

| Arma | Alcance relativo | Preparação típica | Dano relativo indicativo | Risco e custo | Utilidade | Progressão proposta |
| --- | --- | --- | --- | --- | --- | --- |
| Foice | 1,3–1,9 H | 8–15 ticks | 1,0 comum / 1,45 terminal | Recuperação longa nos pesados, exposição atrás durante o golpe | Arco amplo, iniciar sequência, elevar | Kit inicial, liberar carregado ou extensão por domínio |
| Daga | 0,6–0,95 H | 4–7 ticks | 0,55 comum / 0,9 contra | Exige entrar no alcance adversário, baixa quebra de postura | Precisão, punição curta, continuidade aérea | Introdução após primeira patrulha ou em trilha curta ligada ao Gato |
| Corrente | 0,8–2,4 H | 9–14 ticks | 0,7 comum / 1,0 retorno | Extensão deixa flancos expostos, puxão falha atrás de barreira e contra pesado | Controlar espaço, puxar leve, varrer alto | Região posterior, tutorial de distância e âncoras explicitamente identificadas |
| Punhos | 0,45–0,75 H | 4–8 ticks | 0,45 comum / 1,15 carregado | Exposição de contato, compromisso longo no carregado | Pressão curta, quebra de postura e contra | Treino posterior com inimigo de guarda, reforço pela prática |
| Garras | 0,55–0,9 H | 5–8 ticks | 0,55 comum / 0,95 mergulho | Atacar ao cruzar pode levar a pouso comprometido | Sequência diagonal, expulsar pequeno inimigo aéreo, retomar posição | Encontro posterior que ensina alvos aéreos e trajeto seguro |
| Foice espectral | 1,55–2,1 H | 7–12 ticks | 1,35–1,8 | Limitada por recurso, recuperação de retorno e janela de saída | Maior potência de foice, arco duplo legível, pressão aérea | Teste isolado de laboratório. Desbloqueio na campanha pendente |

Compare tempo de resolução, dano recebido e variedade de rotas por arma em alvo curto, corredor, grupo leve e janela de chefe. Como hipótese de saúde do sistema, foice lidera contra grupos, daga aproveita brechas curtas, corrente controla distância, punhos quebra postura próxima e garras facilitam saída diagonal. Cada estilo precisa de pelo menos um encontro em que trocar de arma resulte em vantagem percebida sem exigir a troca para progredir.

## Como ler as matrizes

Contagens em ticks de simulação a 60 Hz. P/A/R representam preparação, contato ativo ou fase útil, e recuperação. A notação `8/4/11` soma 23 ticks, cerca de 383 ms. `R 4–8` indica o quarto ao oitavo tick da recuperação, por ordem a partir de 1. Pausas de impacto de 2 a 4 ticks congelam a pose dos envolvidos e mantêm observação de entrada. O efeito visual ou som de contato só toca após validação. Movimentos contínuos preservam suas fases até uma entrada ou colisão. As poses são pontos de desenho e podem ser sustentadas por vários ticks. Quantidade e celagem final dependem da auditoria artística.

Contatos usam as referências **frente**, **alto**, **baixo**, **círculo próximo** e **trajeto**. O alcance lateral é estimado em relação a H. QA usa alvos em borda interna e externa de cada área, vírgulas decimais indicam medidas.

## Locomoção, transições e defesa

| ID e movimento | Poses-chave | P/A/R | Entrada ou saída | Área / reação | Efeito e áudio | Critério de teste |
| --- | --- | --- | --- | --- | --- | --- |
| m-01 repouso, arrancada, corrida, freio | Respiração, inclinação, extensão alternada, pé de apoio firme, peso volta | 4/contínua/4–6 | Direção invertida em qualquer fase. Ataque a partir da corrida | Pé e tronco colidem com chão e paredes | Poeira contida, passada com superfície | Partida e reversão previsíveis. Pé alinhado e sem deriva parado |
| m-02 salto variável e pouso | Compressão, extensão, ápice, queda, absorção | 3/variável/4 | Buffer de 6 ticks antes de pousar, tolerância de 5 ticks após borda. Soltar reduz impulso ascendente | Corpo. Pouso firme rearma os recursos aéreos | Poeira curta, passo de pouso | Medir alturas mínima/máxima, salto na borda e colisão com teto |
| m-03 pulo duplo | Recolher pernas, cambalhota em silhueta, reabrir, retomar queda | 2/4/4 com voo restante | Segundo toque em salto. Ataque após a expansão | Corpo. Um uso até chão firme | Halo curto e nota ascendente | Acionamento com direção simultânea. Teto quita impulso sem restaurar uso |
| m-04 esquiva em cambalhota | Abaixar, giro compacto, apoio, erguer | 3/7/12 | Do neutro ou cancelamento. Reentrar após R9 se tiver espaço | Trajeto de 0,9–1,2 H. Invulnerabilidade em A2–A6, paredes e chão sólidos | Faixa baixa, tecido, passo final | Entrar e sair de ataque pelos ticks-limite. Repetição não atravessa parede |
| m-05 guarda e defesa perfeita | Erguer, aparar, manter, rebater, restaurar posição | 2/contínua/8 | A1–A5 janela perfeita. Contra dentro dos 12 ticks seguintes à recuperação perfeita | Frente, reação ligeira em perfeita e recuo em guarda comum | Contorno de lâmina ou mão conforme arma, ataque aparado com estalo | Testar contato por trás, múltiplos contatos e janela perfeita |
| m-06 esquiva aérea curta | Recolher, extensão horizontal, girar para queda | 3/5/10 | Uma por salto, do neutro aéreo ou pela janela de cancelamento de f-05 ou c-03 | Trajeto de 0,75 H, proteção A2–A4. Colide com plataformas sólidas | Rastro curto, tecido | Sem renovar por ataque ou toque na parede |
| m-07 troca em neutro e em cadeia | Tirar arma da linha, nova mão no ponto de empunhadura, retomar base | 2/3/4 | Neutro ou R de acerto explicitada. Só uma troca com golpe em cadeia aérea | Sem área na troca neutra. A entrada seguinte usa a nova arma | Som de empunhadura específico e brilho curto | Acionar em ambos os sentidos. Arma muda uma vez e casa com o sprite |
| m-08 sofrer dano e retomar | Proteger tronco, deslocar, firmar, erguer | 0/6/12 | Interrompe ataque comum. Após dano, 24 ticks iniciais de proteção, calibráveis | Corpo, recuo limitado pelo cenário | Contorno e som de dano, opção de reduzir flash | Sem atravessar colisão, acumular stun ou perder controle após cair |
| m-09 cair e voltar ao cruzeiro | Queda, sumiço no limite, recomposição | 0/variável/12 | Recuperação em estado sem entradas, depois libera controle e limpa fila | Respawn em âncora segura | Som sutil de dissolução e retorno | Verificar posição, direção, câmera e comandos presos no retorno |

Ponto de partida para movimento em unidades relativas à tela lógica. Corrida atinge 5–6 H/s em 5–7 ticks. Calibrar impulso e gravidade para altura de salto cheio de 1,2–1,5 H e tempo até o ápice de 14–18 ticks. Mirar no segundo salto ganho máximo adicional de 0,65–0,95 H. Definir salas com blocos e colisões testáveis antes de fixar aberturas e distâncias. A aterrissagem de um golpe aéreo direcionado entra em sua recuperação própria, preservando o compromisso visual. Uma queda normal em plataformas de mão única mantém a direção de entrada e distingue comando de descer.

## Foice original

| ID e ação | Poses-chave | P/A/R | Janela de entrada ou cancelamento | Área / reação adversária | Efeito e áudio | Critério de teste |
| --- | --- | --- | --- | --- | --- | --- |
| f-01 arco de entrada | Armar atrás, varrer frente, segurar fim de arco | 8/4/11 | R3–9 para f-02 ou f-04. R6–10 para troca em acerto | Frente a 1,5 H e até cintura, atordoamento curto | Silhueta do cabo e arco fino, corte com ataque breve | A lâmina visível casa com os limites da caixa e registra um contato |
| f-02 retorno | Cruzar cabo, cortar em subida baixa, firmar pé | 7/4/10 | R3–8 para f-03 ou f-04. R6–9 esquiva | Frente a 1,55 H, empurra leve | Risco menor que o primeiro, arrasto de tecido | Erro de distância preserva recuperação prevista |
| f-03 arco terminal | Baixar base, girar, extensão ampla, travar | 13/5/18 | R12–17 esquiva em acerto. Entrada bufferizada após recuperação | Frente e baixo a 1,9 H, recuo médio e quebra de postura | Arco largo com extremidade legível e impacto grave | Confirmação só após contato. Dorso exposto durante giro |
| f-04 elevador | Abaixa arma, conduz arco acima, sobe junto se saltar | 10/4/12 | Salto de perseguição confirmado em R2–7 | Frente e alto até 1,4 H, eleva leve elegível | Risco vertical, subida sonora coincidindo com reação | Alvo blindado mantém chão e continua recebendo dano elegível |
| f-05 corte aéreo | Recolher, estender em diagonal, reequilibrar | 7/4/12 | R4–8 para f-06, R6–8 para m-06 ou troca em acerto | Frente a 1,45 H, breve suspensão do leve uma vez | Faixa diagonal, golpe leve no ar | Testar limite de sustentação e pouso durante recuperação |
| f-06 mergulho | Foice acima, queda inclinada, firmar baixo | 9/até 16/16 | Ataque com direção para baixo no ar ou continuação de f-05. Ao pousar entra em R. Cancela somente por dano | Trajeto + arco baixo até 1,1 H, queda forçada do leve | Rastro descendente e som no piso ou no alvo | Testar degrau, borda e pouso simultâneo com a colisão inimiga |
| f-07 contra de foice | Recua o cabo, gira o pomo à frente, varre | 6/4/12 | Janela de contra após m-05 perfeita | Frente a 1,4 H, quebra de postura incrementada | Reflexo no cruzamento e estalo metálico | Indisponível após bloqueio comum. Perfeita dispara um contra |
| f-08 carregado | Afirmar pés, tensionar tronco, desferir, recuperar | 18–35/5/20 | Soltar após 18 ticks para versão carregada. Interrompível na preparação | Frente a 1,85 H, quebra maior. Sem puxar alvo | Tensão curta e impacto grave de baixa reverberação | Soltar cedo cancela sem atacar. Soltar no limiar dispara uma vez |
| f-09 avanço e corte | Passo estendido, corta da corrida, trava pé da frente | 9/4/13 | Ataque a partir da corrida estável. R6–10 para f-02 em acerto | Trajeto limitado e frente a 1,45 H, pequeno recuo | Passo forte e assobio frontal | Variação previsível após corrida. Parede limita avanço |

Rotas de ensaio. `f-01 → f-02 → f-03` troca segurança por alcance. `f-01 → f-04 → salto → f-05 → f-06` sobe, lê a queda e compromete o pouso. `f-09 → f-02 → esquiva` testa saída contra patrulha na retaguarda. `m-05 perfeita → f-07` ensina punição sem depender de sequência longa.

## Daga, corrente, punhos e garras

| ID e ação | Poses-chave | P/A/R | Janela de entrada ou cancelamento | Área / reação adversária | Efeito e áudio | Critério de teste |
| --- | --- | --- | --- | --- | --- | --- |
| d-01 estocada | Guarda baixa, avanço de ombro, recolhe | 4/3/8 | R2–7 para d-02, R4–7 esquiva | Frente estreita a 0,8 H, recuo mínimo | Traço curto e tinido contido | Encaixa em brecha curta de chefe sem ampliar a caixa |
| d-02 corte de volta | Pulso cruza peito, corte invertido, resguarda | 5/3/10 | R3–8 para salto ou esquiva. R6–9 troca em acerto | Frente a 0,75 H, atordoamento curto | Risco invertido e raspagem | Alternar d-01/d-02 não gera atordoamento indefinido |
| d-03 precisão aérea | Dobra o joelho, estende braço, retorna ao eixo | 5/3/8 | R3–6 troca em acerto após m-07 disponível | Frente a 0,85 H, sustentação leve | Estalo agudo curto | Diferenciar caixa da foice aérea com mesmo posicionamento |
| d-04 entrada de troca | Guardar anterior, projeta daga com passo, recupera | 6/3/9 | Em troca confirmada de solo. R4–8 para d-02 | Frente a 0,95 H, recuo curto | Clique de empunhadura seguido por corte | Só inicia com equipamento válido e contato confirmado na origem |
| d-05 contra e reposição | Desvia pulso, estoca, pé volta em diagonal | 4/3/8 | Após m-05 perfeita | Frente estreita a 0,8 H, interrupção. Recuo próprio leve | Toque seco com dois timbres | Animar passo sem atravessar alvos e obstáculos |
| c-01 extensão | Ancora pé, desenrola, tensa ponta, recolhe | 11/5/14 | R5–10 para c-02, R10–13 esquiva | Faixa a 2,4 H, reação forte na ponta | Segmentos espaçados e chocalho breve | Checar ponta e contato bloqueado por cenário |
| c-02 retorno e puxão | Mudança de apoio, arrebanha para si, segura | 10/4/14 | R5–10 troca em acerto | Trajeto frente de 0,8–2,1 H, traz leve para distância segura | Linha tensionada e elo de retorno | Puxão para antes de parede e mantém separação dos corpos |
| c-03 varrida aérea | Agrupa corrente, abre arco descendente, recolhe | 12/4/13 | R6–10 para esquiva aérea, sem renovar impulso | Frente e baixo a 1,8 H, queda do leve | Arco segmentado, corrente em movimento | A ponta mantém a leitura sem flash grande |
| c-04 contra de corrente | Ampara, traciona, libera e recolhe | 9/4/14 | Após m-05 perfeita | Frente até 1,7 H, força postura. Sem puxar chefe | Trava breve e elos tensos | Leve reposiciona, chefe perde postura só no estado elegível |
| p-01 direto | Fechar guarda, estender ombro, recolher cotovelo | 4/3/7 | R2–6 para p-02 | Frente a 0,65 H, interrupção leve | Contorno do punho e baque seco | A briga próxima preserva leitura de ambos os corpos |
| p-02 gancho de postura | Giro curto de tronco, cotovelo alto, trava base | 8/3/10 | R3–7 salto em acerto, R6–9 troca | Frente e alto a 0,75 H, eleva leve já desequilibrado | Faixa curta ascendente e impacto grave | Elevação pede desequilíbrio, sem elevar alvo firme |
| p-03 golpe aéreo | Junta braços, extensão frontal curta, retorna ao eixo | 6/3/9 | R4–8 para troca aérea em acerto | Frente a 0,65 H, sustentação leve | Rastro discreto e baque | Trajetória de pouso permanece previsível ao errar |
| p-04 cruzado carregado | Guarda fecha, quadril gira, braço atravessa, corpo retorna | 19–30/4/18 | Soltar após 19 ticks. A preparação pode receber interrupção | Frente a 0,75 H e forte quebra de postura | Tensão no tecido, som grave no contato | Verificar cancelamento antecipado e quebra apenas em contato |
| p-05 contra curto | Bloqueia, soca de baixo, recua o ombro | 5/3/10 | Após m-05 perfeita | Frente a 0,7 H, quebra de postura alta | Sopro de tecido seguido por impacto seco | Mesma janela de contra que outras armas, com caixa menor |
| g-01 rasgo ascendente | Dedos abertos, ombro sobe, mão cruza rosto | 5/3/8 | R2–7 para g-02 ou m-02 | Diagonal alta até 0,85 H, reage com inclinação | Três marcas finas e som de rasgo | Silhueta da mão aberta distingue garras de p-01 |
| g-02 rasgo cruzado | Segunda mão baixa, cruza com rotação leve, abre espaço | 7/4/9 | R3–8 esquiva. R5–8 troca em acerto | Frente a 0,9 H, desvio curto | Linhas cruzadas e atrito curto | Checar saída de alvo quando atinge canto |
| g-03 mergulho em gancho | Mãos à frente, corta em diagonal, apoia um joelho ao cair | 7/até 12/11 | Em salto. No pouso preserva recuperação | Trajeto diagonal e baixo a 0,8 H, força queda leve | Linhas descendentes e som de pouso | Checar contato vertical com platô e alvo baixo |
| g-04 corte aéreo lateral | Abre dedos, projeta ao lado, recua braços | 5/3/9 | R4–7 para g-03 após contato | Frente a 0,8 H, expulsa leve em diagonal | Traço curto em leque | Avanço leve no corpo sem renovar recurso aéreo |
| g-05 contra pelas laterais | Guarda abre para fora, duas mãos fecham no centro, volta | 5/4/11 | Após m-05 perfeita | Círculo frontal a 0,75 H, desvia leve | Duas linhas convergem e estalo breve | Registra um toque por alvo e mantém guarda traseira exposta |

Rotas de ensaio por arma.

- **Daga.** `d-01 → d-02 → esquiva` permanece curta. `d-02 → salto → d-03` acompanha alvo em elevação baixa. `f-01 → troca → d-04 → d-02` aproxima após abertura ampla.
- **Corrente.** `c-01 → c-02 → troca para d-04` converte alcance em aproximação. `salto → c-03 → esquiva aérea` protege o pouso de alvos baixos.
- **Punhos.** `p-01 → p-02 → salto → p-03` exige postura quebrada para perseguição. `perfeita → p-05 → p-04` só funciona quando a abertura restante cobre a preparação.
- **Garras.** `g-01 → g-02 → esquiva` abre saída lateral. `salto → g-04 → g-03` converte deslocamento em queda, com compromisso no piso.
- **Trocas.** A saída em acerto de cada arma usa m-07. Entrar em foice usa f-01, em daga usa d-04 no solo, corrente usa c-01, punhos usa p-01 e garras usa g-01. No ar entrar na ação aérea correspondente. Um acerto de arma nova pode renovar a cadeia terrestre dentro da tolerância do alvo, porém não recupera a cota de sustentação aérea. Em erro, a recuperação plena preserva o risco de cada arma.

## Gato, montaria e reações

| ID e ação | Poses-chave | P/A/R | Entrada ou saída | Área / reação | Efeito e áudio | Critério de teste |
| --- | --- | --- | --- | --- | --- | --- |
| t-01 acompanhar | Alertar, caminhar, trotar, apoiar as quatro patas, repousar | 5/contínua/5 | Autônomo fora dos eventos de percepção | Corpo segue posição-alvo e espera em desníveis | Passos leves, som baixo sem conflito com alerta | Acompanha pelo atalho e reaparece em posição segura fora do foco |
| t-02 percepção e revelação | Orelha gira, encara a direção, dá um passo, aponta | 9/20/12 | Proximidade habilita, ação contextual confirma revelação | Raio curto indicado no cenário, revela trilha por forma e brilho | Miado curto com ícone de direção | Repetição não recarrega itens. Recurso funciona com áudio desligado |
| t-03 espantar | Recolhe tronco, arqueia dorso, sibila, relaxa | 8/6/15 | Contexto de espírito leve. Disponibilidade indicada por pose | Semicírculo frontal, repele leve, abre espaço de passagem | Onda baixa irregular e silvo | Confirma repelir inimigos elegíveis, sem prender chefe ou bloquear saída |
| mt-01 montar | Gato se firma, Caveirinha sobe, sela ou apoio acomoda a pose | 10/8/12 | Parado em área com espaço. Dano antes de A cancela | Volume recalculado após apoio, sem ataque | Passo firme e motivo curto em dois tempos | Apontar para parede ou teto baixo mantém a dupla segura |
| mt-02 corrida e salto | Passos longos, compressão, extensão, patas dianteiras tocam | 6/variável/9 | Acelera ou salta no chão. Air control limitado | Volume maior e trajetória monte, sem dano de colisão | Passadas graves e poeira baixa | Verificar câmera, inclinação e bloqueio em corredores estreitos |
| mt-03 ataque conjunto | Gato baixa dianteira, Caveirinha estende foice, ambos recuperam | 10/5/14 | Montado. R6–10 para mt-04 em acerto | Frente a 1,65 H, recuo de alvo leve | Passo e arco em dois tempos | O ponto de arma acompanha a mão e o ataque lidera a montaria |
| mt-04 salto conjunto e corte | Gato recolhe patas, Caveirinha corta alto, ambos pousam | 11/4/15 | Do salto montado ou de mt-03 em acerto no contexto | Frente e alto a 1,3 H, expulsa alvo leve do ar | Rastro único para manter a dupla legível | Checar altura, direção e contato durante pouso |
| mt-05 desmontar | Segura apoio, gira pernas, pousa, Gato firma | 8/6/9 | Solo e destino de pouso livre. Atalho apertado habilita estado | Colisão muda quando pés tocam superfície | Tecido e duas pisadas distintas | Transição interrompida deixa personagens em poses e lugares válidos |
| q-01 Quiumba em alerta e ataque | Busca, contrai tronco, prepara avanço, estende, retrai | 22–30/5/18 | Após alerta, ataque simples durante abertura frontal | Frente a 0,75 H, causa dano de contato elegível | Silhueta contrai e som áspero antes do avanço | Antecipação legível em tela pequena e jogador habilitado para responder |
| q-02 Quiumba em dano, suspensão e derrota | Recuo curto, arco de suspensão, queda, dissolução | 0/7–18/8 | Escolher reação pela classe de impacto e estado | Das caixas normais à suspensão/queda. Derrota libera rota | Contorno breve, trilha de queda e som seco de dissolução | Atordoamento e derrota idempotentes. Dois atacantes não duplicam recompensa |

O personagem montado continua usando comando de ataque e salto existentes. Prototipar montagem em uma arena própria posterior e guardar a transformação espectral para o estado a pé. O Gato retorna ao papel de companheiro durante a saída. Se solução de espaço seguro falhar, conservar estado atual e tornar a interação indisponível até um local válido.

## Transformação com asas e foice espectral

Proposta de laboratório. Medidor de 100 unidades, preenchido por ações confirmadas de combate. Hipóteses iniciais `+8` por defesa perfeita e até `+10` por cadeia com dois tipos de ação diferentes. Alvo de treino ou objetivo local pode fornecer carga por script. Acertos repetidos contra um mesmo alvo têm teto por encontro e as ações espectrais não realimentam o medidor. Ativar com pelo menos 60 gasta 20 quando as asas abrem e começa a drenar 8–10 por segundo. Dano que interrompa o despertar antes da abertura deixa o medidor intacto. Com carga cheia, a forma dura cerca de 8–10 segundos sem impulsos. Cada impulso custa 10 e há uma permissão por permanência aérea. Testar primeiro em arena de laboratório, com retorno ao ponto de entrada. Uso em rotas da campanha depende de validação narrativa e de topologia.

Ao abrir as asas, o personagem mantém vulnerabilidade e a transformação impede troca de arma. O impulso reduz distância vertical e pode iniciar planagem de descida curta. Voo livre segue pendente. Asas e trilha são camadas independentes sobre o corpo, com a hurtbox do tronco estável. Quando o medidor termina, concluir o contato já ativo, impedir novas ações espectrais e iniciar saída dentro de uma recuperação limitada. Dano pode forçar queda durante ativação ou saída. Garantir a restituição do equipamento anterior, bloquear novo impulso durante saída e testar retorno na borda de plataformas, em tetos e durante pouso. Transições de montaria ou checkpoint guardam o equipamento anterior sem reativar a forma por conta própria.

| ID e ação | Poses-chave | P/A/R | Entrada ou saída | Área / reação | Efeito e áudio | Critério de teste |
| --- | --- | --- | --- | --- | --- | --- |
| e-01 despertar | Folga no joelho, primeiros contornos, asas abertas, foice espectral firma | 12/7/8 | Neutro a pé, recurso suficiente. Implantar entrada aérea opcional depois | Corpo estável. Sem ataque automático | Borda de plumas claras e motivo grave ascendente | Colisão do corpo preservada. Interrupção tem regra de custo repetível |
| e-02 impulso alado | Asas recolhem, batida única, corpo em diagonal, acomoda braços | 4/7/10 | Um por permanência aérea, medidor suficiente. R4–8 para e-03 ou e-05 | Trajeto inclinado, sem atravessar barreiras | Sombra curta em leque e batida única | Medir altura máxima e excluir acesso precoce a portas de habilidade |
| e-03 planagem e pouso | Asas abertas, queda estabilizada, pés se firmam no pouso, asas recolhem parcialmente | 3/até 38/8 | Manter salto após impulso, soltar encerra. Ataque elegível encerra planagem | Corpo e queda suavizada, sem contato ofensivo | Som de vento com intensidade baixa | Atravessar vão projetado só durante a janela, soltar em queda preserva controle |
| e-04 corte espectral no solo | Apoio amplo, fio aparece, arco duplo, baixa lâmina | 9/5/14 | R5–10 para salto em acerto, R9–13 para esquiva | Frente e alto a 2,1 H. Um acerto e quebra forte | Contorno luminoso em dois traços, pulso grave único | Traços duplos não duplicam dano nem escondem perigo de chão |
| e-05 arco espectral aéreo | Asas em V, corte frontal amplo, asas retraem para retomar queda | 7/4/11 | R4–8 para e-06 em acerto | Frente a 1,85 H, sustenta uma vez | Arco bifurcado e impacto cristalino curto | Respeita limite aéreo comum. Forma não amplia hurtbox por asa |
| e-06 mergulho espectral | Recolhe as asas, aponta foice abaixo, cai, abre silhueta no piso | 10/até 15/18 | Aéreo da forma. Pouso encerra A | Trajeto e fronte baixa a 1,55 H, forte recuo | Fio descendente e onda baixa que revela o piso | Drenagem no contato conclui golpe uma vez e inicia saída |
| e-07 retorno | Asas recolhem, dissolve fio, recupera arma original equipada | 5/5/10 | Recurso vazio, expiração ou comando opcional. Contato ativo encerra antes | Corpo permanece estável. Em ar volta à queda normal | Trilha curta de plumas, motivo sonoro em queda | Ao trocar sala ou morrer durante saída, restaurar estado persistido de forma consistente |

Rota de laboratório `e-01 → e-04 → salto → e-02 → e-05 → e-06 → e-07`. Ensaiar essa rota e uma travessia sem inimigos para medir a distância real de planagem. O efeito precisa deixar livre o telegráfico do chefe em sobreposição no celular.

## Finalizações e QA de combate

Finalizações ficam em protótipo posterior. Hipótese `x-01`. Um inimigo leve isolado, quando recebe um golpe terminal, entra por até 24 ticks em postura de rendição indicada na silhueta. Nesse estado, aceita comando contextual. Poses por família de arma: firmar empunhadura ou mãos, concluir em um movimento de silhueta, voltar ao neutro. Propor `8/4/14`, com contato à frente até 0,8 H apenas no alvo elegível. A derrota produz dissolução própria do espírito, com confirmação curta e enquadramento contínuo. Um ataque de outro alvo pode interromper a preparação. Ao vencer a janela, a derrota e a recompensa ocorrem pela regra normal. Testar duplicação de recompensa, colisão com o segundo inimigo e acessibilidade do comando em toque.

| Caso planejado | Execução | Aprovação |
| --- | --- | --- |
| Cadência e comandos | Registrar tick do toque, entrada em buffer, início, contato, fim e próximo golpe. Testar dentro e um tick fora de cada janela | Mesmo resultado para mesma ordem de entradas a 30 e 60 FPS de renderização |
| Pontes acrobáticas | Completar as rotas de cada arma, acertar fora de eixo, trocar no ar, aplicar contra e falhar alvo de forma controlada | Estado e feedback correspondem ao acerto, erro e bloqueio. Jogador retoma controle após toda sequência |
| Colisão e reação | Parar na borda do alcance, golpe em degrau, teste de varredura contra parede e múltiplos inimigos | Sem contato invisível através de cenário. Uma reação e recompensa por evento elegível |
| Combate contra chefe | Usar foice em abertura longa, daga em estreita, errar defesa, experimentar ataque irrecuperável, recuar | Toda abertura ensinada aceita alternativa básica. Chefes mantêm sua ameaça quando agrupados com efeitos |
| Toque físico | Em aparelho Android e iOS, mover, saltar, atacar, esquivar e alternar arma com dedos simultâneos. Cancelar entrada por foco | Controles não prendem, respostas distinguíveis com áudio desligado e botões configuráveis |
| Montaria e espectral | Montar em teto baixo, desmontar na borda, ativar com medidor limítrofe, expirar durante contato, entrar em checkpoint | Estado, colisão e equipamento coerentes. Sem salto ou impulso adicional indevido |
| Leitura e conforto | Repetir encontros com redução de flashes, sem tremor, sem som e em tela estreita | Golpe telegrafado, impacto e defesa perfeita permanecem identificáveis por forma e pose |

Em playtest, registrar rotas tentadas versus concluídas, perda de entradas acima do orçamento de buffer, porcentagem de dano durante recuperações e primeiro erro de leitura por ataque. Alternar as janelas A/B na mesma arena e colher reação de iniciantes e jogadores experientes. Nenhum caso de runtime foi executado na revisão, pois a build e o código de jogo não estavam disponíveis.
