# Validação do laboratório de combate

Este roteiro cobre a arena experimental em navegador. Os casos de entrega da primeira fase estão em [Engenharia e QA](../design/caveirinha/ENGENHARIA-E-QA.md).

## Reprodução

Na raiz do repositório, rodar `node lab/simulation.test.mjs` para ver cada cenário ou `npm --prefix lab test` para obter o resultado da suíte. Registrar versão do Node, revisão testada e saída. Abrir a URL do laboratório servida pelo ambiente para executar o roteiro de interface abaixo. Na planilha do teste, registrar navegador e sua versão, OS, dimensões do viewport ou resolução do dispositivo e taxa de atualização.

## Roteiro de navegador

| ID | Ação | Resultado esperado |
| --- | --- | --- |
| LAB-01 | Abrir a arena em Chromium desktop. Entrar com foco na página. | Arena, jogador, alvo, controles e indicadores carregados. Console livre de exceções de execução. |
| LAB-02 | Alternar esquerda/direita, saltar e acionar o segundo salto. | Movimento e inversão visíveis. Segunda elevação durante a queda ou subida. Novo salto no ar depende de pouso. |
| LAB-03 | Aproximar o alvo e encadear ataques. Repetir a distância maior. Trocar de arma conforme a indicação da interface. | Acerto e reação com alcance válido. Fora de alcance, golpes não alteram a vida do alvo. Arma indicada acompanha a ação e muda o padrão. |
| LAB-04 | Esquivar e defender em momentos diferentes do ataque do alvo. Usar reinício. | O resultado varia com as janelas. Reinício restaura o estado inicial. |
| LAB-05 | Redimensionar de desktop para celular em paisagem e em retrato. | Arena permanece visível e os controles seguem utilizáveis sem rolagem acidental. |

Para a etapa posterior que ativar a transformação espectral, aplicar QA-12 de [Engenharia e QA](../design/caveirinha/ENGENHARIA-E-QA.md#casos-de-qa-planejados).

## Roteiro em Android físico com Chrome

1. Abrir a URL com a tela em paisagem. Executar LAB-01 a LAB-05 usando os controles de toque da interface.
2. Com o polegar esquerdo sustentando a direção, tocar salto e ataque com a mão direita. Manter direção durante a soltura de ataque. Verificar que o deslocamento segue até soltar a direção.
3. Repetir com três contatos simultâneos. Deslizar um contato para fora do botão, provocar cancelamento alternando a aba e retornar à arena. Verificar que as entradas foram liberadas.
4. Girar o aparelho e verificar escala dos controles, legibilidade do HUD e porções escuras da arena. Repetir com barra de navegação expandida e recolhida.
5. Gravar um vídeo curto de cada falha, com aparelho, SO, build, navegador e passos. Emulação de toque no desktop fornece evidência separada de aparelho físico.

## Evidências da execução

Execução em 04/12/2026 com os arquivos do laboratório 0.1.0 no checkout de trabalho.

| Superfície | Ambiente e resultado observado |
| --- | --- |
| Simulação | Node.js 24.22.3. Sete cenários passaram. Limite de arena e movimento, exigência de nova entrada para o pulo duplo e bloqueio do terceiro salto, alcance e dano único por golpe, três elos da foice, diferença de lançamento entre Quiumba e Guardião, guarda comum e defesa perfeita contra golpes bloqueáveis e dano de golpe indefensável, troca e reinício. |
| Chromium em desktop | Chromium 156.0.8078.79 headless em Debian 13, viewport de 1280 × 720, build em Vite dev. A arena e o canvas iniciaram. Movimento, troca de arma e reinício responderam às teclas D, Q e R. |
| Chromium com toque emulado | Mesmo Chromium, paisagem 844 × 390 e retrato 390 × 844 com densidade 2. Direção, ataque e salto foram reconhecidos simultaneamente em paisagem, a simulação iniciou o salto e a soltura limpou as ações visuais mantidas. O botão de ataque ficou dentro do viewport em retrato. Nenhuma exceção JavaScript foi capturada no teste de navegador. |
| HTML de produção | Servido por HTTP local e aberto no Chromium. Arena, HUD e troca de arma por teclado passaram sem requisições externas nem exceções JavaScript. A política do navegador Cloud bloqueou a abertura direta via `file://`. |

Ficam pendentes o roteiro em Android físico, a avaliação de sensação e legibilidade com jogadores e os casos da primeira fase que dependem de exploração, campanha ou transformação espectral.

## Demonstração visual

Na revisão visual, os sete casos de simulação passaram com `simulation.mjs` idêntico ao da branch anterior. No Chromium emulado, verificamos a arena inteira após redimensionar de desktop para 844 × 390 e após recarregar já em paisagem. Em retrato, verificamos 390 × 844 e 320 × 568. O teste em paisagem confirmou direção, ataque e salto simultâneos, salto iniciado e liberação dos comandos. O desempenho de longo prazo e o conforto em Android físico continuam por medir.
