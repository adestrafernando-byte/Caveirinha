# Travessia V6 · Demônio da Fenda e língua-chicote

Dois atlas opcionais acrescentam 20 poses ao laboratório. As referências recuperadas de Caveirinha, Gato, Sombra e Golem foram preservadas. O Demônio da Fenda recebeu uma silhueta própria, com crista mineral, corpo rasteiro, olho rubro e língua carmim. As poses de Caveirinha partiram do capuz, cruz, proporções e roupa encontrados na Alfa. As duas folhas ImageGen são artes provisórias para validação jogável.

| Atlas | Família e conteúdo | Tratamento |
| --- | --- | --- |
| `v6-demon.webp` | `demonio`. Espera, passada, preparações e contatos de estocada de língua, bote e varredura baixa, recolhimento, dano, rendição e retomada | 12 células de 208×112, pivô (56, 90). Nas poses de estocada e varredura, a faixa da língua foi redimensionada separadamente para alcançar 145 e 135 px |
| `v6-whip.webp` | `caveirinha`. Oito poses que cobrem espera, preparação, contato, acompanhamento, ataque no ar, laço, arremesso e retomada | 8 células de 112×96, pivô (56, 78). A língua estendida é renderizada pela curva de jogo, com início marcado na empunhadura de cada quadro |

As poses do demônio se distinguem antes do contato. A estocada ergue a cabeça e estende a língua acima do piso. O bote comprime as pernas e avança com o tronco inteiro. A varredura abaixa o corpo e passa a língua junto ao piso. As três ações têm poses separadas e o loader aplica cada uma pelo par `attackId:state`. O recorte de rendição apoia o corpo em um joelho.

A arma utiliza clipes `l-01` a `l-07` e variantes da guarda, defesa perfeita, preparação e espera. Alguns gestos são compartilhados e retomados com tempos distintos. `l-03` usa uma pose aérea sustentada, com a curva dinâmica conduzindo o contato. Os sete clipes têm a duração de preparação, contato e recuperação sincronizada com a simulação. Os offsets da mão espelham com a direção do ator. Quando os atlas opcionais estão indisponíveis, o loader continua avaliando os atlas anteriores e a apresentação procedural.

## Fontes e exportação

- [Folha do Demônio da Fenda](../../generated_images/exec-2bb192c2-ebcd-4d27-a0a2-42eb04567d1a.png), 1448×1086, SHA-256 `b7e62f8f877a6aee7173ed4c42c627e7a17dc1fd4d2fe17a559784190eebf8a3`
- [Folha de Caveirinha com língua-chicote](../../generated_images/exec-092d7b30-d9c1-47be-822b-e31f86f30d82.png), 1774×887, SHA-256 `fb5da746f1fc637a5494410c78c96947474f19d545cad9389cb824f51d70dc45`

Na pasta `lab`, execute com Python 3 e Pillow com suporte a WebP.

```sh
python build-demon-atlas.py /caminho/demonio.png
python build-whip-atlas.py /caminho/caveirinha-chicote.png
```

Os scripts leem as folhas e escrevem arquivos WebP lossless e JSON em `assets/originals`. Os PNGs-fonte seguem preservados. Os resultados foram conferidos por folha e por metadados. Aprovação visual em movimento, legibilidade em aparelho físico e ajustes finos da mão durante as transições continuam etapas de produção.
