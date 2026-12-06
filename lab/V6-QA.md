# QA da Travessia V6

Verificação de 06/12/2026 com Node.js 24.22.3 e Chromium headless 156.0.8078.79 em Debian 13. O roteiro de jogo envia teclas pelo DevTools e observa o estado da cena, sem alterar posição, vida, arma ou progresso.

Os 45 testes de simulação, mundo e trajetória passaram com `node --test --test-isolation=none lab/*.test.mjs`. A suíte inclui aquisição após rendição, captura e arremesso, espelhamento e contorno da trajetória, colisão e abertura da trava, migração de save V5, rejeição de flags inconsistentes, maestria por arma e respostas adaptativas do demônio.

## Aquisição e uso no navegador

O roteiro partiu da Oferenda, ativou o marco do Cruzeiro e entrou na Fenda por E. O demônio ficou rendido a 1 HP. Mergulho + Forte acionou a finalização `f-10`, emitiu `tongue-acquired` e equipou a língua. O golpe `l-01` puxou o selo e liberou a Câmara dos Ecos. O roteiro chegou ao diálogo de escuta da Câmara. Na reabertura, a cena voltou ao marco do Cruzeiro com as flags de aquisição e abertura preservadas.

O vídeo `Caveirinha-V6-Aquisicao.mp4` tem 31,6 s, 1280 × 720 e 555 quadros fonte. A aquisição ocorre por volta de 23,6 s e a abertura do selo, aos 26,7 s. O índice de eventos e as capturas `Caveirinha-V6-Aquisicao.png` e `Caveirinha-V6-Selo.png` acompanham o MP4. A gravação foi produzida com as entradas da partida, sem áudio, e não capturou exceções JavaScript.

O vídeo `Caveirinha-V6-Combate.mp4` tem 22,07 s, 1280 × 720 e 419 quadros fonte. Abre no Cruzeiro com o save obtido pela rota independente de auditoria, depois do desbloqueio real da língua e da abertura do selo. Q selecionou a língua pelo ciclo de armas. Na Câmara, Forte laçou a Sombra com `l-04` e um segundo Forte a arremessou com `l-05`. O estado passou de `grabbed` a `thrown` e a vida mudou de 51 para 39. O roteiro registrou `l-01` e `l-03`, voltou ao Cruzeiro e terminou sem exceções. A partida gravada não editou vida, posição, arma ou progresso após carregar o save.

A captura `Caveirinha-V6-Laco.png` registra a leitura do laço no HUD. A Sombra usa o desenho de contingência nas poses de presa e lançada, que ainda não têm clipes dedicados no atlas.

## Bancada

A V5 e a V6 empacotadas usam o mesmo servidor loopback, Chromium headless e WebGL. Cada viewport segue a ordem V5 → V6 → V6 → V5. Cada janela de oito segundos usa a Oferenda após o diálogo, cache HTTP desativado, armazenamento reiniciado, 1,8 s de aquecimento e o mesmo roteiro de teclado. O contador observa rAF e cada quadro que limpa o canvas principal em WebGL, deduplicado por callback. O cenário e o viewport permanecem constantes em cada perfil. O vídeo e a revisão independente usam janelas separadas da bancada.

| Artefato | Bytes HTML | Bytes gzip local | SHA-256 |
| --- | ---: | ---: | --- |
| V5 | 2.194.459 | 1.008.062 | `f362a3300bf3354568fce63909b4c34a671a37a2c1dd1458a846a64b81945a59` |
| V6 | 2.353.153 | 1.112.461 | `1925bf9c85a1abd8707585d2e2b243059d438fbd8976a6b2fe1955f1a2418698` |

| Perfil | Versão | Quadros/s por rodada | Média | Intervalo p95 por rodada |
| --- | --- | ---: | ---: | ---: |
| Desktop 1280 × 720, DPR 1 | V5 | 31,06 / 30,81 | 30,94 | 66,7 / 66,6 ms |
| Desktop 1280 × 720, DPR 1 | V6 | 33,10 / 29,38 | 31,24 | 66,6 / 66,7 ms |
| Android emulado 844 × 390, DPR 2 | V5 | 34,68 / 32,06 | 33,37 | 50,1 / 50,1 ms |
| Android emulado 844 × 390, DPR 2 | V6 | 34,48 / 33,18 | 33,83 | 50,1 / 50,1 ms |

As contagens de rAF e quadros do canvas coincidiram e as oito amostras não registraram exceções. As variações médias de +1,0% no desktop e +1,4% no Android emulado ficaram abaixo da dispersão entre rodadas, com p95 estável. Elas não sustentam conclusão de ganho ou regressão. O tamanho bruto subiu 7,2%. Os dados completos estão em `Caveirinha-V6-Bancada.json`.

O Chromium usa SwiftShader/WebGL neste ambiente. A bancada mede a mesma sala dos dois builds e não representa a carga adicional da Fenda em combate, a apresentação de um painel físico nem o desempenho térmico em Android. Os 30 quadros/s de exportação dos vídeos também são independentes da cadência medida. Ainda faltam medição da nova sala em combate e playtest em Android físico.
