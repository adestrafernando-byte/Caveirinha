# A Travessia · Planejamento mestre V4

Fernando Blue Wolf responde pela direção criativa. Este plano distingue **confirmado**, **implementado no laboratório** e **proposto para produção**. As revisões de combate, arte, fase e QA detalham os contratos de suas áreas. As estimativas de duração são metas de playtest. [Missão](MISSAO-REVISAO.md) · [Revisão mestre original](REVISAO-MESTRE.md)

## Capítulo 1 · Cemitério da Travessia

**Confirmado.** Joana pede ajuda diante da oferenda. O Gato percebe Caveirinha, que aparece em espírito, invisível a Joana. A garota sem nome já está sob a escolta. Após o chefe, o Anjo de luz alado recebe a garota no Portão Dourado, com a câmera do lado interno do cemitério. Só depois se abre a investigação da maldição de Joana. A narração usa retratos e caixas de texto. A voz de Caveirinha, no sentido de escrita, é direta, próxima e cuidadosa com quem precisa de caminho.

**Implementado no laboratório.** O percurso liga Oferenda, Alameda, Cruzeiro, Jazigos, Ossário, Pátio das Grades, Arena e Portão. Há dois segredos, dois pontos de retorno, um atalho de mão dupla e uma chama revelada pelo Gato que habilita o salto duplo. Escutas opcionais dão voz a Caveirinha. Depois de limpar um encontro, há presenças que ele pode encaminhar. Interagir abre uma fala e avançá-la grava o encaminhamento. O jogador pode passar adiante e voltar. Escuta e encaminhamento não condicionam a escolta, nem fornecem pontuação ou vantagem de combate. A transição do capítulo marca a investigação de Joana como objetivo seguinte. [Implementação da fase](../../lab/world.mjs)

| Bloco proposto para produção | Minutos aproximados | Aprendizado, ritmo e propósito |
| --- | ---: | --- |
| Oferenda e Alameda | 3–4 | Abertura breve, primeiro salto, abordagem do Quiumba e opção de encaminhá-lo. Praticar distância e esquiva em piso amplo. |
| Cruzeiro e Jazigos | 4–6 | Ativar o Cruzeiro e ver a grade futura. Usar a percepção do Gato, escutar o ambiente, descobrir a chama e experimentar o nicho ou praticar a daga. |
| Ossário | 4–6 | Ensinar salto duplo com piso de recuperação, seguir a rota principal e oferecer subida lateral com memória e retorno. Variar altura e linha de aproximação ao inimigo. |
| Pátio e atalho | 4–5 | Encontro misto de ameaça leve e vigia pesado. O atalho retorna ao Cruzeiro e dá acesso a desvios vistos antes. Ativar a antessala antes do Guardião. |
| Guardião, Portão e fecho | 5–7 | Luta em duas fases, janela de finalização exclusiva e breve pausa após a arena. Entrega da garota, separação de câmera e novo objetivo com Joana. |
| **Meta de primeira descoberta** | **20–28** | Intervalo de projeto **20–30 min** com uma incursão opcional, texto lido e um retorno curto. |

**Critério de duração.** Testar a primeira sessão com pelo menos cinco pessoas sem conhecimento do mapa, em teclado e toque. Medir tempo ativo do primeiro texto ao fim da entrega, por sala e por tentativa, com pausa e reinício registrados à parte. A primeira passagem mediana deve ficar entre 20 e 30 minutos. Registrar separadamente a rota crítica limpa e a corrida automatizada por comandos. Se a fase ficar curta, ampliar decisões de combate, ramais e leitura ambiental já previstos. Se exceder o alvo, remover retornos repetidos e reposicionar pistas. A build de laboratório comprova funções e ainda precisa de conteúdo, calibração e medição para sustentar a meta.

## Arsenal e estilos

