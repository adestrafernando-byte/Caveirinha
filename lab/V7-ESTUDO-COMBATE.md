# V7 · Estudo de combate jogável

Revisão de 06/12/2026. Asas, foice espectral e funções do Gato constam da direção registrada. As regras do bafo, a obtenção da forma e os recursos abaixo são hipóteses para o protótipo. A V6 é a referência executável para colisão, esquiva aérea, guarda, captura e troca em acerto. [Missão original](../Caveirinha/design/caveirinha/MISSAO-REVISAO.md) · [Design de combate](../Caveirinha/design/caveirinha/COMBATE-E-MOVIMENTACAO.md) · [V6](../Caveirinha-V6/lab/V6.md)

## Entrega vertical

Começar pelo **bafo** como habilidade autônoma de combate no laboratório de revisão. Recebê-la por interação neutra com um sinal de treino, acessível fora de conversa, escolta, missões e aura. O desbloqueio vale para o ensaio, com retorno ao ponto de entrada e ao equipamento anterior. A rota principal da V6 conserva seus pré-requisitos. Um alvo leve ensina afastamento e um Golem ensina onde usar a foice pesada para abrir a guarda.

O botão **Bafo** usa clique ou toque próprio. O golpe proposto prepara, atua e recupera em 10/7/13 ticks. Seu cone curto mede aproximadamente 1,6 alturas do corpo por 0,45 de altura, com direção fixa a partir do preparo. Um menor recebe dano moderado e recuo uma vez. Guarda pesada fechada bloqueia dano e movimento, e chefes sofrem dano elegível sem deslocamento. A recarga particular de cerca de 3 s limita repetição no piloto. A pose disponível de preparo e uma curva curta de ar com ponto de origem visível bastam para provar alcance e sensação. Um clipe autoral de fôlego e retorno entra após confirmar a mecânica.

Como corte seguinte, testar **asas** somente em sala segura de laboratório, com o primeiro obstáculo dimensionado após medir o impulso. O modo mantém a caixa vulnerável do tronco. A primeira versão abre e fecha asas, tem um impulso pelo ar por voo, planagem descendente e um golpe de foice espectral. Foice e asa podem usar camadas provisórias identificadas. Integração à campanha depende de validação da silhueta, da topologia e da economia. Voo livre exige decisões próprias.

O **Gato** conserva a percepção já integrada na V6. Um refinamento viável associa olhar e postura ao marcador contextual e inspeciona contraste móvel. Afastamento em combate exige uma origem observável, linha de visão, caminho de retorno e reação própria para o alvo. Montaria acrescenta volume, transição de apoio e clipes combinados de duas entidades. Ambas cabem em uma vertical posterior com espaço de ensaio próprio.

## Cancelamentos e compatibilidade

| Situação da V6 | Regra para V7 |
| --- | --- |
| Troca em acerto | O bafo entra de neutro ou por janela de recuperação explicitamente liberada após acerto. O piloto começa pelo neutro. Erro, guarda fechada e hitstop conservam compromisso. Não pontuar por apertar habilidade sem contato |
| Língua com presa e finalização | Habilidade indisponível com presa ativa. O jogador mantém acesso ao arremesso ou à finalização. Bafo tem comando próprio e não compete com Forte ou Baixo + Forte. Rendimento do Demônio continua aceitando somente o destino de finalização previsto |
| Guarda e reação | Bafo causa afastamento de leve sem multiplicar atordoamento do combo. Golem usa a mesma janela que Forte e defesa perfeita já abrem, sem nova porta obrigatória. Guardião mantém seus telégrafos |
| Salto duplo e esquiva aérea | O futuro impulso consome o salto restante naquela permanência aérea. Transformação começa em apoio. Planagem só diminui a queda e acaba ao soltar, atacar ou expirar. Prever teto curto de tempo, cerca de 30–38 ticks |
| Arma e maestria | Equipamento persistente continua foice, daga e língua conquistada. Habilidade tem recurso e telemetria próprios. A forma alada é camada temporária de combate. Conserva o kit base e bloqueia troca até o fim do retorno. Bafo e forma pontuam estilo no máximo uma vez por alvo e técnica |
| Dano, salas e save | Dano no preparo cancela sem aplicar efeito. Após contato, não reaplicar custo ou dano. Encerrar exercício ou trocar sala limpa estado ativo, presa, recarga e buffer. Saves antigos partem sem habilidade nova |

Se as asas avançarem, começar com medidor 0–100 abastecido no ensaio. Despertar a partir de 60 paga 20 quando as asas abrem, drena 8–10 por segundo e custa dez por impulso. A saída no esgotamento conclui a fase ativa já iniciada, sem autorizar novo movimento. Depois avalie fonte de recarga por técnica confirmada e teto por alvo. Nenhuma regra de aura de missão precisa entrar nesse cálculo.

## Verificação planejada

1. **Bafo ponta a ponta.** Obter a habilidade, usar em alvos de teste, errar, bater em guarda e interromper no preparo. Registrar área, tick, um contato por alvo, recarga, reação e retorno de arma. Confirmar que a rota V6 completa abre e fecha as mesmas passagens.
2. **Compatibilidade de combate.** Testar troca após acerto, erro e defesa. Tentar bafo durante língua agarrada, carregamento, recuo, ação bloqueada e transição. Pressionar dois comandos no mesmo tick. A saída de cada caso devolve controle previsível.
3. **Voo de laboratório.** Medir altura/distância do impulso e o teto de planagem. Testar saída no último tick de voo, aterrissagem perto da borda, teto, ataque ao esgotar e reentrada com recurso baixo. Conferir que pouso é a única recarga aérea.
4. **Gato.** Com áudio desligado, localizar o alvo de percepção e distinguir a indicação das partículas de ambiente. Verificar que Gato e dica retornam quando jogador sai por atalho ou volta ao checkpoint.
5. **Aparelho.** Testar Android físico em paisagem, movimento + salto + habilidade com dedos independentes, suspensão de aba, cancelamento, rotação e redução de flashes. Comparar código de eventos a 30/60/120 Hz de renderização sobre passo fixo.

Este estudo foi redigido sem implementar mecânicas, gerar imagens ou executar a V7.
