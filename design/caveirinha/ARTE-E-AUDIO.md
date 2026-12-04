# Exu Caveirinha e o Gato — Arte, animação e áudio

Revisão de arte, arte técnica e som para **A Travessia**, 04/12/2026. As dimensões, quantidades, nomes de clipes, paletas e lotes abaixo são **propostas** de produção e devem ser aferidos na recuperação das referências e nos testes. A cobertura documental está no [inventário de fontes](INVENTARIO-DE-FONTES.md). O [desenho de fase](NARRATIVA-E-FASE.md) e a [matriz de combate](COMBATE-E-MOVIMENTACAO.md) detalham, respectivamente, as salas e os movimentos candidatos.

## Evidência disponível

| Item | Estágio verificável | Implicação |
|---|---|---|
| Visuais de Caveirinha, Gato e foice original | Preservação confirmada pela missão. Arquivos visuais ausentes na cópia auditada | Localizar modelos de referência antes de gerar sprites definitivos |
| 47 artes conceituais e pranchas de poses | Existência registrada na missão, cobertura por personagem, ação e formato desconhecida | Importar e catalogar os 47 itens individualmente, discriminando rascunho, variante e pose. Um conceito pode cobrir vários clipes ou nenhum |
| Protótipos v3 e Alfa 0.4 | Recursos descritos na síntese. Sprites reaproveitáveis, atlas, cenas e arquivos de som por confirmar | Extrair os recursos do protótipo caso o pacote seja recuperado e testar a importação junto com os metadados originais |
| Recursos disponíveis em produção | Zero arquivos do jogo encontrados na auditoria desta cópia | Contagens abaixo são estimativas do que a fase precisará. Verificar duplicidade e reutilização antes de solicitar cada lote |

**Estágios por recurso.** Ausente na cópia → referência localizada (conceito ou prancha) → sprite exportado e recortado → animação integrada com pivô e eventos → validado em cena e aparelho físico. Registrar caminho, origem, licença/autoria, hash, entidade, ação, variante, estágio, revisão, evidência de teste e correspondência aos IDs de movimento. Anexar a captura do teste a cada item validado. As tabelas indicam necessidades ainda sem arquivo localizado, inclusive as que poderão ser atendidas por material recuperado. Nesta revisão foram especificados os pedidos de geração e nenhum recurso visual foi gerado ou integrado.

## Direção visual e produção

- **Confirmado.** Pixel art sombria, cemitério com vibrações celeste, infernal e limbo, diálogo em caixa com retrato e sem dublagem. A câmera da entrega da alma permanece dentro do cemitério, com o portão dourado separando a composição. O Anjo e a forma espectral de Caveirinha precisam de silhuetas próprias. A foice espectral deriva do desenho da foice original.
- **Proposto.** Lápides e grades brasileiras orientam a composição. A luz recorta o caminho, os planos de fundo usam contraste mais baixo, e a borda de piso jogável forma uma linha visível contínua. Materiais do cemitério, objetos da oferenda e iconografia partem dos registros Blue Wolf recuperados e da representação respeitosa de Umbanda e Quimbanda. Os nomes das três vibrações designam condições do cenário. A atribuição de motivos religiosos específicos a personagens, inimigos e objetos de combate fica pendente da referência cultural e autoral.
- **Proposto.** Uma paleta-base compartilhada de carvão `#171820`, ardósia `#333442`, luz mineral `#B1AAB5` e branco pálido `#E7E0D9` organiza profundidade. Celeste abre para `#CBDADB`, limbo para `#778497`, infernal para `#A96048`. Reservar ouro `#E1BB62` ao portão e ao progresso que ele representa. Em perigo, usar recorte de chão, torção do corpo e sinal acústico, inclusive no modo monocromático. Cor e brilho do protagonista dependem das referências originais.
- **Proposto.** Em Castlevania, observar a escala relativa entre personagem, ataque e arquitetura e o uso de marcos para retorno. Em Blasphemous, observar antecipação, contraste e pausa de impacto. O conteúdo visual, a iconografia, os sons e as geometrias de fase serão autorais.

**Ordem dos lotes**