**Confirmado na missão:** foice, daga, corrente, punhos e garras, mais a foice espectral na transformação alada. Funções, valores, progressão e composição dos combos abaixo são propostas. O desenho da foice original e os visuais dos protagonistas guiam as animações. Conferir disponibilidade de cada técnica com a matriz de combate e com a build antes de apresentar um teste ao jogador. [Combate e movimentação](COMBATE-E-MOVIMENTACAO.md) · [Arte e áudio](ARTE-E-AUDIO.md)

| Equipamento | Papel e risco | Rotas de combate e exploração | Desbloqueio de campanha proposto |
| --- | --- | --- | --- |
| Foice original | Alcance médio, arco amplo e postura. A recuperação do terceiro golpe deixa Caveirinha exposto. | Arco → retorno → arco terminal. Elevador → salto → corte aéreo → mergulho. Ramo de guarda perfeita para contra. | Inicial. Encontros posteriores introduzem carga, contra-ataque e variação de corrida. |
| Daga espiritual | Alcance curto e preparação rápida. Premia aproximação e confirmação de golpe. | Estocada → corte de volta → esquiva. Entrada da troca em acerto, estocada aérea curta e contra com reposição. | Inicial no laboratório. Ensinar no Cemitério antes do primeiro encontro misto, em brecha curta e legível. |
| Corrente espiritual | Maior alcance variável e controle. Recuperação longa se a ponta errar. | Estender → puxar alvo leve → trocar em acerto. Varredura aérea e contra que tensiona a corrente. Ganchos marcados abrem atalhos em galerias. | Galerias das Grades. Preservar várias rotas sem depender de puxar chefes. |
| Punhos | Alcance mínimo e dano de postura próximo. Entrada exige encurtar distância. | Direto → gancho lançador → soco aéreo. Guarda compacta → contra curto. | Descoberta em encontro de proximidade. Evoluir recuperação e precisão, sem multiplicador obrigatório. |
| Garras | Cortes próximos, rápidos e diagonais. Perigo ao errar porque exige cruzar a distância. | Rasgo ascendente → corte cruzado ou salto → rasgo aéreo → mergulho. Diferenciar a mão aberta dos punhos. | Liberar quando uma situação de alcance curto justificar a escolha. Revelar pistas ou marcas apenas com leitura ambiental própria. |
| Foice espectral | Maior potência da família de foices e alcance ampliado durante transformação alada temporária. Gasta recurso e encerra com recuperação identificável. | Abrir asas → corte de solo → salto/impulso → arco aéreo → mergulho → recolher. Planeio temporário em vãos de teste, com alternativa de retorno. | Apresentar depois da escolta como ensaio controlado. Desbloqueio permanente depende do arco da campanha e do balanceamento. |

| Língua-chicote infernal | Ponta irregular, alcance variável e recuperação exposta ao errar. | Estalo → puxão leve → foice ou daga. No ar, mantém o jogador em movimento; na exploração, aciona pontos orgânicos sinalizados. | Permanente após a finalização exclusiva do demônio da língua. |
| Bafo de Dendê | Cone curto de pressão espiritual. Usa recurso próprio e perde eficácia contra alvos dispersos. | Carga breve → expulsão → avanço. Dissipa névoa ou revela inscrições sensíveis ao calor. | Ensinar após um encontro de transformação espiritual, com área segura e reserva gratuita para praticar. |
| Asas esqueléticas | Impulso ascendente, planeio e freio de queda, integrados à forma espectral. | Impulso → arco aéreo → pouso; abre vãos e poços verticais com retorno. | Ensaio na Passarela da Névoa e posterior domínio da transformação. |

**Língua do demônio.** Encontro proposto para as Galerias. O demônio usa a língua como arma e denuncia o ataque longo ao apoiar o peso para trás. Esquivar, defender no tempo certo ou explorar a recuperação expõe a base da língua. Após derrotá-lo, Caveirinha arranca a língua em uma finalização exclusiva e a consagra como equipamento permanente. Gravar arma e conclusão juntas antes de abrir a saída. Ensaiar após recarga e interrupção de cena. Priorizar silhueta, gesto e reação para comunicar a conquista.

