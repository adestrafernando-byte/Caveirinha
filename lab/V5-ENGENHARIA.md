# A Travessia · Engenharia e licenças da V5

## Sete repositórios reavaliados

Em 05/12/2026, os sete repositórios resolveram no GitHub e as revisões das branches padrão coincidiram com a pesquisa anterior. A análise usa as árvores, licenças e arquivos já catalogados e reconfirma os commits. O trabalho manteve o simulador de 60 Hz, Phaser 3.90 e os atlas autorais da V4. [Arquivos de evidência e licenças por revisão](OPERACAO-PESQUISA-E-LICENCAS.md)

| Projeto e revisão | Arquitetura e dependência | Decisão de reutilização |
| --- | --- | --- |
| SotN decomp · `469b38ce9681` | C, estados numerados, colisão por tile e tabelas de animação. Compilação depende dos recursos da edição original. AGPL-3.0-or-later declarada no código comunitário. | Referência de separação estado/pose e de física independente. Nenhum código, recurso ou binário incorporado. |
| Blasphemous Debug Mod · `bbce70752d76` | Mod C# ligado ao jogo, com visualização de hitboxes. MIT em `docs/LICENSE.md`. | Conceitos de sobreposição para QA. O mod exige o jogo e seu contrato de execução. |
| Blasphemous 2 Debug Mod · `eb0b22ad3d9c` | Mod C# de instrumentação, MIT. | Referência de análise de caixas e sensores. O runtime do mod pertence a outra pilha. |
| Blasphemous 2 Modding API · `0ef0a4a211bd` | C#, IL2CPP, Harmony, MelonLoader e GameLibs. MIT da API, termos separados para dependências. | Referência de bordas de input e ciclo de vida. Nenhuma dependência instalada no laboratório. |
| Toziuha Night · `d750d15bfa9b` | Godot/GDScript. Controlador, transição entre salas e código MIT em projeto arquivado. Os recursos têm termos próprios. | O código é candidato a adaptação sob MIT com aviso preservado. O custo da tradução supera o benefício para as rotas atuais. Mantida a transição de salas do Caveirinha. |
| Hitstop · `a0eff0a19a71` | Serviço de contato e impacto com pausa, áudio, partículas e impulso. Nenhuma licença identificada na pesquisa. | Referência para observar o instante de impacto e preservar o buffer. Implementação autoral. |
| Castle of Sorrow · `e37295b6273d` | TypeScript, loop fixo e resolução de preparação, contato e recuperação. Nenhuma licença identificada na pesquisa. | Referência para separar dados de golpe e janela de recuperação. A V5 escreve sua própria tabela de rotas. |

## Componentes abertos candidatos

