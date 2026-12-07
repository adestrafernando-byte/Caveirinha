# A Travessia V7 · auditoria independente

## Contrato de aceite

Celina e Abel oferecem duas situações opcionais de encaminhamento ou dissipação. Recusar ou sair antes de confirmar preserva a possibilidade de voltar. Cada resolução confirmada conta uma vez. Bafo e as derrotas obrigatórias do capítulo são neutros. O alinhamento altera aparência e intensidade, com exclusividade entre Luz, Sombras e a aparência original. A contemplação deve devolver a aparência original sem reabrir missões resolvidas nem apagar seus desfechos.

| Área | Verificação |
| --- | --- |
| Missões | Percorrer recusa, reabertura, cancelamento, as duas resoluções e nova interação após desfecho. Confirmar que o jogo indica a consequência da escolha e não confunde seleção com confirmação. |
| Alinhamento | Comparar Luz, Sombras, resultados mistos, repetição na mesma direção e contemplação. Verificar aparência, persistência e ausência de alterações em dano, armas, recursos ou acesso. |
| Saves | Abrir saves V6 no Cruzeiro e no Portão, incluindo escuta e abertura da Câmara. Testar recarga antes de confirmar, depois de resolver e depois de contemplar. Incluir payload malformado e armazenamento recusado. |
| Continuidade | Verificar Bafo e o Portão sem missões opcionais. Comparar acessos em todos os estados de aparência. Conferir que uma missão recusada continua disponível depois do capítulo. |
| Apresentação | Testar teclado e toque em viewport Android. Conferir a leitura das opções sem som e independentemente da cor. Distinguir evidência de navegador, benchmarks e teste em aparelho. |

## Revisão independente de lógica

Exercitei nove combinações de encaminhar, dissipar e deixar pendente, em ambas as ordens de Celina e Abel. Na matriz, a recusa manteve a oferta disponível e o cancelamento da dissipação conservou o saldo e a missão em aberto. Os resultados opostos voltaram a zero, os resultados iguais chegaram a +2 ou −2 e a contemplação retirou um nível de ressonância de cada vez. A serialização e a leitura mantiveram os desfechos mesmo com o saldo restaurado a zero.

Um segundo teste de integração com o módulo de mundo abriu o trecho final nas nove combinações, a partir de fixtures após as vitórias obrigatórias. O Portão concluiu e gravou a entrega em todos os casos. Após recarregar, saí do Portão, voltei pela Arena e usei o atalho do Pátio para o Cruzeiro. A matriz verifica as travas e o retorno. O combate próprio da rota principal depende da partida de QA.

Na primeira integração, alcancei o campo de Celina sem a presença ter deixado a Alameda. A transição avançava a missão pelo par de salas. A correção exige proximidade da presença à saída e ao campo. Reproduzi o cenário com um inimigo próximo: o jogador ainda pôde sair, Celina aguardou na sala anterior e o campo ficou indisponível. Isso preserva a rota principal e dá consequência à escolta opcional.

A revisão final do código confirmou o foco inicial em **Voltar à escolha** na confirmação de dissipação. O diálogo suspende as entradas normais e limpa contatos ao abrir ou fechar.

Na versão congelada, `node --test --test-isolation=none lab/*.test.mjs` aprovou os 53 casos. A matriz independente é complementar à suíte.

## Partida independente em Chromium

Usei viewport Android emulada de 844 × 390, DPR 2. Abri a V7 com uma cópia de save no formato V6 com língua, selo, Chama, atalho e encaminhamento já registrados. O Cruzeiro restaurou o marco em x400. As entradas seguintes foram teclas de deslocamento e interação e contatos de toque sobre as opções, com o estado do jogo observado pelo DevTools.

No Cruzeiro, aprendi o Bafo de Dendê e usei B. O ataque `b-01` entrou em recarga e Equilíbrio permaneceu. Na Câmara, aceitei acompanhar Abel por toque, retornei à Fenda, guardei a memória e acompanhei Abel de volta ao campo. **Considerar dissipar** abriu a confirmação com foco em **Voltar à escolha**. Cancelar retornou à lista de opções sem alterar o saldo nem resolver a missão. Um segundo toque explícito em **Confirmar dissipação** fechou o diálogo, gravou `dissipated` e exibiu **Sombra · 1**. A captura de tela confirma que a consequência e as duas escolhas cabem no enquadramento emulado.

Corrigi uma colisão de campos na instrumentação, que inicialmente exibia a pontuação de combate sob o mesmo nome do saldo espiritual. Comparei o estado persistido, o texto da interface e o saldo calculado a partir dos desfechos para isolar a falha da medição.

A rodada corrigida registrou um evento nativo de clique originado pelo toque em **Confirmar dissipação**, saldo −1 e resultado `dissipated`. Após recarregar aos 67,43 s, o Cruzeiro restaurou **Sombra · 1**, o desfecho e o Bafo aprendido. Celina continuava pendente. O navegador não registrou exceções. A duração inclui recarga e espera guiada a partir do marco migrado.

A partida de Engenharia e QA complementou esta rota com Celina. Ela verificou recusa, reabertura, investigação, escolta, encaminhamento, Luz após recarregar e retorno ao Equilíbrio por contemplação. A segunda recarga conservou o desfecho. [Registro de Celina no Chromium](V7-QA.md#celina-no-chromium)

## Integridade dos ativos

Os arquivos presentes na V6 permaneceram idênticos por conteúdo. A V7 acrescenta o atlas WebP dos dois NPCs e dois arquivos de metadados. As oito células do atlas de 266 × 166 preservam margem transparente nos quatro lados. Todos os frames referenciados pelos quatro clipes de cada personagem existem. Na prancha, roupa e postura dão leitura distinta aos dois NPCs. A avaliação de fluidez e contraste em paisagem pequena exige observar o jogo em movimento.

A confirmação por toque emulou um contato por vez. A ergonomia de Android físico e o desempenho em trechos de combate permanecem pendentes. [Bancada comparativa](V7-QA.md)