**Montaria guerreira do Gato.** Sistema associado ao companheiro. Propor corredor de treino com bolsões para montar e desmontar, corrida em direção comprometida, salto, corte conjunto e reação a dano. O Gato mantém percepção e orientação fora da forma guerreira. Inspecionar compatibilidade das cápsulas de colisão em entradas, desníveis e transições. Não converter o Gato em equipamento selecionável.

## Guardião e finalização exclusiva

**Proposta.** Guardião do Esquecimento, nome registrado na V3 e candidato ao encontro do Cemitério. A forma e o papel autoral seguem dependentes das referências. Fase 1 alterna varredura sinalizada pelo apoio do pé e fissura iniciada com elevação do tronco. Fase 2 acrescenta avanço com direção travada antes do contato e combina sinais em cadência mais curta. Defesa perfeita na varredura e esquiva no avanço podem abrir a guarda, com a mesma leitura em teclado e toque. A fissura tem marca geométrica no piso e espaço lateral visível para sair. Qualquer equipamento básico precisa ter uma resposta segura e janela de ataque.

**Finalização candidata · Última Guarda.** Quando a barra chega ao fim, o Guardião baixa a arma e abre a defesa. Caveirinha aproxima-se da marca e usa Interagir para um fecho exclusivo em passos claros. A foice original recorta o gesto, o Guardião solta o posto, a postura baixa se desfaz em dois planos e o caminho ao Portão se abre. Dar opção de avançar o fecho sem exigir outra técnica, sem atingir a garota e sem deixar o jogador preso caso recue, morra em colisão remanescente ou feche a build. Resolver a abertura da rota e o salvamento de forma idempotente. A arte exige silhueta da guarda quebrada, pose curta da foice, ceder/dissipar, oclusão simples e audio compatível com movimento reduzido.

Registro de estado proposto para produção: `combate → guarda encerrada → portão acessível`; a fala de encaminhamento fica independente, disponível após a vitória, e a garota continua sendo entregue em cena própria. O laboratório já testa as duas fases e o encaminhamento opcional. A sequência exclusiva de finalização precisa de animação, contrato de integração e aceite próprios.

## Exploração e progressão de campanha

- **Rotas em laço.** Mostrar a porta ou desnível antes de dar a habilidade. Colocar marcos que o jogador reconheça ao voltar. Cada área entrega um atalho curto à área visitada e uma descoberta opcional com valor de exploração em ritmo normal.
- **Interações.** O Gato aponta com orelhas, focinho e som curto. Percepção revela nichos, passagens e vestígios por forma e em ao menos duas modalidades de sinal. Aprofundar os encontros espirituais pela escuta, pelo contexto e pela possibilidade de seguir caminho. Desenvolvimento, arte e texto usam referências autorais e revisão cultural para evitar reduzir tradições vivas a mecânicas genéricas.
- **Progressão.** A chama obrigatória ensina percepção e salto duplo. O atalho libera retorno imediato. Memórias e encaminhamentos registram a passagem sem bloquear objetivos. Uma forma temporária usada em travessia obrigatória exige fonte garantida ou trajeto alternativo. Novas habilidades abrem desvios com motivo narrativo e espaço de prática seguro.
- **Três chamas.** A versão 3 registra três chamas. A V4 do laboratório implementa a Chama da Passagem. A produção pode distribuir outras duas como pistas opcionais dos Jazigos e do Ossário e relacionar seus usos ao material original recuperado, sem introduzir coleta obrigatória silenciosa.

## Roteiro de campanha · 5–7 horas

Planejamento preliminar em sete blocos. Contagem de tempo para primeira descoberta, incluindo diálogos, confrontos e incursões laterais representativas. A escolha de nomes e causas da maldição depende da direção e das fontes originais.