| Prioridade | Entrega | Dependência |
|---|---|---|
| P0, recuperação | 47 artes declaradas, pranchas, fontes editáveis, material extraível dos protótipos e manifesto | Recuperar os pacotes e confirmar origem |
| P0, laboratório | Silhuetas temporárias, caixas, poses essenciais, tiles de colisão, interface simples | Usar formas geométricas temporárias no futuro protótipo para avaliar escala e tempos |
| P0, fase | Artes e áudio essenciais da escolta, combate base, percurso, chefe e entrega | Fixar silhuetas com referência, aprovar composição e medir legibilidade durante jogo |
| P1, experiência pós-chefe | Prévia controlada da transformação e da foice espectral, antes da expansão | Consolidar regra de desbloqueio e alcance aéreo com design de fase. Manter independente da conclusão da escolta |
| P2, expansão | Arsenal completo, montaria em combate, VFX adicionais e novos encontros | Validar ritmo, memória e controles no aparelho alvo antes do lote em quantidade |

### Lista numerada de produção

A ordem indica a sequência proposta de recuperação e produção. As tabelas seguintes detalham os quadros, dimensões e pivôs. Conferir cada item contra os originais recuperados antes de solicitar novos desenhos.

1. **P0 · Referências originais.** Localizar as 47 artes e as pranchas de poses. Identificar os modelos aprovados de Caveirinha, Gato e foice e registrar quais ações e personagens já têm material aproveitável.
2. **P0 · Lote piloto de Caveirinha.** Preparar a folha de escala, empunhadura da foice, pose de espera, corrida, salto, pouso e primeiro arco de ataque. Validar pivôs, recortes e silhuetas no tamanho de jogo antes de produzir os demais clipes.
3. **P0 · Locomoção e defesa.** Completar arrancada, virada, frenagem, ápice, queda, pulo duplo, cambalhota, guarda, defesa perfeita, reações a dano, derrota e retorno no Cruzeiro.
4. **P0 · Foice original.** Completar os três golpes no solo, elevador, corte aéreo, mergulho com pouso e contra-ataque. Incluir rastro por direção e efeitos de contato.
5. **P0 · Daga.** Produzir estocada, corte de retorno, corte aéreo, entrada de troca e contra-ataque. Reservar sprite avulso para o caso de projeção autorizada no recorte.
6. **P0 · Gato companheiro.** Produzir espera, locomoção, virada, parada, salto e pouso, miado, alerta por orelhas e cauda, indicação de fresta e gesto para espantar espíritos.
7. **P0 · Quiumba.** Produzir surgimento, espera, deslocamento, antecipação, investida, recuperação, dano, lançamento e queda, seguidos de dispersão.
8. **P0 · Cemitério e objetos de jogo.** Produzir tiles e fundos para Alameda, Cruzeiro, Jazigos, Ossário, Pátio das Grades e Arena, com as três vibrações. Incluir fresta oculta e revelada, grade de atalho, chamas e estados do Cruzeiro.
9. **P0 · Guardião do Esquecimento, candidato.** Produzir entrada, locomoção, avisos, varredura, fissura, avanço, abertura vulnerável, transição de fase e derrota. Separar as marcações de perigo do piso e os efeitos de impacto.
10. **P0 · Abertura e escolta.** Produzir cenário da oferenda, poses de Joana, aparição de Caveirinha e clipes da garota para flutuar, acompanhar, aguardar e reagir.
11. **P0 · Entrega no Portão Dourado.** Produzir estados aberto e fechado do portão, máscara de luz, travessia da garota, abertura de asas do Anjo e gesto de recepção.
12. **P0 · Retratos, interface e efeitos compartilhados.** Produzir retratos das cenas, caixa de diálogo, ícones de toque, HUD, mapa, sinalizações de progresso, faíscas de defesa, poeira de pouso e pulso de percepção. Prever contraste alto e efeitos reduzidos.
13. **P1 · Refinamento e variação.** Avaliar após o playtest o ataque em corrida, a carga, as interrupções, a troca inversa, a finalização abreviada e o inimigo aéreo Vigia de Fresta.
14. **P1 · Ensaio espectral.** Produzir abertura e retração das asas, sustentação, impulso, planeio e pouso. Incluir foice espectral, cortes no solo e no ar, mergulho e aviso visual de encerramento.
15. **P2 · Arsenal e montaria.** Produzir componentes e clipes da corrente, golpes distintos de punhos e garras, além das poses sincronizadas de montar, correr, saltar, atacar e desmontar.
16. **P2 · Áreas e chefes de expansão.** Desenvolver os lotes de cenário, inimigos e efeitos conforme as regiões forem aprovadas, com pranchas separadas para Sentinela das Travas, Vigia do Desnível e Presença da Maldição.

