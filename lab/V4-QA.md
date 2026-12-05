# QA da Travessia V4

Execução de 05/12/2026 no Chromium 156.0.8078.79 headless em Debian 13, com SwiftShader/WebGL e quota de dois núcleos de CPU. Android emulado significa viewport 844 × 390, DPR 2 e ponteiros de toque gerados pelo DevTools. A confirmação em Chrome Android físico segue pendente.

## Evidência de software

Os 26 cenários automatizados de simulação e mundo passaram com Node.js 24.22.3. Cobertura adicional da V4 inclui invulnerabilidade em esquiva perfeita, quebra e recuperação de guarda do Golem, pontuação de variedade e persistência separada de escutas, encaminhamentos e conclusão da entrega. Comando `node --test --test-isolation=none lab/simulation.test.mjs lab/world.test.mjs`.

A [bancada comparativa](V4-DESEMPENHO.md) registra a Operação, a V4 normal e a V4 leve com os mesmos viewports e sequência de controles.

## Android emulado

O Chromium abriu o diálogo e os três avanços por toque liberaram a Oferenda. Direção, salto e ataque simultâneos deixaram o jogador no ar. O deslize horizontal passou pelo centro neutro e preservou os outros contatos. O deslize vertical transferiu o comando de Elevar para Mergulho enquanto a direção direita permaneceu ativa. A soltura limpou os comandos. O toque da esquiva entrou no estado de cambalhota, e segurar e soltar Forte iniciou a carga e o golpe de foice `f-08`. Os controles usados tinham pelo menos 48 × 48 pixels CSS e permaneceram dentro do viewport. Nenhuma exceção JavaScript foi capturada.

Evidências em `Caveirinha-V4-Android.mp4` com 16 s de jogo e 415 quadros capturados, acompanhado do índice de eventos. Capturas preservadas em `Caveirinha-V4-Android-Introducao.png` e `Caveirinha-V4-Android-Toque.png`.

## Técnicas no navegador

A gravação de teclado saiu da Oferenda, trocou entre foice e daga, passou pela chama dos Jazigos e chegou ao Pátio. Durante o confronto, a guarda fechada do Vigia do Pátio manteve seus 53 HP após o ataque leve. O forte baixou o Vigia para 33 HP e abriu a guarda. O HUD avisou **Guarda quebrada · ataque agora**, a telemetria registrou 43 ticks restantes na abertura e o estilo passou de D para C com 21 pontos. O Vigia foi derrotado e o melhor estilo conservou C.

A tentativa de captura de defesa perfeita não atingiu a janela no navegador. Os testes de simulação cobrem a defesa perfeita diante de `golem-check` e a quebra de guarda resultante. A evidência de navegador desta gravação cobre a ruptura com forte.
