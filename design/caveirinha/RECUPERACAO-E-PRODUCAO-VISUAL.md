# Recuperação de originais e pedidos de produção visual

Fila operacional para a primeira fase de **Exu Caveirinha e o Gato — A Travessia**. A busca pelo material original no workspace, nas branches do repositório privado, nos releases, nos artefatos de Actions e nos anexos de e-mail com os nomes do projeto ficou sem correspondências. O fundo novo da demonstração é um recurso gerado para testar a composição da arena. As medidas e quantidades abaixo são propostas de produção. Escolher a escala definitiva após comparar os originais, medir as poses no jogo e conferir sua leitura no celular.

Fontes de trabalho — [inventário](INVENTARIO-DE-FONTES.md), [revisão mestre e backlog](REVISAO-MESTRE.md), [arte e áudio](ARTE-E-AUDIO.md), [combate e movimentação](COMBATE-E-MOVIMENTACAO.md), [narrativa e fase](NARRATIVA-E-FASE.md) e [engenharia e QA](ENGENHARIA-E-QA.md).

## Originais a recuperar, em ordem de dependência

1. **As 47 artes conceituais declaradas e as pranchas de poses.** Recuperar os arquivos nativos e suas exportações, agrupados pelos nomes originais e sem renomear ou corrigir arquivos-fonte. Verificar se as pranchas integram a contagem 47. Numerar o catálogo após acesso, uma linha por arquivo e uma coluna separada para equivalência entre versões ou duplicatas.
2. **Caveirinha, Gato e foice.** Encontrar a folha de identidade de cada protagonista, vistas laterais, detalhes assimétricos, escala relativa, paletas e modelo da foice com pontos de empunhadura. Identificar revisões aprovadas, candidatas e divergentes. Distinguir a montaria guerreira e o Gato companheiro.
3. **Arsenal e forma espectral.** Recuperar estudos da daga, corrente, punhos, garras, asas, foice espectral e transformação, inclusive desenhos do verso, encaixes e variantes. Catalogar o que for apenas citado quando o desenho não estiver entre os recuperados.
4. **Protótipo v3 e Reconstrução Alfa 0.4.** Recuperar pacotes completos com fontes, builds, arquivo de configuração, dependências, atlas, imagens, dados de animação, sons e crédito de autoria. Preservar as versões em diretórios separados. Extrair e atribuir os recursos ao protótipo de origem. Associar as evidências somente depois de abrir a versão correspondente.
5. **Fontes de narrativa e produção.** Localizar `Prompt_Caveirinha_Game_Studios.md`, `LEIA-ME.txt` da Reconstrução Alfa 0.4 e `Caveirinha_Estudo_e_Roteiro.pdf`. Catalogar roteiros, retratos e as referências de Joana, garota, Anjo, ofertório, Portão, cruzeiro, chamas e vibrações. Na leitura do PDF, salvar índice de página para cada referência reaproveitável.
6. **Inimigos, mapas e efeitos.** Recuperar originais do Quiumba, Guardião do Esquecimento e outras criaturas se existirem, bem como mapas, tiles, colisores, efeitos, interfaces, fontes, composições e arquivos sonoros por evento. Conferir se há arquivos separados ou recursos embutidos nas builds.
7. **Proveniência.** Relacionar caminhos, hash, versão, criação e direitos de uso. Manter fonte original em cópia de trabalho protegida e exportações em área derivada. Para cada pedido abaixo, registrar cobertura por conceito, prancha reaproveitável, sprite exportado, clipe integrado ou validado. Emitir pedido apenas para a diferença entre cobertura recuperada e cobertura necessária.

## Como emitir um pedido

Anexar somente as referências Blue Wolf pertinentes e registrar seus IDs. Unir o texto da coluna **Pedido** à ficha comum desta seção e à ficha de cor aprovada. Entregar o número proposto de desenhos após conferência das poses-chave. Começar com até quatro poses por clipe. Recortar e completar os intermediários depois que a pose-chave passar em escala real. Os números contam desenhos, enquanto tempos de jogo e eventos vêm da matriz de combate.

**Ficha comum de personagem.** Perfil lateral ortográfico à direita, pose inteira, escala uniforme, pixel art 2D sombria, fundo realmente transparente, sem objeto fora da célula. Preservar anatomia, vestimenta, materiais, marcas, cor e proporções da referência anexada. Pés ou patas apoiados coincidem com a âncora nos quadros de contato, sem translado do personagem dentro do arquivo. Para saltos e flutuação, a raiz física continua fixa e a arte se desloca em torno dela. Incluir variante esquerda quando o espelhamento quebrar características próprias. Manter camada independente para arma, trilha e partículas quando aplicável.