### Contrato de entrega para sprites e poses

| Família | Célula proposta | Âncora padrão em pixels |
|---|---|---|
| Caveirinha, corrida e poses compactas | 96×96 | (48, 80), médio dos pés apoiados |
| Caveirinha com foice, ataques e transições amplas | 128×96 | (64, 80), médio dos pés |
| Gato companheiro | 48×32 | (24, 26), base das patas no solo |
| Alma da garota e Quiumba | 64×64 | (32, 54), base lógica abaixo da flutuação ou pés |
| Anjo, montaria e forma espectral | 192×160 | (96, 136), base do corpo ou patas. Anjo usa origem equivalente abaixo da flutuação |
| Guardião | 192×160 | (96, 136), médio dos apoios |
| Projétil, impacto, cinza e partículas | 32×32 a 128×96 | Centro de emissão ou ponto de contato documentado |
| Cenário | Tiles 16×16, objetos e fundos conforme tabela | Canto superior esquerdo dos tiles. Objetos interativos alinhados pela base |

Perfil lateral ortográfico virado à direita, pose inteira e área transparente para extensão. Usar o mesmo enquadramento e escala dentro do clipe. As células incluem folga e a altura aparente em jogo é medida pela silhueta. A troca de direção deve refletir os pontos de mão, trilha, arma e emissão. Conferir elementos assimétricos e desenhar a variante oposta se o espelhamento quebrar a identidade original. Em clipes aéreos, preservar a origem física e deslocar o desenho em torno dela. Translação e colisão são definidas pelo jogo. Fixar mão principal, mão de apoio, ombro das asas e encaixe da montaria em metadados. Para a foice, corrente e asas, separar corpo e efeitos e registrar a extensão da arma por pose. O alcance visual e a área ativa da lógica precisam coincidir no ponto de contato.

Entregar PNG RGBA8 sRGB, alfa transparente em todos os cantos, sem fundo chapado, filtragem nearest e escala inteira no jogo. Originais editáveis, por exemplo `.aseprite` ou seu formato nativo, permanecem separados das exportações. Identificador de arquivo `char_caveirinha_f-01_000.png` para quadro individual, `char_caveirinha_f-01.png` e `char_caveirinha_f-01.json` para folha e marcação, e `sfx_foice_contato_01.wav` para áudio-fonte. Os metadados devem guardar quadro, retângulo de corte, resolução lógica, deslocamento de recorte, pivô, pontos de anexação, duração por quadro e evento. Duplicar a borda de cada retângulo no atlas durante o empacotamento para evitar vazamento entre células. Células maiores em clipes de longo alcance passam por medição de memória. Os números abaixo contam **desenhos** e a duração de exibição de cada desenho é ajustável em jogo.

### Pedido de geração reutilizável

> Produza quatro poses-chave de **{ativo}**, com o visual de **{referência original anexada ou referência interna recuperada}**. As poses são **{ordem da linha do inventário}**. Use pixel art 2D sombria, perfil lateral ortográfico à direita, mesma proporção e escala em todos os quadros, silhueta clara em baixa resolução e iluminação coerente com **{paleta}**. Separe cada pose em célula lógica **{dimensão}**, com a origem **{âncora}** e transparência total ao redor. Deixe arma, asas e extremidades inteiras. Preserve traços, materiais e geometria da referência. Entregue poses para recorte e revisão. Interpolações, atlas e marcação de contato entram após conferência do alinhamento.

Para cenário, substituir perfil de personagem por plano de jogo ortogonal e declarar se o objeto tem colisão. Retratos usam enquadramento frontal ou três quartos, busto em área central e margem para caixa. Para efeitos, usar área transparente, silhueta simples e nenhum desenho de personagem embutido. Usar apenas referências próprias ou com licença aprovada. Em lote de identidade pendente, a referência é a tarefa a resolver antes da geração.

## Sprites de personagem e combate

Os identificadores em **Ação / pedido visual** correspondem à matriz de combate ou à família de ações. Aplicar o contrato de entrega e o pedido de geração com o descritor de cada linha. Onde há mais de um clipe, as quantidades se aplicam **por clipe**, salvo indicação.

