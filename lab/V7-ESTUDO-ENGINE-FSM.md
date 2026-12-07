# Caveirinha V7 · Motor e arquitetura de missões

**Decisão recomendada.** Manter Phaser 3.90 na apresentação e separar a máquina de estados de missão da entrada, do combate a 60 Hz e da gravação. Um teste isolado com Canvas direto encontrou diferenças pequenas no tempo de preparação da renderização. Um teste da XState provou que o modelo da missão pode ser restaurado de um estado serializado. A tabela autoral já atende ao fluxo verificado com menos dependências e permite controlar a migração de saves.

## Experimento de renderização

O ensaio executou o Phaser 3.90.0 real em WebGL e Canvas, além da API Canvas 2D do navegador. As três variantes desenharam os mesmos 48 sprites em movimento, quatro camadas de fundo e piso a 960 × 540, DPR 1. A medição cronometrou apenas atualização da posição visual, chamadas de desenho e submissão do navegador. Usou Chromium 156.0.8078.79 headless no Debian 13 do workspace, CPU AMD EPYC 9V74 e WebGL ANGLE/SwiftShader por software. Houve 30 quadros de aquecimento e 180 medidos por variante, em duas rodadas de ordem inversa. [Fonte do Phaser](https://github.com/phaserjs/phaser/tree/v3.90.0) · [API Canvas](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D)

| Variante | CPU mediana, rodadas 1 e 2 | CPU P95 | Intervalo de quadro P95 | Quadros acima de 33,4 ms |
| --- | ---: | ---: | ---: | ---: |
| Canvas 2D direto | 0,10 / 0,10 ms | 0,20 / 0,20 ms | 16,7 / 16,8 ms | 0 / 0 |
| Phaser Canvas | 0,20 / 0,30 ms | 0,30 / 0,50 ms | 16,7 / 16,7 ms | 0 / 0 |
| Phaser WebGL, SwiftShader | 0,10 / 0,10 ms | 0,30 / 0,20 ms | 33,4 / 33,4 ms | 8 / 10 |

O custo de preparação medido do Phaser Canvas ficou até 0,30 ms acima do direto no P95. A medição tem resolução de aproximadamente 0,1 ms. O WebGL por software perdeu cadência apesar do baixo custo de preparação em JS. O resultado serve para identificar uma restrição desta infraestrutura e ilustrar a diferença entre tempo de submissão e entrega do quadro. Ele não estima custo da GPU de Android, aquecimento, som, coleta de lixo de combate ou comportamento de texturas e efeitos da Travessia.

O binário Godot 4.7.2 estava disponível no workspace. A comparação aqui usa Canvas 2D no mesmo navegador. Medidas do Godot headless envolveriam outro renderer e outra infraestrutura de quadro. Se um lançamento Android nativo se tornar prioritário, testar uma sala representativa em Godot exportada para o mesmo aparelho usado no Phaser. O Godot usa MIT, com avisos próprios de componentes de terceiros. [Licença Godot](https://godotengine.org/license/) · [Demos oficiais](https://github.com/godotengine/godot-demo-projects)

## Experimento de máquina de estados

A XState 5.24.0 foi instalada em `/tmp/caveirinha-v7-xstate` com scripts de instalação desativados. Modelei cinco estados de missão e a mesma sequência em uma tabela de transições JavaScript. O teste comparou cada estado após dez eventos, incluindo tentativas fora de fase, e verificou que a XState restaura um snapshot JSON em `recompensa` e segue para `explorar` após a coleta. Foram sete rodadas alternadas e 100.000 transições por amostra, com aquecimento em Node.js 24.22.3. [XState e licença MIT](https://github.com/statelyai/xstate)

| Variante | Mediana de 100.000 transições | Benefício verificado |
| --- | ---: | --- |
| Tabela JavaScript autoral | 1,72 ms | Mesmas transições e descarte dos mesmos eventos inválidos |
| XState com `getNextSnapshot` | 648,96 ms | Modelo declarativo e restauração do snapshot oferecida pela biblioteca |

A comparação inclui a criação de snapshots da XState e compara uma missão simples, com o mesmo conjunto de transições. Ela não compara efeitos de entrada e saída, atores assíncronos ou regiões paralelas. A diferença representa cerca de 0,0065 ms por evento da XState no ensaio e teria pouco peso quando acionada somente por interação de campanha. Ainda assim, o custo de dependência e de adaptação do save não se justifica no fluxo atual. Se campanhas posteriores exigirem estados paralelos, visualização de grafos ou coordenação assíncrona, reavaliar com essas necessidades.

## Arquitetura autoral para RPG e FSM

1. **Combate efêmero.** A simulação mantém ação atual, fase, invulnerabilidade e registro de contatos. A matriz de golpes decide a transição pelo comando, pelo acerto e pela janela em ticks. A missão consome eventos resolvidos, como chefe derrotado, sem inspecionar o desenho da caixa como fonte de verdade. [Relatório de padrões e licenças da Operação](../../Caveirinha-V6/lab/OPERACAO-PESQUISA-E-LICENCAS.md)
2. **Fluxo de missão.** Usar estados explícitos de exploração, conversa, encontro, recompensa, entrega e retorno. A função de transição recebe eventos tipados por convenção, como `falaAvancada`, `encontroVencido` e `recompensaColetada`. Produzir efeitos como trocar sala, reproduzir fala ou salvar após validar a transição. O controlador de exibição traduz ações e objetivos para HUD e teclado/toque. [Referência statecharts](https://www.w3.org/TR/scxml/)
3. **Progressão RPG.** Persistir IDs estáveis e dados mínimos. Salvar checkpoint, recompensas reivindicadas, inventário/equipamento, habilidades e maestria. Derivar a especificação do golpe da arma equipada quando a ação começa e manter esse retrato durante a instância, evitando que trocar equipamento altere dano já emitido. Manter a maestria exclusiva de armas desbloqueadas e chaves de recompensa idempotentes.
4. **Gravação.** Preservar o formato V6 na migração. Resolver versões e campos inválidos em uma única fronteira de leitura. Registrar progresso quando um evento persistente muda dados, nunca por HUD ou posição renderizada. Confirmar que restaurar no meio de um encontro devolve um checkpoint coerente e que repetir evento legítimo não duplica arma, recompensa ou XP.
5. **Critério de motor.** Medir o mesmo roteiro de sala, combate, transição e efeitos em um Android físico. Registrar P50/P95 do intervalo de quadro, custo sim/render separados, taxa acima de 33,3 ms, latência do gesto, memória e queda após aquecimento. Uma candidatura a migração precisa reproduzir jogabilidade, suporte a áudio/multitoque, restauração de save e ferramentas de autoria no mesmo escopo.

## Reprodução e licenças

O experimento é separado do jogo. A pasta contém o Phaser 3.90 copiado da dependência instalada com o aviso MIT. Os sprites geométricos do ensaio foram desenhados pelo código local. A XState também é MIT e ficou fora da build. As fontes comerciais e reimplementações comunitárias dos jogos comparados permanecem referências de comportamento. [Phaser e licença MIT](https://github.com/phaserjs/phaser/blob/v3.90.0/LICENSE.md) · [Rastreabilidade das sete fontes](../../Caveirinha-V6/lab/V6-COMPONENTE-E-LICENCAS.md)

```sh
node run.mjs
node run.mjs webgl phaser-canvas canvas
npm --prefix /tmp/caveirinha-v7-xstate install xstate@5.24.0 --ignore-scripts --no-audit --no-fund --no-package-lock --save-exact
node fsm.mjs
```

O teste de navegador exige Chromium e Python e usa servidor apenas em loopback. O estudo não modifica arquivos de código ou dependências do Caveirinha.