| Código | Célula lógica | Âncora | Uso |
| --- | --- | --- | --- |
| `C` | 96×96 | (48, 80) | Caveirinha compacto |
| `F` | 128×96 | (64, 80) | Caveirinha com arma estendida |
| `G` | 48×32 | (24, 26) | Gato, base no apoio |
| `Q` | 64×64 | (32, 54) | Quiumba e garota, origem lógica inclusive em flutuação |
| `B` | 192×160 | (96, 136) | Guardião, Anjo, montaria e forma espectral |

**Ficha comum de exportação.** PNG RGBA8 sRGB, alinhado ao pixel, alfa zero nos cantos e escala inteira em filtragem nearest. Entregar original editável e exportação com nome por entidade, clipe e índice, como `char_caveirinha_f-01_000.png`. Registrar origem da referência, caixa de recorte, compensação do recorte, pivô, duração, eventos, mão ativa, mão de apoio, encaixes e área útil em JSON. Registrar espelhamento e variantes aprovadas. As paletas de ambiente propostas constam em [Arte e áudio](ARTE-E-AUDIO.md). As paletas dos protagonistas serão recuperadas das referências.

## P0 · Caveirinha e armas-base

| Nº | Recurso | Célula e desenhos | Pedido |
| ---: | --- | --- | --- |
| 1 | Piloto de identidade | `C` / `F`, uma folha | Coloque Caveirinha e sua foice originais lado a lado com escala idêntica. Mostre guarda lateral, posição de espera e empunhadura no contato. Marque mão principal, apoio, origem e extensão da lâmina. |
| 2 | `m-01` espera, partida, corrida, freio, virada | `C`, 4–6, 3–4, 6–8, 3–4, 2–3 | Separe cada ação. Transfira peso antes da partida, alterne passada, plante pé dianteiro ao frear e conserve o centro visual no repouso. Preserve volume ao virar. |
| 3 | `m-02` salto e pouso | `C`, 3–4 por trecho | Desenhe compressão, extensão, ápice, queda e absorção do pouso. Mova joelhos e quadril em torno da origem lógica. Entregue trechos independentes para duração variável. |
| 4 | `m-03` pulo duplo | `C`, 4–6 | Recolha pernas no segundo impulso, gire em silhueta curta e reabra o tronco para a queda. Mantenha o halo separado e marque seu quadro de emissão. |
| 5 | `m-04` cambalhota | `C`, 6–8 | Abaixe, gire com o volume do torso compacto, encoste a base e erga. Inclua o primeiro apoio que anuncia a retomada. |
| 6 | `m-05` guarda, perfeita, recuperação | `C` ou `F`, 3–5 por clipe | Erga a mão ou arma elegível até alinhá-la ao ataque frontal. Mostre pose de choque seco da perfeita e recuo distinto da defesa comum. Entregue estalo e contorno como efeitos separados. |
| 7 | `m-07` troca | `F`, 3–5 | Tire a arma anterior da linha de combate, leve a mão seguinte ao encaixe e ofereça uma base neutra que possa intercambiar com a entrada de cada arma. Marque quadro exato da troca do sprite. |
| 8 | `m-08` dano leve/pesado | `C`, 3–4 por dano e recuperação | Faça o corpo ceder sem deslocar a raiz. No pesado, aumente inclinação de ombro e perda de apoio, depois volte à pose de controle. |
| 9 | `m-09` queda e retorno | `C`, 6–8 queda, 4–6 retorno | Produza queda, dissolução em camada e recomposição no ponto do Cruzeiro. Entregue a última pose estável com os pés alinhados à primeira pose ociosa. |
| 10 | Aparição e comando do Gato | `C`, 6–8 aparição, 4–6 comando | Faça Caveirinha emergir em espírito preservando a silhueta de referência. Num clipe separado, crie gesto curto e claro de chamada ao Gato com mão livre. |
| 11 | Foice original, modelo | `F`, folha + 3 poses | Transcreva proporções, desenho da lâmina e haste a partir do original. Entregue vistas de guarda, extensão e recuperação com mãos marcadas na haste. |
| 12 | `f-01` arco de entrada | `F`, 6–8 | Arme atrás, varra à frente e segure a extensão no contato. Preserve o contorno da lâmina e deixe a última pose ligar à contravarredura. |
| 13 | `f-02` retorno | `F`, 6–8 | Cruze o cabo e suba em arco baixo com eixo de quadril firme. Termine com pé apoiado e arma pronta para elevar ou concluir. |
| 14 | `f-03` arco terminal | `F`, 8–10 | Baixe a base, gire com extensão ampla, marque a extremidade da lâmina e mostre travamento antes do retorno à guarda. |
| 15 | `f-04` elevador | `F`, 7–9 | Parta da haste baixa e conduza a lâmina para cima. Abra espaço acima do personagem, marque o contato ascendente e disponibilize a pose de início de perseguição. |
| 16 | `f-05` corte aéreo | `F`, 5–7 | Recolha as pernas, estenda o arco diagonal e retome o eixo. Entregue pose que conecte tanto à queda quanto ao mergulho. |
| 17 | `f-06` mergulho | `F`, 6–8 + 3–4 pouso | Eleve a foice, incline o corpo para a queda e leve a lâmina ao contato de baixo. Separe pouso e recuperação para a lógica interromper o mergulho no chão. |
| 18 | `f-07` contra | `F`, 5–7 | Recue a haste, conduza o pomo adiante e encerre com arco mais curto que o ataque comum e retorno à base de defesa. |
| 19 | `d-01` estocada e `d-02` retorno | `F`, 4–6 por clipe | Faça primeiro uma estocada estreita com avanço do ombro e recolhimento, depois um corte invertido com pulso cruzado. Marque a ponta e o contato de cada clipe. |
| 20 | `d-03` aéreo | `F`, 4–6 | Dobre joelho, estenda braço em linha curta e retome eixo sem confundir o arco com a foice aérea. |
| 21 | `d-04` entrada e `d-05` contra | `F`, 3–5 entrada, 5–6 contra | Mostre a troca com mão livre e passo à frente. No contra, desvie pulso, estoque breve e pise de volta na diagonal. |