| Componente | Onde serviria | Contrato e decisão |
| --- | --- | --- |
| [JavaScript State Machine](https://github.com/jakesgordon/javascript-state-machine/tree/2ae84bbbaad13103be43b3e0a24c077002e2301a) | Estados declarativos de armas e IA, transições explícitas e hooks. JavaScript, MIT. | Pode ser integrado com avisos se as transições assíncronas ficarem fora do tick determinístico. A tabela pequena V5 usa funções puras. |
| [Matter.js](https://github.com/liabru/matter-js/tree/b8ee71cd7f9b49f53639ddaedd6254f1929bcbe5) | Corpos, restrições e colisão dinâmica, JavaScript, MIT. | Candidato para prototipar a corda/língua em uma arena isolada. A força de combate, chão, escalada e caixas existentes continuam no simulador. A forma deformável deve usar uma cadeia visual desacoplada do volume de acerto. |
| [Yarn Spinner](https://github.com/YarnSpinnerTool/YarnSpinner/tree/96a0e53835d6224cedeacb29f893fc9f8c293138) | Diálogos ramificados, variáveis, condições e compilação de roteiro. C#, MIT. | A integração depende de uma ponte de autoria/execução web. A opção de encaminhar ou adiar usa o sistema de diálogos existente e só grava o desfecho depois de confirmado. |
| [Demos de Godot](https://github.com/godotengine/godot-demo-projects/tree/281a99f02178db944bcddef39aa694e3bfbe354a) | Controlador 2D, animação e exemplos de mapas. Código sob MIT nos exemplos oficiais, com termos de arte a conferir por demo. | Banco de comparação de gravidade, percurso e transição. Uma adoção exigiria portar cenas, entrada, assets e QA. |
| [Phaser 3.90](https://github.com/phaserjs/phaser/tree/v3.90.0) | Renderização, texturas, câmera, objetos de cena e áudio. MIT, EventEmitter3 MIT. | Reutilizado na V5. As barras de enquadramento e câmera escutam o evento de finalização já resolvido pela simulação. Physics, input e campanha não dependem desse efeito. |

Os sistemas candidatos exigem avisos do projeto e revisão das respectivas dependências antes de distribuição. Os binários comerciais, material decompilado, assets e código de referência não entraram na build. A V5 não acrescenta dependências ao lockfile.

## Mecânicas estudadas e resultado no Caveirinha

| Jogo | Mecanismo observado ou descrito | Aplicação V5 |
| --- | --- | --- |
| Castlevania: Symphony of the Night | Estados de locomoção independentes da seleção de pose. Relíquias alteram acesso a verbos de travessia. | A Chama habilita esquiva aérea e salto duplo usando o estado de progressão existente. [Fonte técnica](OPERACAO-PESQUISA-E-LICENCAS.md) |
| Devil May Cry 5 | Troca de estilo em tempo real e valor de encadear técnicas. | Troca confirmada pelo contato, cancelamento por golpe e entrada da arma de destino em quatro ticks. O erro conserva a recuperação. [Capcom em PlayStation Blog](https://blog.playstation.com/2019/03/08/old-dante-new-tricks-capcom-talks-devil-may-cry-5-out-today-on-ps4/) |
| Blasphemous | Antecipação legível, defesa precisa e retorno do controle após execução. | Romper a guarda do Guardião na segunda fase requer Forte ou defesa perfeita. Conservar o compromisso de recuperação da foice e o aviso da defesa. [Debug Mod](https://github.com/BrandenEK/Blasphemous.DebugMod) |
| Dead Cells | Armas pedem condições diferentes para obter sua melhor resposta. | Daga tem entrada cedo e curta. Foice tem alcance, preparação maior e rotas próprias de elevação ou mergulho. [Affixes](https://deadcells.wiki.gg/wiki/Affixes) |
| Hollow Knight | Verbo aéreo adquirido muda a exploração e complementa o salto. | A esquiva aérea consome um uso até pousar e conserva o uso separado do salto duplo. [Manual](https://cdn.pidgi.net/images/5/51/Manual_EN_-_Hollow_Knight.pdf#page=5) |
| God of War (2018) | Peso vem do contato, reação, enquadramento e retorno de controle. | O golpe de misericórdia só aciona o enquadramento no acerto confirmado. Usa o atlas existente, impacto curto e respeita movimento reduzido. [Análise de desenvolvedores](https://blog.playstation.com/2022/10/04/game-developers-explain-what-makes-god-of-war-2018s-combat-tick/) |
| Metal Slug | Comandos compactos, ação direcional e estados fortes em silhueta. | Mesmos botões no toque e teclado. Direção acrescenta opções nas rotas de golpe existentes sem criar outro banco de botões. A revisão das silhuetas aéreas ainda exige novos quadros. [Manual arcade](https://db.hfsplay.fr/files/2019/06/14/58dc3e3d-1e75-4049-8593-f5a8f79b87a3.pdf#page=6) |

O estudo é de comportamento, documentação pública e arquitetura aberta. Não atribui números de quadros aos jogos comerciais. A implementação usa os tempos próprios do Caveirinha.

## Arsenal e dependências de produção

A língua-chicote infernal fica no arsenal definitivo. O demônio deve usar a língua como ameaça de médio alcance. O jogador lê a abertura, vence o encontro e obtém a arma permanentemente na finalização exclusiva. A gravação registra conquista e liberação da saída juntas. Para o primeiro incremento, testar estalo, puxão de alvo leve, link com Foice/Daga e ponto de ancoragem de exploração. A ponta precisa de caixa própria, limite de puxão por peso e proteção contra contato duplicado. A produção exige poses autorais do demônio, finalização dedicada, atlas da língua e leitura de alcance. [Planejamento mestre e progressão](../design/caveirinha/PLANEJAMENTO-MESTRE-V4.md)

A esquiva aérea usa as poses autorais disponíveis de esquiva nesta versão. Faltam poses aéreas dedicadas, transições desenhadas entre armas e animação exclusiva do demônio. ImageGen pode apoiar estudos a partir das referências Alfa nessa etapa. Runway e Replit não são dependências de execução da build. O resultado comparativo e o roteiro jogável ficam em [V5 validação](V5-VALIDACAO.md).
