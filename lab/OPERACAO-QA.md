# QA da Travessia e comparação com o piloto v2

Execução de 05/12/2026 com Chromium 156.0.8078.79 headless em Debian 13, Node.js 24.22.3 e Phaser 3.90.0. O ambiente Cloud tinha quota de dois núcleos de CPU. O protocolo DevTools enviou entradas ao navegador e leu estados para confirmar transições, sem editar vida, posição ou progresso. As capturas são reproduções do jogo em execução. O perfil Android emulado usa 844 × 390 pixels CSS e densidade 2.

## Travessia jogada

Os 22 casos Node de simulação e mundo passaram no snapshot final. A cobertura inclui salto variável e desbloqueio do salto duplo, janelas de esquiva e guarda perfeita, peso e carga dos ataques, ramificações terrestre e aérea, finalização de inimigo menor, redução de dano leve em inimigo com armadura ativa, retenção de controle após limpar uma sala, ordem das travas e coleta única dos segredos. Comando `node --test --test-isolation=none lab/simulation.test.mjs lab/world.test.mjs`.

| Trecho | Evidência integrada em Chromium |
| --- | --- |
| Oferenda → Alameda | Três avanços encerraram o pedido de Joana. A transição de sala respondeu à direção. A foice derrotou o Quiumba. |
| Cruzeiro | Marco ativado, retorno ao ponto correto por R e vida restaurada. Uma execução independente conferiu recarga do navegador com o jogador em x = 400. |
| Jazigos → Ossário | Interação com o Gato ativou a Chama da Passagem e liberou o Ossário. |
| Pátio | Quiumba e Golem abatidos. A grade abriu e permitiu ida ao Cruzeiro e volta ao Pátio. Marco da antessala ativado antes do chefe. |
| Guardião → Portão | O Guardião caiu após ataques fortes e contra-ataque. A rodada gravada terminou com 11 HP. O último avanço de diálogo confirmou a entrega e gravou a marca de conclusão no armazenamento local. |

A gravação contínua da rota tem 56,4 s, H.264 em 1280 × 720 e 30 fps de exportação. A fonte tem 820 quadros capturados, cuja cadência é independente da taxa de exportação. A gravação veio do snapshot imediatamente anterior ao ajuste de cadência de corrida e à redução de dano leve na preparação de Golem e Guardião. O arquivo é `Caveirinha-Travessia-Gameplay.mp4`, acompanhado por um registro de eventos e snapshots.

A mesma rota também passou sem gravação no snapshot final. A verificação confirmou o Guardião derrotado, a entrega concluída e os campos `completed`, `flame`, `shortcut` e sala do chefe limpa no armazenamento local.

No snapshot final, a gravação `Caveirinha-Combate-Final.mp4` tem 36,63 s, 1280 × 720, 30 fps de exportação e 563 quadros capturados. A telemetria confirma corrida, cambalhota, salto, carga, troca, reação a dano e os golpes `f-01`, `f-02`, `f-08` carregado, `f-05`, `d-01`, `d-06` e `d-03`. O trecho avança até a revelação da chama nos Jazigos. Os dois vídeos são capturas de tela sem áudio.

No perfil Android emulado final, três toques avançaram o diálogo. Direção, salto e ataque foram reconhecidos simultaneamente e o jogador saiu do chão. Durante o deslize no direcional, a posição central ficou neutra, e os outros contatos permaneceram ativos. A soltura limpou as ações. Esquiva e ataque forte ficaram dentro do viewport, com área mínima de 48 × 48 px. Capturas preservadas em `Caveirinha-Travessia-Android-Introducao.png` e `Caveirinha-Travessia-Android-Toque.png`. Os testes de navegador concluídos não capturaram exceções JavaScript.

## O que muda em relação ao v2

O piloto v2 era uma arena com Caveirinha, Gato, foice e daga. A Travessia organiza o combate em oito salas com diálogo de abertura, uma chama revelada pelo Gato, dois marcos, um atalho e entrega após o Guardião. A lógica expande as duas armas com ataques pesados, carga e finalizações contextuais. A campanha liga a segunda impulsão à chama. A cena mantém estados de sala e progresso, enquanto o Gato atua fora das caixas de combate. A operação tem HUD de visita e interação. Essas diferenças aumentam o conteúdo carregado e também mudam quais objetos estão ativos ao comparar desempenho.

### Desempenho medido

Uma amostra de 10 s por versão e perfil, após 2 s de acomodação e sem gravação de vídeo. Os dois HTMLs empacotados foram abertos em loopback com o mesmo Chromium. As entradas por CDP seguiram a mesma sequência de movimento, salto, ataque, troca e esquiva. A Travessia foi posicionada na Alameda pelos controles antes da amostra. O v2 começou em sua arena padrão.

| Perfil | Versão | rAF/s médio | Intervalo p95 | Maior intervalo | Intervalos > 50 ms |
| --- | --- | ---: | ---: | ---: | ---: |
| Desktop 1280 × 720 | v2 | 22,13 | 66,7 ms | 83,4 ms | 68 de 222 |
| Desktop 1280 × 720 | Travessia final | 16,84 | 83,4 ms | 116,7 ms | 104 de 169 |
| Android emulado 844 × 390, DPR 2 | v2 | 21,53 | 66,7 ms | 66,8 ms | 78 de 216 |
| Android emulado 844 × 390, DPR 2 | Travessia final | 16,79 | 83,4 ms | 166,6 ms | 97 de 169 |

O HTML cresceu de 1.695.742 para 2.122.715 bytes, aumento de 25,2%. A compressão local por `gzip -n` produziu 661.487 e 959.480 bytes. A cadência medida caiu em ambos os perfis e o p95 passou de 66,7 para 83,4 ms. A meta de 60 apresentações por segundo não foi atingida neste ambiente. Essas amostras permitem relatar a regressão observada, sem identificar causa isolada nem estimar FPS em aparelho físico.

| HTML empacotado | SHA-256 do arquivo medido |
| --- | --- |
| Piloto v2 | `a40a31610dbc633a75e25a3ad68228c7965f61a638f00170c3abf97bf050f007` |
| Travessia final | `7bb37515147bb29a669c378388429acf5f446822e1afa0e23117d9fe3c1f6cdb` |

## Aparelho físico

Ainda pendem validação no Chrome de um Android físico, ergonomia do toque ao longo da sessão, interrupções reais do sistema, legibilidade em brilho baixo e bateria e temperatura ao longo do tempo. A simulação usa ticks de 60 Hz. As medições de apresentação no Chromium são temporizações de `requestAnimationFrame` neste ambiente, separadas da cadência exportada dos vídeos.
