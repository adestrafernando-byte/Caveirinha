# Desempenho da Travessia V4

A V4 normal entregou aproximadamente **39% mais quadros por segundo** que a Operação nos dois perfis headless. Sobre a V4 normal, o perfil leve acrescentou **9,2% no desktop** e **11,5% no Android emulado**. A vantagem se repetiu nas duas passagens de cada condição.

| Perfil | Build e variante | Quadros/s, duas passagens | Média | Intervalo p95, duas passagens |
| --- | --- | ---: | ---: | ---: |
| Desktop | Operação | 23,90 / 22,86 | 23,38 | 66,7 / 66,7 ms |
| Desktop | V4 normal | 33,18 / 31,81 | 32,50 | 50,1 / 50,1 ms |
| Desktop | V4 leve | 34,68 / 36,30 | 35,49 | 50,0 / 50,0 ms |
| Android emulado | Operação | 23,23 / 22,93 | 23,08 | 66,7 / 66,7 ms |
| Android emulado | V4 normal | 32,67 / 31,74 | 32,21 | 50,1 / 50,1 ms |
| Android emulado | V4 leve | 35,30 / 36,52 | 35,91 | 50,1 / 50,0 ms |

Manter a V4 normal como padrão e oferecer `?perfil=leve` quando houver necessidade de reduzir a carga visual. A variante leve tem ganho mensurável nesta bancada. A meta de 60 quadros/s permanece por validar em aparelho físico, incluindo a arena do chefe e condições térmicas reais.

## Procedimento

Em 05/12/2026, o mesmo Chromium 156.0.8078.79 abriu os builds em servidor estático loopback, com WebGL/SwiftShader, Debian 13 e quota de dois núcleos de CPU. As janelas de 8 s rodaram na Oferenda após o diálogo, com armazenamento limpo, cache HTTP desativado, espera inicial de 1,8 s e sequência idêntica de movimento, ataque, salto, esquiva, troca e forte. A ordem em cada viewport foi Operação → V4 normal → V4 leve → V4 leve → V4 normal → Operação. O desktop usou 1280 × 720, DPR 1, e o Android emulado, 844 × 390, DPR 2. O tamanho efetivo do canvas permaneceu igual entre versões em cada perfil, aproximadamente 942 × 530 e 476 × 268 pixels CSS.

O DevTools registrou callbacks de `requestAnimationFrame` e quadros em que o WebGL limpou o canvas do jogo, deduplicados dentro do callback. As duas cadências coincidiram. A gravação rodou separada. A primeira tentativa foi descartada ao detectar dois navegadores headless concorrendo pela CPU. A bateria final executou com um navegador de teste e não capturou exceções JavaScript. O JSON exportado chama-se `Caveirinha-V4-Bancada.json`.

| Build | HTML, bytes | gzip local, bytes | SHA-256 |
| --- | ---: | ---: | --- |
| Operação | 2.122.715 | 959.480 | `7bb37515147bb29a669c378388429acf5f446822e1afa0e23117d9fe3c1f6cdb` |
| V4 | 2.192.491 | 1.007.421 | `114cfdd633f76f8a9547e9c87cd3a88e03f3b39982e1e0f2b2c6a2c7c32470a3` |

A comparação entre builds mede a versão inteira. A comparação normal/leve varia apenas o perfil visual na V4. A bancada representa uma janela de carga na Oferenda e não capta o ritmo de apresentação de um painel físico nem a pior carga dos encontros. A confirmação em Android deve registrar modelo, versão de Chrome, temperatura, modo de energia e frequência da tela, com teste no Pátio e na Arena.

## Leitura da regressão anterior

A queda histórica de 21,53 para 16,79 rAF/s veio de outra rodada emulada. A repetição controlada acima alterou o recorte para comparar as duas versões no mesmo local e encontrou 23,08 quadros/s para a Operação no Android emulado. Os dois valores da Operação mostram como o recorte, a carga do host e o método influem na medição. A causa exata da diferença histórica entre V2 e V3 permanece aberta.

A V4 reduz trabalho de apresentação no perfil normal, evitando redesenhar o HUD invisível, atualizar propriedades idênticas dos sprites e processar a arte de reserva quando o atlas está disponível. O perfil leve reduz conjuntamente neblina, sombras, partículas e frequência de atualização do fundo. O ganho adicional de 11,5% no Android emulado demonstra que esse conjunto de camadas tem custo mensurável. O teste não separa o custo de cada camada, nem mede pico de memória ou custo de colisão em uma arena cheia. A comparação sustenta manter o Phaser neste ciclo. Antes de propor migração, medir cada efeito isoladamente e coletar tempo de quadro, memória e pressão térmica em aparelho físico.