| Bloco | Estimativa | Reuso estrutural, novidade e saída |
| --- | ---: | --- |
| 1 · Cemitério da Travessia | 20–30 min | Entregar a garota. Aprender foice/daga, percepção, salto duplo, checkpoints e Guardião. |
| 2 · Arredores de Joana | 35–45 min | Joana participa da leitura inicial da maldição. Voltar por um percurso curto e escolher duas pistas em ordem flexível. Treinar punhos. |
| 3 · Galerias das Grades | 45–55 min | Derrotar o demônio e obter a língua-chicote. Aprender a controlar distância e abrir ganchos de retorno. |
| 4 · Corredor da Montaria | 35–45 min | Transformação guerreira do Gato, rota de galope e retorno a pé. Introduzir garras como resposta a encontros que fecham distância. |
| 5 · Passarela da Névoa | 45–55 min | Ensaio da forma alada, planeio controlado e recuperações. Vigia do Desnível testa intervalo entre ameaças no piso e no ar. |
| 6 · Rastro da maldição | 55–70 min | Desbloquear o Bafo de Dendê, juntar pistas e reencontrar áreas por dois caminhos inéditos. Integrar montaria, corrente, percepção e forma, com leitura alternativa em pontos críticos. |
| 7 · Desfecho de Joana | 45–60 min | Resolver a presença da maldição com a participação de Joana. Fechar o arco por uma ação de Caveirinha ligada ao que aprendeu na escolta. |
| Retornos opcionais e pausa de descoberta | 25–55 min | Memórias, presenças encaminháveis, rotas alternativas e recontextualização de áreas. |
| **Faixa de planejamento** | **305–415 min** | Aproximadamente **5 h 05 a 6 h 55**. Reestimar depois do Cemitério completo e de uma segunda área medida. |

## Voz e consequências

| Tema | Cena e desfecho propostos |
| --- | --- |
| Morte e consciência | No Portão, a garota pergunta se vai desaparecer. Caveirinha responde: “A morte muda o endereço. Se eu soubesse explicar o resto, cobrava aluguel.” A despedida encerra a escolta. |
| Infernos e obsessão | O demônio das Galerias coleciona nomes alheios para fugir do próprio. Caveirinha devolve os nomes às memórias dos jazigos após o confronto. |
| Liberdade e responsabilidade | Joana distingue promessa de dívida. A escolha de encaminhar uma presença permite ouvir o que ela pede e voltar mais tarde. |
| Transformação e sombra | Um espírito da Passarela reconhece seu medo e abandona a função de vigia. No desfecho, Caveirinha encara a própria tendência de resolver tudo com a foice. |

Os retornos após o final incluem presenças antes inacessíveis, diálogos de consequência e desafios opcionais com o arsenal completo.

## Sequência de produção e aceite

1. **Consolidar o capítulo.** Testar a rota completa, com e sem segredos, em teclado e aparelho físico. Cobrir ataque, esquiva, defesa, transição, troca de arma, salto, persistência, queda e retomada. Validar tempo, condução visual e legibilidade dos tipos de inimigo.
2. **Fechar autoria visual e narrativa.** Confirmar os arquivos recuperados, ajustar silhuetas, referências religiosas e retratos e revisar a voz escrita. Testar falas opcionais, início da entrega, câmera no cemitério e conclusão gravada. Confirmar que voltar ao Guardião após vitória não repete a derrota nem reabre itens coletados.
3. **Produzir finalização e experimentar arsenal.** Finalização exclusiva com alternativa de avanço. Para cada estilo, exigir um golpe de teste, rota de solo, opção aérea ou contra, reação e transição clara. Para a forma espectral, medir duração, recuperação e capacidade de atravessar vãos sem escapar da geometria. Acompanhar a planagem com corpo e asas distinguíveis.
4. **Construir a segunda área como prova de escala.** Medir produção por sala, diálogo, clipe e encontro antes de estimar o restante. Priorizar áreas por novidade mecânica, custo de ativos comprovado e consistência com o arco de Joana.
5. **Reestimar a campanha.** Usar tempos ativos de sessões fluídas e novatas, orçamento de arte e capacidade de QA. Validar retornos depois de cada habilidade, os aparelhos menores e o funcionamento dos controles durante carga, esquiva, salto, interrupção e troca.
