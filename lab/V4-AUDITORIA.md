# Caveirinha V4 · auditoria independente

## Critério de revisão

O aceite de uma build não decorre do número de testes. A travessia precisa comunicar o próximo objetivo, exigir leitura de combate e funcionar com teclado e toque. Confirmo o recorte verificado em navegador e separo a ergonomia, a legibilidade e os 60 FPS em Android físico, que dependem de aparelho real. A versão anterior continua sendo referência comparativa. [Auditoria da Operação](OPERACAO-AUDITORIA.md) · [QA da Operação](OPERACAO-QA.md)

## Comparação objetiva com a Operação anterior

| Área | Baseline observada | Risco e teste para V4 |
| --- | --- | --- |
| Dificuldade | O salto duplo, o atalho e a entrega funcionaram. Uma rota independente de 93,40 s venceu Pátio e Guardião com a sequência terrestre de foice. | **Alta.** Com armadura obrigatória, comprovar que insistir em leves encontra uma barreira legível. Demonstrar uma quebra válida e confirmar que dano e abertura voltam imediatamente após a quebra. |
| Continuidade | A rota persistiu nas oito salas. O Cruzeiro recarregou no ponto correto e o Portão completou o diálogo. | **Alta.** Exercitar o encaminhamento na Alameda e após o Guardião e confirmar que a próxima ação indicada no HUD se torna jogável no Portão. A meta de 20–30 minutos depende de playtest exploratório em percurso mais completo. |
| Ergonomia | Três toques simultâneos e deslize horizontal funcionaram em 844 × 390 emuladas. | **Alta.** Mover e deslizar o modificador vertical independentemente enquanto ataque está pressionado. Confirmar limpeza de todos os contatos em mudança de foco e legibilidade das instruções em paisagem. |
| Performance | A Operação anterior mediu 16,79 rAF/s, P95 83,4 ms, no perfil Android emulado do Cloud. A build v2 de comparação mediu 21,53 rAF/s, P95 66,7 ms. | **Alta.** Repetir com o mesmo perfil, sequência e recorte de sala. Diferenciar FPS de exportação do vídeo, ticks da simulação e frame time em execução. |
| Arte e leitura | O ciclo de corrida alcançou 12 quadros na operação anterior. A silhueta escura perdia separação em alguns trechos de chão e a cambalhota ainda tinha seis poses. | **Média.** Observar o novo ataque dedicado no tamanho real e conferir preparação, contato, recuperação e correspondência com a hitbox. A animação dedicada não encerra a revisão das outras transições e dos inimigos. |

## Achados da auditoria

| Severidade | Evidência | Consequência |
| --- | --- | --- |
| Média · orientação espacial | O Quiumba da Alameda caiu em x326 e o encaminhamento ficou em x485, a 159 px. O Guardião caiu em x403 e o encaminhamento ficou em x700, a 297 px. Em ambos os casos, E funcionou junto ao marcador no ponto inicial do inimigo. | A associação entre a queda e o objetivo pode se perder. Um sinal contínuo do ponto de queda ao ponto de interação ou um marcador no local de queda melhoraria a leitura. |
| Média · profundidade dos encontros | A guarda fechada do Vigia exigiu mudar de técnica. A sequência de ataques leves de foice ainda venceu o Guardião, que reduziu a vida de Caveirinha de 100 para 11. | A guarda acrescenta uma exigência observável no Pátio. O Guardião pune a repetição com perda de vida, mas a vitória ainda aceita a mesma estratégia terrestre da V3. |
| Baixa · progresso de estilo | Após recarregar no Cruzeiro, permaneceram o marco e a presença encaminhada. Os 8 pontos de estilo voltaram a zero. | Para um placar de sessão, o comportamento é coerente. A interface informa `Máx.` sem esclarecer o período dessa marca. |
| Alta · continuidade do capítulo | A revisão de código confirma que a última conversa encerra a Travessia e a interface anuncia investigar a maldição de Joana. Portão continua sendo o último cômodo alcançável. | A maldição funciona como gancho narrativo. A investigação, a exploração extensa e a validação de 20–30 minutos seguem pendentes. |
| Média · acessibilidade | A introdução usa uma região de diálogo com anúncio `aria-live`. A inspeção de código encontrou o objetivo e a indicação persistente de guarda fora dessa região. O aviso transitório de choque de guarda tem `role="status"`. | O anúncio transitório ajuda a perceber o choque. A alteração persistente de guarda e a chegada de um objetivo dependem de inspeção visual ou navegação manual. A ergonomia de tela pequena e a navegação assistiva continuam sem teste presencial. |
| Média · animação de combate | A inspeção visual do atlas confirmou seis poses dedicadas para cada um dos dois golpes de foice, com antecipação, corte e recuperação distinguíveis na prancha. O mergulho mantém a terceira pose por todos os 16 ticks da janela ativa antes da mudança para a recuperação. | A melhora de legibilidade pode coexistir com uma sensação de rigidez na descida. São necessárias gravação do movimento, conferência com o quadro de contato e validação do desenho da foice antes de aprovar os clipes provisórios. |