| Lote | Ativo | Ação / pedido visual | Quadros estimados |
|---|---|---|---|
| P0 | Caveirinha base m-01 | Espera, virada, partida, corrida, frenagem. Fixar eixo de quadril e pé de apoio, alternar passada e mostrar a transferência de peso | 4–6, 2–3, 3–4, 6–8, 3–4 |
| P0 | Caveirinha vertical m-02 e m-03 | Agachamento de impulso → subida → ápice → queda → pouso. Pulo duplo com uma nova abertura do tronco, pernas recolhidas e indicação de impulso | 3–4 para cada trecho de transição, 4–6 duplo |
| P0 | Caveirinha defesa m-04 e m-05 | Esquiva em cambalhota com preparação, recolhimento e retomada. Defesa com alinhamento frontal, defesa perfeita com pose de contato, recuperação após defesa tardia | 6–8 esquiva, 3–5 para cada defesa e recuperação |
| P0 | Caveirinha troca e reações m-07 a m-09 | Troca em neutro, dano leve e pesado, retorno do equilíbrio, queda/morte, retorno no cruzeiro, gesto de comando do Gato, aparição inicial em espírito | 3–5 troca, 3–4 por dano/retorno, 6–8 morte, 4–6 cruzeiro/comando, 6–8 aparição |
| P0 | Foice original | Referência de lâmina e haste, folha de mãos e poses de guarda, arma lado a lado com a silhueta | 1 folha de modelo + 3 poses de empunhadura |
| P0 | Foice f-01 a f-03 | Três clipes com preparação de haste, arco lateral, contravarredura e fechamento com o peso no chão. Silhueta legível em cada contato e saída encadeável | 6–8 nos dois primeiros, 8–10 no terceiro |
| P0 | Foice f-04 a f-07 | Elevador com haste baixa e giro ascendente. Corte aéreo com quadril aberto. Mergulho com lâmina orientada ao chão e pose de pouso. Contra-ataque com passo, recorte curto e retorno à guarda | 7–9 elevador, 5–7 aéreo, 6–8 mergulho + 3–4 pouso, 5–7 contra |
| P0 | Daga d-01 a d-05 | Dois golpes de solo com ponta reconhecível, corte aéreo compacto, entrada de troca com mão livre visível e contra-ataque curto | 4–6 por golpe, 3–5 troca, 5–6 contra |
| P1 | Refinamento m-06, f-08 e f-09 | Esquiva aérea e retomada de queda, carga de foice com sustentação e interrupção, parada longa após avanço, troca inversa e amortecimento de pouso durante combo | 3–6 por transição, 6–10 carga ativa e avanço |
| P0 | Gato companheiro t-01 a t-03 | Espera, caminhada/corrida, parada/virada, salto curto, aterrissagem, miado, detectar com orelhas e cauda, indicar fresta com focinho, espantar com dorso arqueado, recompor após susto | 4–6 espera, 6–8 deslocamento, 3–4 transições, 4–6 por gesto |
| P0 | Alma da garota | Flutuar em repouso, acompanhar, aguardar, reagir à ameaça, atravessar o portão; animação de hesitação curta para cena e mudanças de sala | 4–6 por clipe, 6–8 na travessia |
| P0 | Joana e Anjo | Joana abatida junto à oferenda, mãos em repouso e gesto ao pedir ajuda. Anjo mantém corpo alto, abertura de asas e recepção da garota com luz em camada própria | 3–4 Joana por pose em movimento, 5–7 repouso e 8–12 recepção do Anjo |
| P0 | Quiumba q-01 e q-02, candidato da alfa | Surgimento rente ao chão, espera, corrida, antecipação, investida, erro/retomada, dano/atordoamento, lançado/queda, dispersão | 3–6 por reação, 6–8 para ataque e dispersão |
| P1 | Vigia de Fresta, inimigo candidato | Silhueta vertical compacta para contraste com Quiumba. Pairar, sinalizar, mergulhar na diagonal, pousar, abrir guarda, reagir, cair e dispersar | 4–7 por clipe |
| P0 | Guardião do Esquecimento, chefe candidato | Entrada, repouso, passo, varredura, fissura, avanço, defesa/ressonância, abertura vulnerável, mudança de fase, dano, queda e dissipação | 5–8 por locomoção/reação, 8–12 por ataque e transição, 10–14 na derrota |
| P0 | Guardião, marcação de chão | Fissura em três comprimentos, varredura em arco e fronte de avanço. Separar aviso, contato e resíduo. Mudar postura e ritmo na segunda fase | 3–4 por estado de aviso/contato, 4–6 dissipação |
| P1 | Transformação espectral e-01 e e-07 | Corpo inicia transformação e abre as asas, sustenta forma em solo, fecha as asas e recupera a postura. Separar corpo, asa próxima/distante e o encaixe dorsal com ângulos das juntas | 8–12 abrir, 4–6 sustentar, 7–10 fechar + 3–4 recompor |
| P1 | Asas e foice espectral e-02 a e-06 | Impulso, planeio, giro/pouso. Preservar geometria da foice e variar matéria/brilho. Corte de solo com abertura ampla, ataque aéreo e mergulho com encaixe consistente das mãos | 5–8 por deslocamento, 8–12 por golpe exclusivo |
| P2 | Corrente c-01 a c-04 | Corrente recolhida/equipada, extensão, volta/puxão, varredura aérea e contra. Distinguir guarda de carga. Desenhar elo repetível, ponta, cabo e curva, com alvo preso em reação própria | 4–6 equipar, 6–10 por golpe, 1–3 por componente |
| P2 | Punhos p-01 a p-05 | Guarda de mãos fechadas, direto, gancho lançador, soco aéreo, cruzado carregado e contra curto. Incluir passo, troca e recuperação. Força vem da rotação do tronco e quadril | 4–7 por golpe, 3–4 por transição |
| P2 | Garras g-01 a g-05 | Dedos e mãos abertos desde a antecipação, rasgo ascendente, rasgo cruzado, mergulho em gancho, corte aéreo lateral e contra em convergência. Trilha segmentada e ponto de toque curto | 5–8 por golpe, 3–4 por transição |
| P2 | Gato guerreiro / montaria mt-01 a mt-05 | Gato transforma e abaixa para embarque, Caveirinha segura e alinha quadril, dupla parte, galopa, salta, ataca em conjunto, sofre impacto, freia e desmonta. Medir cabeça, foice e ponta de cauda em envelope comum | 8–12 para transformação e transições maiores, 6–10 galope/ataques, 3–6 reações |
| P2 | Finalizações por estilo x-01 | Criar uma pose de entrada reaproveitável e uma variação por arma confirmada e por porte do alvo. Corpo inimigo indica atordoamento em silhueta | 6–10 por variação, 3–6 por reação reaproveitada |
| P2 | Sentinela das Travas | Chefe com braço longo que se prepara em arco, enfrenta pelas duas pistas, recebe golpe no ponto exposto e cede passagem. Atlas modular de braço, mão e corpo candidato em célula 192×160, medido em arena | 6–10 por ataque e mudança de pista, 4–8 por reação |
| P2 | Vigia do Desnível | Chefe inclina o tronco e indica direções antes de alternar o ritmo das quedas. Desenhar rotação legível, interrupção e retomada. Célula 192×160, origem na base lógica de pouso | 6–10 por ataque e reação, 3–6 por fragmento de coluna |
| P2 | Presença da Maldição | Definir silhueta com roteiro aprovado. Especificar aproximação falsa, ataque verdadeiro, exposição e derrota. O ataque real tem posição de apoio e gesto próprio. Célula preliminar 192×160 | 6–10 por ação, 3–5 por transição inicial |

