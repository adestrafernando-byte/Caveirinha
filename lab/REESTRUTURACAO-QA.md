# QA de controles da reestruturação

Execução em 05/12/2026 no Vite em loopback, com Chromium 156.0.8078.79 no Debian 13 e Node.js 24.22.3. Os eventos de ponteiro e teclado vieram do protocolo DevTools. A perda de foco foi acionada pelo evento `blur` no navegador enquanto três contatos estavam ativos.

| Caso | Resultado |
| --- | --- |
| Teclado e HUD | O laboratório abriu. D movimentou, Q exibiu Daga e R restaurou Foice. |
| Três contatos | Em 844 × 390, esquerda, salto e ataque ficaram ativos simultaneamente. O jogador saltou. |
| Deslize do polegar esquerdo | Mantendo salto e ataque, o contato saiu da esquerda, passou neutro pelo centro sem acionar Mergulho e entrou na direita. O retorno à esquerda preservou os dois contatos da mão direita. |
| Perda de foco | O evento limpou os três botões mantidos. O deslocamento e a soltura dos contatos antigos não os reativaram. Um toque novo voltou a funcionar. |
| Esquiva | O botão de pelo menos 48 × 48 px voltou a esquivar após a perda de foco. Shift também iniciou a esquiva no teclado. |
| Enquadramento | O canvas ficou centralizado sem corte horizontal em 844 × 390, após redimensionamento e recarga. O botão de ataque permaneceu acessível em 390 × 844 e a página não excedeu a largura em 320 × 568. |
| Regressão | As 12 verificações da simulação passaram com os ajustes de movimento e combate integrados. O teste de navegador foi repetido nessa versão e não capturou exceções JavaScript. |

**Pendente em Android físico.** Verificar conforto da esquiva, cancelamento ao alternar entre aplicativos e troca de orientação com os polegares ativos.
