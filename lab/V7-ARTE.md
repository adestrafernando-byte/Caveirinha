# Travessia V7 · Celina e Abel

Celina e Abel têm quatro poses provisórias cada em `v7-spirits.webp`. O lenço, a saia e o cesto dão a Celina, antiga vendedora, um contorno compacto e aberto na altura da cintura. O antigo guarda Abel tem cabeça curvada, boné, chaves e sobretudo estreito e longo. Esses detalhes distinguem os NPCs mesmo em escala reduzida e em tons de cinza.

A folha ImageGen usou `girl_03.png` e `joana.webp` da Alfa como referência de escala, materiais e tratamento visual. Celina e Abel são artes novas. Os originais e os atlas anteriores foram preservados. A folha foi conferida antes de recortar e alinhar os pés no pivô (32, 68) de células de 64×80.

| Família | Estado | Pose e duração |
| --- | --- | --- |
| `celina` | `idle` | Espera, cesta junto ao quadril |
| `celina` | `walk`, `run`, `follow` | Três poses compartilhadas em ciclo de 8, 7 e 8 ticks |
| `abel` | `idle` | Espera de cabeça baixa, chaves à frente |
| `abel` | `walk`, `run`, `follow` | Três poses compartilhadas em ciclo de 10, 9 e 10 ticks |

Os sprites têm transparência e mantêm iluminação, partículas e aura na apresentação da cena. A integração é opcional no loader. A cena pode exibir um marcador procedural se a textura, o mapa do atlas ou o mapa de clipes estiver indisponível.

## Fonte e reprodução

[Folha original Celina e Abel](../../generated_images/exec-d614662c-f435-4ad6-bbe9-46cd785c08e8.png) · SHA-256 `197389e380edbc269f960bbcc26c64d1a99826a90c24ac49e2ba983ccbb043f5`.

Em `lab`, use Python 3 e Pillow com suporte a WebP.

```sh
python build-spirit-atlas.py /caminho/para/celina-abel.png
```

O script preserva a folha e exporta um atlas WebP lossless com metadados Phaser e clipes. A validação de movimento durante a escolta, retratos de diálogo dedicados e ajustes de leitura em Android físico ficam para a revisão integrada.