## Ambientes, retratos, interface e efeitos

| Lote | Ativo | Formato e pedido visual |
|---|---|---|
| P0 | Tiles principais | Grade 16×16. Parte plana, bordas, cantos internos/externos, enchimentos, desnível, colunas, escadas visuais e variantes de desgaste. Lajes jogáveis com borda clara. Preparar máscara de colisão e conexão de autotile separadas |
| P0 | Joana e oferenda | Fundo inicial 320×180, objetos em camadas de 16–64 px. Gesto e foco da cena na oferenda, composição e objetos específicos referenciados aos originais |
| P0 | Alameda e Cruzeiro | Fundo e plano intermediário 320×180 por camada. Trilhas, lápides, grades, placas e cruzeiro em objetos de 16–96 px. Cruzeiro com base, ativação, estado persistente e silhueta reconhecível |
| P0 | Jazigos, Ossário e Pátio das Grades | Tiles-base com subconjuntos por sala e parallax de 320×180. Jazigos em pedra clara e vazios, Ossário em valores frios e frestas, Pátio em ferros e contraluz quente. Orla do piso mantém valor consistente |
| P0 | Arena e Portão Dourado | Portão fechado/aberto e máscara de luz de 128×160. Arena com fundo 320×180 e espaço livre para ler a arma e as fissuras. Berço de luz do Anjo e travessia em camadas independentes, enquadrados pela câmera interna |
| P0 | Segredos, chamas e atalhos | Fresta normal/revelada, chave ou marcador de sala, mecanismo fechado/aberto e três variações de forma da chama com 4–6 quadros em 24×32. Resíduo leve no fundo, marcador de interação no primeiro plano |
| P0 | Retratos de diálogo | Busto 96×96 para Joana, Caveirinha, Gato se houver atribuição, garota e Anjo. Uma expressão base e uma de mudança emocional por personagem que participa da cena. Caixa de texto em nove fatias, glyphs PT-BR e destaque de fala acessível |
| P0 | HUD e toque | Ícones de ataque, pulo, defesa/esquiva, interação/Gato, troca de arma, vida, chamas, chefe, cruzeiro e estados de foco. Originais em 24×24 e 32×32 com variantes pressionado/desabilitado. Área interativa independente com alvo inicial de 48×48 px CSS. Validar com dedos cobrindo a tela |
| P0 | Navegação e acessibilidade | Indicadores de passagem, descoberta do Gato, mapa esquemático, pausa, reinício, tutorial inicial, contraste alto e botão de reduzir efeitos. Ícones 16–32 px, fonte licenciada com acentos e idioma PT-BR e camada de fundo para leitura |
| P0 | Contato e defesa | Faíscas em 32×32 com 3–5 quadros, contatos leve, pesado, bloqueado e perfeito em silhuetas distintas. Trilhas direcionais da foice e daga em células de 64–128 px, 4–6 quadros, desenhadas com início e fim definidos |
| P0 | Ambiente e interação | Pó de passo, aterrissagem, pulso do Gato, revelação de fresta, cruzeiro ativo e transição de vibração. Emissores de 16–64 px, 3–6 quadros por efeito. Névoa em duas camadas com movimento discreto |
| P1 | Espectral | Energia acumulando, estalo de ativação, sombras das asas, trilha curva de planeio, arcos exclusivos, alerta de encerramento e retração. Emissores de 64–192 px, 5–10 quadros, permitir versão com brilho reduzido |
| P2 | Arsenal e montaria | Variações de onda/ponta da corrente, fechamento dos punhos, arrasto segmentado das garras, poeira e abertura da montaria. Emissores 32–128 px, 3–8 quadros, reuso da faísca básica para contato |
| P2 | Entornos de expansão | Tiles 16×16 e fundos por camada de 320×180. Galerias com grades de duas pistas, transição e ganchos de 32–64 px. Passarela com plataformas de pouso e colunas quebráveis. Entorno de Joana com mudanças localizadas de luz e reflexo. Dimensionar os obstáculos no protótipo e catalogar a colisão antes de fechar a composição |