## P0 · Gato, criaturas e cenas

| Nº | Recurso | Célula e desenhos | Pedido |
| ---: | --- | --- | --- |
| 22 | `t-01` Gato companheiro | `G`, 4–6 espera, 6–8 deslocamento, 3–4 por transição | Com o original anexado, desenhe espera, caminhada, trote, virada, parada, salto e pouso. Marque os apoios de cada pata e preserve a continuidade da cauda. |
| 23 | `t-02` percepção | `G`, 4–6 por gesto | Separe miado, alerta (orelha e cauda) e indicação (focinho e passo). Congele uma pose final que aponte para o caminho mesmo com o jogo mudo. |
| 24 | `t-03` afastar espírito | `G`, 4–6 | Recolha tronco, arqueie o dorso, sibila e relaxe. Deixe o pulso baixo em camada própria. |
| 25 | `q-01` Quiumba candidato | `Q`, 6–8 ataque, 3–6 por outro trecho | Faça surgimento rente ao piso, rastejo, recuo preparatório, investida e retomada. O ponto de maior contração precisa aparecer desde o primeiro ataque. |
| 26 | `q-02` Quiumba candidato | `Q`, 3–6 por reação, 6–8 dispersão | Separe recuo leve, quebra de postura, subida, suspensão, queda e dispersão. A pose suspensa precisa ler claramente antes do segundo golpe do jogador. |
| 27 | Guardião, entrada e locomoção | `B`, 5–8 por clipe | Teste uma silhueta alta, entrada, guarda e passo com arma/apoios dentro da célula. Usar a aparência primária quando recuperada. Proposta de forma final depende da direção. |
| 28 | Guardião, varredura | `B`, 8–12 | Plante o pé, arraste o braço de ataque para trás, mostre a passagem de contato, termine em recuperação com um lado exposto. |
| 29 | Guardião, fissura | `B`, 8–12 | Eleve os braços, marque o ponto de impacto vertical e crave o golpe no piso. Mantenha aviso de faixa e onda em trilhas separadas do corpo. |
| 30 | Guardião, avanço | `B`, 8–12 | Abaixe o tronco, raspe o chão, trave direção, salte no avanço e exponha a guarda ao frear. Marque o apoio em que a direção fica travada. |
| 31 | Guardião, reações e fase 2 | `B`, 5–8 por reação, 8–12 transição, 10–14 derrota | Entregue reações curtas de dano, ressonância e abertura vulnerável. Para fase 2, altere a guarda e mostre luz distante do piso. Prepare queda e dissipação com fim de cena distinto do dano ordinário. |
| 32 | Garota sem nome | `Q`, 4–6 por clipe, 6–8 travessia | Flutue em repouso, siga a âncora de escolta, aguarde, recue em alerta e atravesse com um passo próprio. Mantenha a base lógica constante na flutuação. |
| 33 | Joana na oferenda | `C` para figura, 3–4 por gesto | A partir da fonte de Joana, prepare postura abatida, mãos em repouso, gesto curto de pedido de ajuda e retorno à posição. Preserve o enquadramento lateral com a oferenda em camada própria. |
| 34 | Anjo de luz | `B`, 5–7 espera, 8–12 recepção | Abra as asas, apresente gesto de acolhida e sustente a pose perto da travessia. Use origem abaixo da flutuação e camadas de asas e luz. Use referência própria e mantenha silhueta distinta da transformação de Caveirinha. |

