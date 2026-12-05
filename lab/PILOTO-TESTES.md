# QA do piloto com artes recuperadas

Execução de 05/12/2026 no laboratório 0.1.0, com Node.js 24.22.3, Phaser 3.90.0 e Chromium headless 156.0.8078.79 em Debian 13. A validação usou as cenas reais do Phaser via DevTools e enviou eventos de teclado e toque pelo navegador. Os testes em Chromium foram feitos em computador com dimensões e toque emulados.

| Teste | Resultado observado |
| --- | --- |
| Simulação | **7/7** em `node lab/simulation.test.mjs`. Limites de arena, salto duplo, alcance e dano único, combo da foice em três elos, diferença no lançamento de inimigos, guarda e defesa perfeita, troca de arma e reinício. |
| Arena e recursos no Vite dev | **Passou.** Phaser carregou `original-actor-atlas`, `cemetery-backdrop` e `pilot-ground`. A captura mostrou o cenário recuperado, o chão e o Caveirinha em cena. Sprites iniciaram em `cav-idle-00` e `gato-idle-00`; as origens na cena acompanharam as coordenadas arredondadas do ator. |
| Movimento, espelhamento e Gato no Vite dev | **Passou.** A/D mudou posição, quadro de corrida e espelhamento do Caveirinha sem perder a âncora. O Gato se deslocou atrás do jogador, com espelhamento coerente com sua direção. O companheiro permaneceu fora da lista de atores da simulação de combate. |
| Foice e daga no Vite dev | **Passou.** J exibiu um quadro do clipe `f-01`, Q trocou a arma e o HUD para Daga e J exibiu um quadro do clipe `d-01`. R reiniciou com Foice. O atlas resolveu todos os quadros referenciados nos quatro clipes, com contagens 5/4/5/4 para `f-01`, `f-02`, `f-03` e `d-01`. O encadeamento completo foi exercitado na simulação Node. |
| Controles e layout no Vite dev | **Passou.** Em 844 × 390, o canvas ficou contido e centralizado após redimensionamento e recarga. Direção, salto e ataque registraram três toques simultâneos, o jogador saltou e a soltura limpou os botões mantidos. Em 390 × 844 o controle de ataque permaneceu no viewport e em 320 × 568 não houve rolagem horizontal. A execução aprovada não registrou exceções nem mensagens console.error. |
| Empacotamento | **Compilou.** `npm --prefix lab run build` gerou um único `dist/index.html` com 1.574.404 bytes. A política deste Chromium rejeitou o protocolo `file://` com `ERR_BLOCKED_BY_ADMINISTRATOR`. Em andamento a validação do mesmo artefato em servidor de teste loopback. |

Em aparelho físico, continuam pendentes o alcance dos polegares, a latência percebida, a leitura das poses originais contra fundos escuros e a abertura do arquivo diretamente pelo Chrome Android. O ensaio cobre o laboratório e o comportamento visual do Gato. A percepção, a montaria, a campanha e o restante do arsenal têm seus próprios casos futuros.