## Som e música

Produzir a assinatura sonora com metal, pedra, ar, madeira, respiração instrumental e tecido gravados ou licenciados. Manter o miado e o gesto sonoro do Gato perceptíveis sob ambiência. Se a direção escolher elementos musicais ligados a tradições vivas, a pesquisa e a autorização de uso precedem a incorporação. A trilha por vibração pode compartilhar motivos compostos para o jogo em registros distintos, permitindo transição sem saturar a leitura.

| Lote | Eventos | Especificação para produção |
|---|---|---|
| P0 | Movimento e condição do protagonista | Três passos por material predominante, impulso, pulo duplo, pouso forte/fraco, esquiva, dano leve/pesado, queda, reaparição. Passos mono e secos, pouso com peso no médio-grave audível em alto-falante pequeno |
| P0 | Foice e daga | Cada arma com seu ataque no ar e contato em 2–3 variações. Foice com deslocamento grave e metal largo, daga seca e estreita. Deflexão com ataque curto, defesa perfeita com borda brilhante e separada do bloqueio |
| P0 | Gato e escolta | Marcar percepção, caminho revelado e espantar em três eventos distinguíveis. Miado original ou licenciado. Alma acompanha com transição suave de ordem e passagem. Caixa de diálogo abre e fecha com toque discreto |
| P0 | Inimigos e chefe | Quiumba avisa com atrito antes da investida. Guardião tem início assimétrico para varredura, fissura e avanço, ruptura quando abre defesa, acento na fase 2 e dissipação. Avisos devem anteceder o impacto por construção |
| P0 | Cemitério e objetivos | Ambiência-base repetível de ar e pedra, camadas celeste/limbo/infernal e eventos de lugar. Três chamas, cruzeiro ativado, grade, atalho, portão, entrada de Anjo e desfecho. Uma progressão harmônica curta marca entrega |
| P0 | UI e música | Sons discretos de foco, seleção e pausa. Música da fase com versões de exploração e arena e fecho do chefe. Priorizar alerta de combate e estado de interação no mix |
| P1 | Espectral | Ataque de ativação, golpe de asa, sustentação leve, três arcos espectrais e encerramento. Aviso curto quando o recurso se aproxima do fim |
| P2 | Corrente, punhos, garras e montaria | Corrente com preparação, extensão, puxão e contato. Punhos secos e com peso. Garras com rasgo rápido e alto-médio. Montaria com apoio alternado, aterrissagem, ataque e transição. Variantes e vozes máximas por evento aferidas após teste |
| P2 | Novas áreas e chefes | Pedra/estalo para Sentinela, deslocamento de ar e desgaste de coluna para Vigia, alteração discreta de ambiente e pausa curta para Presença. Cada pista tem variante por ataque e uma forma visual correspondente |