Na captura Android em paisagem, botões e textos de combate são legíveis, mas o corpo do Caveirinha ocupa uma porção pequena da tela. A vista aberta valoriza a profundidade do cenário e torna mais difícil distinguir poses escuras contra o piso. O rastro ciano ajuda a localizar a foice. A leitura de cambalhota e de recuperação merece avaliação em tamanho físico.

## Evidência de engenharia

`npm test` passou em ambas as entradas, simulação e mundo. Os casos cobrem bloqueio de golpes leves com a guarda fechada, abertura por golpe pesado por 54 ticks, abertura por defesa perfeita por 78 ticks, esquiva protegida fora da janela perfeita, pontuação por variedade e preservação de estilo em mudança de sala na mesma sessão. Essas asserções exercitam o modelo. A validação dos tempos de reação e legibilidade exige entradas e apresentação do navegador.

## Rota independente no Chromium

Executei uma cópia estável da build de desenvolvimento com teclado real via DevTools, na janela emulada de 844 × 390, DPR 2. A instrumentação leu o estado e o armazenamento local. Introdução, deslocamento, interação e combate foram realizados por comandos de teclado.

- Encaminhamento da Alameda registrado, salvo e recuperado no marco do Cruzeiro, x400. A Chama dos Jazigos liberou o percurso e a grade funcionou nos dois sentidos.
- No Pátio, J tocou a guarda fechada e a vida do Vigia permaneceu em 53. H carregado com foice executou `f-08`, reduziu a vida a 23 e deixou 76 ticks de guarda aberta no instante registrado. A pontuação chegou a C, 20 pontos. O Pátio foi liberado posteriormente.
- O Guardião foi derrotado a 67,82 s e encaminhado a 69,91 s. A entrega no Portão foi salva em 75,27 s com o estado `completed` ativo. O navegador não registrou exceções durante o percurso. Trata-se de uma rota instrumentada com direções, armas e interações conhecidas, que não estima a duração de uma primeira partida.

## Parecer de aceite

O recorte está apto para avaliação dirigida em Chrome de Android. Há evidência de uma nova exigência de combate no Vigia e de continuidade entre o encaminhamento, a recarga e o fim da travessia. A campanha longa, os 60 FPS em aparelho físico, a ergonomia e o acabamento visual permanecem como critérios de validação separados. A esquiva perfeita e a abertura por defesa perfeita foram auditadas no simulador. A execução humana dessas janelas no toque ainda precisa de avaliação.

O código reduz o trabalho gráfico ao reutilizar texturas de cenários, recortar a área vazia do cenário estático e atualizar efeitos decorativos a cada dois ticks em dispositivo com toque. O perfil leve usa três ticks e omite a névoa próxima e brilhos de lanternas sobre fundos ilustrados. Para atribuir ganho de cadência à V4, vale a bancada pareada desta operação, com roteiro e carga iguais, em vez de dividir os resultados por números históricos com cenas e outros processos diferentes. [Bancada e controles V4](V4-QA.md)
