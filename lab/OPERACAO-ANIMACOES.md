# Laboratório · Operação das animações

O laboratório usa cinco atlas. O renderizador segue o tick da simulação e seleciona primeiro o identificador do golpe, depois o estado com arma e então o estado geral. Os clipes sem material dedicado usam as poses provisórias existentes. Simulação, posição de colisão e janelas de dano permanecem sob responsabilidade de `simulation.mjs`.

| Atlas | Proveniência | Cobertura |
| --- | --- | --- |
| `actors.webp` | 26 quadros recortados da Alfa 0.4 de Fernando Blue Wolf, com correções de resíduos, alinhamento e escala | Espera e corrida de Caveirinha e Gato. Foice `f-01` a `f-03` e daga `d-01` |
| `motion.webp` | 22 quadros de teste gerados com as referências recuperadas e normalizados para o laboratório | Cambalhota, decolagem, salto, queda, pouso, `d-02`, `d-03` e `f-05` |
| `response.webp` | 20 poses derivadas do atlas da Alfa por reenquadramento, inclinação e compressão com os pés ancorados | Guarda, defesa perfeita, dano, troca em ambos os sentidos, preparação e golpes pesados de foice e daga |
| `gait.webp` | 12 quadros ImageGen normalizados a partir de `attack_00.png` e `hero-run.png` | Corrida em ciclo, com fase proporcional à velocidade e elevação reservada aos quadros de suspensão |
| `scenes.webp` | 14 poses derivadas de `girl_00–03`, `shadow.png` e `golem.png` da Alfa | Acompanhamento da garota e silhuetas/reações de Sombra e Golem |

## Lote de respostas

| Estado ou ação | Quadros da Alfa reutilizados | Sequência de apresentação |
| --- | --- | --- |
| `guard-foice`, `guard-daga` | `attack_08` em ambos. Posição de arma de `attack_01` ou `attack_09` | Firma os pés em 2 ticks. Mantém a arma em guarda enquanto a simulação sustenta o estado |
| `parry-foice`, `parry-daga` | `attack_02` ou `attack_11` para o rebate. Usa a guarda correspondente e `attack_08` no retorno | Rebate 3, guarda 2, recompõe 3 |
| `hurt` | `attack_00` inclinado em dois graus, seguido por duas variantes de `attack_07` | Recuo 3, perda de postura 5, retomada 5, apoio 5 |
| `swap-foice`, `swap-daga` | `attack_01` e `attack_09` para mostrar a arma de saída/entrada. `attack_08` no gesto intermediário | Retira ou recolhe em 2, fecha em 3, apresenta nova arma em 4 |
| `charge-foice`, `charge-daga` | `attack_08` e `attack_04` ou `attack_09` | Firma a base em 2 ticks e sustenta a pose carregada. Os efeitos de carga refletem o estado mecânico |
| `f-08`, Ceifa de lastro | Duas derivações de `attack_04`, seguidas por `attack_05`, `attack_06` e `attack_07` | Preparação 8+5, contato 5, recuperação 9+10 |
| `d-06`, Estocada de impulso | Duas derivações de `attack_09`, seguidas por `attack_10`, `attack_11` e `attack_07` | Preparação 4+3, contato 4, recuperação 6+6 |

As poses desse lote reaproveitam pixels e acessórios da Alfa. As sequências, tempos e transformações são adaptações para o protótipo atual. A foice e a daga mantêm os efeitos azuis já compostos nos quadros da Alfa. Nos pesados, a cena conserva um sinal suplementar na extremidade da área ativa para comunicar o alcance da simulação.

## Reprodução e verificação

Execute na pasta `lab/` com Python 3 e Pillow com suporte a WebP.

```sh
python build-original-atlas.py /caminho/para/Alfa-0.4/assets
python build-response-atlas.py
python build-scenes-atlas.py /caminho/para/Alfa-0.4/assets
python build-gait-atlas.py /caminho/para/prancha-ImageGen.png
```

`build-response-atlas.py` lê `actors.webp` e `actors.json` e grava `response.webp` lossless, `response.json` e `response-clips.json`. As células de 112×96 preservam o pivô (56, 78). O script rejeita clipe sem quadro, quadro sem clipe e recorte que encosta na borda da célula. Os mapas, recortes e poses da distribuição Alfa continuam preservados fora das exportações.

Ao revisar a folha, conferir cabeça, mãos, arma e apoio em cada quadro, em ambos os sentidos. Em execução, conferir a guarda e a troca por arma, a duração do dano e a caixa nos quadros ativos de cada pesado. Se o atlas opcional falhar, validar os clipes anteriores e as substituições. `f-04`, `f-06`, `f-07`, `d-04`, `d-05` e `d-07` ainda têm lacunas de poses dedicadas neste conjunto. [Plano de produção visual](../design/caveirinha/RECUPERACAO-E-PRODUCAO-VISUAL.md)