## P0 · Cenários, marcações e interface

| Nº | Recurso | Dimensões e desenhos | Pedido |
| ---: | --- | --- | --- |
| 35 | Cemitério, tiles e colisão | 16×16 por tile, estático | Produza laje plana, cantos internos e externos, borda, enchimento, desnível, coluna, desgaste e escada visual. Entregue máscara de colisão à parte. Use uma orla contínua no piso jogável. |
| 36 | Oferenda | 320×180 por plano, 16–64 px por objeto | Com referência autoral, desenhe cenário junto de Joana com planos independentes, linha de visão até a oferenda e espaço para a caixa de diálogo. |
| 37 | Alameda e Cruzeiro | 320×180 por plano, 16–96 px por objeto | Separe trilha, lápides, grades e placas. Cruzeiro tem uma base fixa, estado de retorno inativo e ativado persistente, com silhueta discernível em cinza. |
| 38 | Jazigos, Ossário e Pátio | 320×180 por plano, tiles 16×16 | Prepare celeste em pedra clara, limbo em vazios frios e infernal em ferros com luz quente. Separe a variação de atmosfera do piso. Use transição em camada e marque rota e atalho. |
| 39 | Arena | 320×180 por plano | Fundo de baixo contraste e piso sem ruído. Reserve margens para ler a silhueta do Guardião, a varredura e a fissura em ambos os sentidos. |
| 40 | Portão | 128×160 objeto e máscara | Separe portão fechado, estados a caminho da abertura, aberto e máscara dourada. A composição mantém a câmera dentro do cemitério e deixa a garota e o Anjo legíveis em contraluz. |
| 41 | Chamas, fresta e grade | 24×32 por chama, 4–6 quadros cada, objetos 16–96 px | Faça três formas de chama para reconhecimento sem matiz. Entregue fresta normal e revelada, grade fechada e aberta e marcador de interagir separado da colisão. |
| 42 | Avisos e contato do Guardião | 32×32 a 128×96, 3–4 por estado de aviso/contato e 4–6 dissipação | Trace faixa de fissura em três comprimentos, arco de varredura e frente de avanço. Forneça aviso sem dano, contato que coincide com a resolução e resíduo transparente. Use marca visual distinta em cada golpe. |
| 43 | Impactos e defesa | 32×32, 3–5 por efeito | Desenhe faísca leve em poucos pontos, pesada com expansão, bloqueio com borda e perfeita com corte seco. Cada efeito tem pivô no contato e versão de brilho reduzido. |
| 44 | Trilhas de foice e daga | 64–128 px de envelope, 4–6 por trilha | Entregue início, fenda de contato e cauda curta por direção. A foice tem arco contínuo ajustado à lâmina original. A daga usa traço curto. Nenhum personagem embutido. |
| 45 | Poeira, percepção e Cruzeiro | 16–64 px, 3–6 por efeito | Marque emissão no apoio da pisada e do pouso, no focinho do Gato e na base do Cruzeiro. Diferencie pista de descoberta, revelação confirmada e interação persistente por forma. |
| 46 | Retratos e caixa | 96×96 por busto, base e expressão alternativa por falante | Produza Joana, Caveirinha, garota e Anjo a partir das referências. Inclua Gato se houver atribuição de fala. Entregue caixa em nove fatias, realce do falante e glyphs PT-BR com licenças. |
| 47 | HUD, toque e mapa | 24×24 e 32×32 para toque, 16–32 px navegação, estados separados | Desenhe ataque, salto, defesa/esquiva, interação/Gato, troca, vida, chefe, chamas e Cruzeiro. Entregue repouso, pressionado, foco e desabilitado, mais mapa com sala visitada, saída e passagem revelada. Na UI integrada, hitboxes independentes partem de 48×48 px CSS. |

