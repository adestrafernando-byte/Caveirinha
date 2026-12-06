# V6 · Componente permissivo e experimento de trajetória

## Reavaliação das fontes

Os sete endereços continuaram públicos e acessíveis na consulta de 06/12/2026. Toziuha Night continuou arquivado. A consulta de metadados do GitHub omite as licenças dos três mods de Branden Wood. Os arquivos de licença consultados nas revisões registradas no [relatório da operação](OPERACAO-PESQUISA-E-LICENCAS.md) esclarecem o escopo.

| Fonte | Licença e limite de aproveitamento |
| --- | --- |
| [Castlevania SotN, decompilação comunitária](https://github.com/Xeeynamo/sotn-decomp) | AGPL v3 ou posterior no código indicado. A implementação do Caveirinha usa essa fonte para observação técnica. Binários e recursos do jogo comercial têm titularidade própria. |
| [Blasphemous Debug Mod](https://github.com/BrandenEK/Blasphemous.DebugMod) | MIT do mod em `docs/LICENSE.md`. Referência de instrumentação. O jogo e suas bibliotecas têm termos próprios. |
| [Blasphemous 2 Debug Mod](https://github.com/BrandenEK/BlasII.DebugMod) | MIT do mod em `docs/LICENSE.md`. Referência de separação visual entre caixas e sensores. |
| [Blasphemous 2 Modding API](https://github.com/BrandenEK/BlasII.ModdingAPI) | MIT da API em `docs/LICENSE.md`. Referência de bordas de entradas e fases da cena. A API depende do ecossistema Unity desse jogo. |
| [Toziuha Night](https://github.com/dannygaray60/toziuha-night-oota) | MIT para o código. Sprites, arte, música e outros recursos têm licenças próprias e ficam fora do aproveitamento. |
| [Hitstop](https://github.com/wrwcmaster/hitstop) | Licença de reutilização não identificada. Referência arquitetural de pausa de impacto, massa e feedback. |
| [Castle of Sorrow](https://github.com/flaviohbonfim/castle-of-sorrow) | Licença de reutilização não identificada. Referência arquitetural de fases do golpe e topologia de salas. |

## Experimento isolado

Testei o componente real `Phaser.Curves.CubicBezier`, acompanhado de `Phaser.Math.Vector2`, da versão 3.90 já fixada no laboratório sob MIT. O adaptador autoral [tongue-trajectory.mjs](tongue-trajectory.mjs) reaproveita a instância da curva, os vetores e um buffer de coordenadas. A cena fornece a origem e a ponta resultantes do estado do golpe. O traçado não altera a colisão, o alcance, o dano ou os tempos da simulação. [API da curva](https://github.com/phaserjs/phaser/blob/v3.90.0/src/curves/CubicBezierCurve.js) · [Licença MIT do Phaser](https://github.com/phaserjs/phaser/blob/v3.90.0/LICENSE.md)

O intervalo de amostragem usa a maior magnitude da segunda derivada da curva para limitar o erro da aproximação linear. No intervalo de curvaturas visuais testadas o limite configurado é de 0,6 px lógico. O limite de 32 segmentos protege a cena contra parâmetros extremos; fora da faixa testada, o erro pode ultrapassar a tolerância e o módulo informa a cota efetiva. A curva reta usa um segmento.

Bézier.js permanece uma opção MIT para curvas fora do Phaser. Simplify.js está disponível sob BSD 2-Clause e simplifica pontos já amostrados. A escolha do Phaser reaproveita a dependência e os avisos atuais, sem incluir bibliotecas adicionais nem uma etapa de simplificação depois da amostragem. O código dos sete projetos estudados permanece fora do componente. [Bezier.js](https://github.com/Pomax/bezierjs) · [Simplify.js](https://github.com/mourner/simplify-js) · [Avisos atuais do laboratório](OPERACAO-PESQUISA-E-LICENCAS.md#proveniência-da-operação)

## Evidências

Execute em `lab/`:

```sh
node --test tongue-trajectory.test.mjs
CAVEIRINHA_TONGUE_BENCH=1 node tongue-trajectory.test.mjs
```

| Medição | Variante fixa | Variante adaptativa |
| --- | ---: | ---: |
| Segmentos nas nove poses de teste | 216 | 44 |
| Redução de segmentos enviados ao traçado | — | 79,6% |
| Erro máximo da posição da polilinha por parâmetro, com 1.024 amostras de referência por pose | — | 0,556 px |
| Mediana de 100.000 projeções, nove rodadas no Node.js 24.22.3 | 11,37 ms | 10,20 ms |

A referência fixa usa 24 segmentos por pose. Os nove casos variam distância, altura, sentido e curvatura. O microbenchmark aquece os dois caminhos, alterna sua ordem e reutiliza vetores e buffer nas duas versões. Registra custo de projeção em CPU e quantidade de segmentos, sem medir renderização, frame time do jogo ou Android físico. Os testes também verificam as duas pontas, o reúso de memória e a emissão de um traçado com a cor e a espessura solicitadas.
