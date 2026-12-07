# QA da Travessia V7

Na build candidata, 53 testes de simulação, mundo e trajetória passaram em 07/12/2026 com `node --test --test-isolation=none lab/*.test.mjs`. A [auditoria independente](V7-AUDITORIA.md) detalha a lógica dos ramais, a neutralidade e a persistência.

## Bancada V6 ↔ V7

O Chromium headless 156.0.8078.79 em Debian 13 e WebGL/SwiftShader executou os dois HTMLs no mesmo servidor loopback em 06/12/2026. A ordem foi V6 → V7 → V7 → V6 → V6 → V7 em cada viewport. A sequência de teclado na Oferenda após o diálogo foi a mesma, com armazenamento limpo, cache HTTP desativado, 1,8 s de aquecimento e janelas de 8 s. A apresentação do canvas foi contada por limpeza WebGL, deduplicada dentro do callback de `requestAnimationFrame`. As contagens coincidiram e as 12 amostras ficaram sem exceção JavaScript.

| Perfil | Versão | Quadros/s por rodada | Média | Intervalo p95 por rodada |
| --- | --- | ---: | ---: | ---: |
| Desktop 1280 × 720, DPR 1 | V6 | 30,81 / 32,06 / 31,93 | 31,60 | 66,6 / 50,1 / 50,1 ms |
| Desktop 1280 × 720, DPR 1 | V7 | 28,63 / 31,56 / 32,55 | 30,91 | 66,7 / 66,5 / 50,1 ms |
| Android emulado 844 × 390, DPR 2 | V6 | 34,31 / 31,93 / 31,55 | 32,60 | 50,1 / 50,1 / 50,1 ms |
| Android emulado 844 × 390, DPR 2 | V7 | 33,06 / 33,11 / 30,06 | 32,08 | 50,0 / 50,1 / 50,1 ms |

A média caiu 2,2% no desktop e 1,6% no Android emulado. As diferenças ficam dentro da dispersão das rodadas. O p95 desktop da V7 passou pelo patamar de 66 ms em duas passagens e pelo de 50 ms na terceira. A bancada permanece inconclusiva para ganho ou regressão material, com a cauda desktop a reavaliar. O p95 móvel ficou estável. O tamanho CSS do canvas foi igual entre as versões em cada perfil. Os dados brutos estão em `Caveirinha-V7-Bancada.json`.

| Build medido | Bytes do HTML | Bytes gzip local | SHA-256 |
| --- | ---: | ---: | --- |
| V6 | 2.353.153 | 1.112.461 | `1925bf9c85a1abd8707585d2e2b243059d438fbd8976a6b2fe1955f1a2418698` |
| V7 | 2.402.617 | 1.140.857 | `8c53ec65dd1f32aa734528ff9056a73d441802bb083e005b84bc202162eb95d5` |

A sessão headless não mede cadência de um visor físico, temperatura, consumo nem a pior carga de combate. Permanecem pendentes a comparação no Pátio, o perfil leve V7 em cena com aura e a execução em Chrome Android físico. [Plano completo](V7-PLANO-QA.md)

## Celina no Chromium

Em 07/12/2026, a partida iniciou com armazenamento vazio. O roteiro usou teclas de jogo por DevTools e cliques nos botões reais de escolha. A instrumentação leu estados sem injetar posição, vida, progresso ou resultado.

1. O roteiro concluiu a abertura, venceu o Quiumba e ativou o marco do Cruzeiro.
2. A recusa por agora manteve Celina disponível. O retorno permitiu escolher investigar, guardar a memória na Alameda e aceitar a escolta.
3. O jogador aguardou a proximidade de Celina antes das trocas de sala e da interação no campo da Oferenda. **Encaminhar à luz** foi selecionado no diálogo.
4. Uma recarga restaurou Luz e o desfecho. **Serenar um nível** no Cruzeiro retornou o alinhamento a Equilíbrio. Uma segunda recarga manteve o alinhamento e o desfecho de Celina.

No mesmo percurso, o vestígio no Cruzeiro desbloqueou o Bafo de Dendê. O comando B acionou a técnica, a recarga foi observada em 179 ticks e voltou a zero. Um segundo B durante a recarga não reiniciou o contador. A foice continuou equipada e o alinhamento permaneceu Equilíbrio. Esse trecho verifica o controle e a disponibilidade, sem medir efeito contra inimigos.

O vídeo `Caveirinha-V7-Celina-Bafo.mp4` é uma captura contínua sem áudio de 77,03 s em 1280 × 720, com 754 quadros fonte. Acompanham o vídeo um índice JSON e capturas. Luz é escolhida aos 44,8 s, restaurada após recarga aos 46,5 s e revertida até 54,8 s. O Bafo é acionado aos 69,1 s e volta a pronto aos 75,8 s. Nenhuma exceção JavaScript foi registrada na rota concluída. A duração descreve o roteiro dirigido, sem estimar o tempo de uma primeira sessão.

## Rota principal

Em outra sessão com save vazio, percorri a rota da Oferenda ao Portão sem aceitar as missões de Celina e Abel. A primeira tentativa morreu no Guardião. Na repetição, defendi as investidas aparáveis, recuei da fissura e usei golpes fortes na recuperação. O Portão registrou a entrega com 27 HP restantes, em 55,06 s, sem exceção JavaScript. O teste também verificou Chama, esquiva aérea, atalho nos dois sentidos e o bloqueio de golpes leves pelo Vigia. A evidência é `Caveirinha-V7-Rota-Principal.json`. O percurso dirigido não mede a experiência de um iniciante.