## P1 e P2 · Pedidos posteriores

| Nº | Recurso | Dimensões e desenhos | Pedido |
| ---: | --- | --- | --- |
| 48 | P1 · `m-06`, `f-08` e `f-09` | `C` / `F`, 3–6 por transição, 6–10 carga e avanço | Ensaiar esquiva aérea que reentra em queda, carga com pés firmes e interrupção visível, corte que sai da corrida e trava o pé no fim. |
| 49 | P1 · Vigia de Fresta | `Q` provisória, 4–7 por clipe | Prepare silhueta aérea vertical, pairar, sinalizar, mergulhar, pousar, ceder guarda e dispersar. Ajuste dimensão após medir o inimigo aéreo no Ossário. |
| 50 | P1 · `e-01` e `e-07` | `B`, 8–12 ativar, 4–6 sustentar, 7–10 sair + 3–4 recuperar | Recupere o modelo alado. Separe corpo, asa próxima, asa distante e juntas. Abra a forma em torno do mesmo dorso, mostre aviso de encerramento e feche as asas até a postura conhecida. |
| 51 | P1 · `e-02` a `e-06` | `B`, 5–8 por deslocamento, 8–12 por golpe | Produza impulso, planeio, giro e pouso, além de corte no solo, corte aéreo e mergulho. Preserve geometria da foice em sua variante espectral. Separe arcos, sombra de asa e brilho em emissores de 64–192 px e 5–10 quadros. |
| 52 | P2 · `c-01` a `c-04` | `F`, 4–6 equipar, 6–10 por golpe, 1–3 por componente | Entregue cabo, elo repetível, ponta, curva, extensão, puxão, varredura aérea e contra. Marque caminho, ponto de contato e reposição do alvo em IDs separados. |
| 53 | P2 · `p-01` a `p-05`, `g-01` a `g-05` | `C`, 4–7 punho, 5–8 garra, 3–4 por transição | Punhos fechados e giro do tronco em direto, gancho, aéreo, cruzado e contra. Garras abertas desde a preparação em ascendente, cruzado, mergulho, lateral aéreo e contra convergente. Entregue trilha segmentada exclusiva das garras. |
| 54 | P2 · `mt-01` a `mt-05` | `B`, 8–12 transformação/transição maior, 6–10 galope/ataque, 3–6 reação | Com o modelo guerreiro recuperado, alinhe costas, apoio e quadril entre Gato e Caveirinha. Folhas separadas para transformação, embarque, corrida, salto, golpe conjunto, dano, frenagem e desmontagem. |
| 55 | P2 · `x-01` e áreas futuras | `F`/`B`, 6–10 por variação, 3–6 reação | Use pose de início de finalização comum, variação de contato para cada arma e reação própria por porte. Só encomendar cenários e chefes futuros após validar a área correspondente em blocagem. |

## Passagens de validação

1. **Identidade e cobertura · CV-01.** Cada pedido vem com a referência recuperada, autorização de uso e status de reaproveitamento. Sem referência visual para Caveirinha, Gato ou foice, o trabalho segue com geometria temporária de blocagem até que a identidade seja recuperada.
2. **Piloto e recorte · CV-07.** Conferir no tamanho lógico a silhueta, o recorte, os pixels soltos, a transparência, a correspondência de cor, o apoio, o pivô e as extremidades. Sobrepor arranque, contato, recuperação e pose seguinte. Verificar arma e dono em ambos os sentidos. Guardar pranchas e PNGs derivados com IDs e hashes próprios.
3. **Integração · CV-04, CV-06 e CV-08.** Conferir em cena a ordem de quadros, duração, cancelamento, contato por tick, colisão, viagem de câmera, camadas e eventos sonoros. Validar atlas e JSON no importador. Conferir efeitos reduzidos, vibrações e HUD sem depender de áudio ou cor.
4. **Aparelho físico · CV-09.** Registrar aparelho, versão, orientação e captura do teste. Percorrer a fase e verificar antecipações do chefe com o polegar sobre os botões, troca de cena no Portão, performance com efeitos e leitura do diálogo. O status validado exige evidência da versão integrada.