**Entrega e mix.** WAV 48 kHz/24-bit em arquivos-fonte, mono para eventos pontuais e estéreo para fundos/música. Exportar formatos de runtime compatíveis com a plataforma validada, mantendo pontos de loop e transições no manifesto. Separar buses de música, ambiente, combate e UI. Usar como ponto de partida máximo de 12 vozes de efeito simultâneas, reserva para aviso do chefe e defesa perfeita, variação leve e repetição mínima de 60 ms por grupo de impactos. Controlar graves e pico total desde o protótipo. Sinal importante tem alternativa visual. Testar alto-falante, fones, som mudo e retorno de foco do aplicativo. Confirmar que som de contato toca apenas quando o evento de resolução acontece.

## Validação, arquivos de produção e decisões pendentes

1. Recuperar os originais e calcular hash antes de copiar para área de produção. Relacionar cada identidade, pose, áudio e folha com o ID da necessidade, destacando itens realmente sem cobertura. Registrar a origem e a autorização de uso de cada recurso.
2. Recortar pranchas, testar transparência, proporção, quadro extra, pixel isolado, cor e pivô. Comparar lado a lado com a referência e verificar as poses em ambos os sentidos de ação. Separar fontes editáveis e atlas derivados. Validar PNG e JSON juntos no importador.
3. Conferir locomoção, trocas de arma, antecipação, contato e retomada quadro a quadro com sobreposição de caixas. Aplicar clipes em situações de perda de foco, cancelamento, dano, morte e transição de sala. Conferir que recursos novos respeitam a referência original e seus pontos de encaixe.
4. Simular tela pequena, botões sobrepostos, brilho reduzido, modo sem tremor e percepção de cor diversa. Verificar leitura das três vibrações sem depender de matiz. Medir custo do atlas e de efeitos na arena e no Portão. Como referência inicial para Web, usar atlas por sala/lote até 2048×2048 e até 48 partículas produzidas por efeitos de combate simultâneos. Confirmar tamanhos, carregamento por sala e limite de partículas depois de medir no aparelho alvo.
5. Arquivos necessários na produção futura incluem manifesto de ativos, originais editáveis, imagens exportadas, atlas e marcações, tileset e máscaras por sala, referências de retratos e iconografia, fontes e licenças, WAVs e instruções de loop, tabela de gatilhos de áudio, captura de quadros, planilha de cobertura por técnica e resultado de QA.

**Pendentes.** Disponibilidade e cobertura das 47 artes, dimensões efetivas dos originais, diferenças entre a direção artística das versões 3 e Alfa 0.4, assinatura de cor do protagonista, iconografia das chamas e do chefe, formato final de importação e tamanho real dos lotes após deduplicação. As verificações desta frente são documentais. A entrega visual e sonora deve ser avaliada na futura versão integrada.
