# Operação Caveirinha · A Travessia

Este recorte jogável liga a Oferenda, a Alameda, o Cruzeiro, os Jazigos, o Ossário, o Pátio, a Arena e o Portão Dourado. O caminho inclui diálogos, percepção do Gato, desbloqueio de salto duplo, dois segredos, atalho bidirecional e dois marcos de retorno com persistência de progresso. A entrega da garota encerra o arco e mantém a investigação de Joana como próximo objetivo.

## Controles e comportamento

| Ação | Teclado | No toque |
| --- | --- | --- |
| Mover e inverter | A/D ou setas | Direcional lateral |
| Saltar | Espaço | Salto |
| Golpe leve | J | Ataque |
| Golpe pesado / carregar | Toque ou segure H, solte para golpear | Toque ou segure Forte |
| Guarda e defesa perfeita | K | Guarda |
| Esquiva | L ou Shift | Esquiva |
| Alternar foice e daga | Q | Troca |
| Interagir ou avançar diálogo | E | Usar ou Continuar |
| Retomar do marco | R | Retomar |

- Ramifique o combo de foice com **Elevar** ou **Mergulho** durante a entrada do golpe seguinte. Alterne ataques no solo e no ar, com lançamento, perseguição e queda. Para a daga, avance durante a ramificação para dar uma estocada de aproximação.
- O botão Forte solta um golpe pesado no toque curto. Segure até o aviso de carga e solte. A esquiva cancela a carga. **Baixo + Forte** aciona finalização somente com um alvo menor, próximo, debilitado e atordoado.
- A Sombra encurta a antecipação. O Golem anuncia uma pancada que exige sair ou saltar. Golem e Guardião absorvem parte do dano leve durante preparação e contato. Um golpe pesado ou a janela de recuperação compensa o compromisso de atacar.
- Encontre a Chama nos Jazigos e use a ação do Gato para liberar salto duplo. O Gato acompanha com cadência própria e tem função na descoberta. Ative o Cruzeiro ou a Antessala para recuperar vida e persistir o retorno.

## Arquitetura e comparação

| Dimensão | Piloto de artes originais | Piloto de jogabilidade v2 | Operação |
| --- | --- | --- | --- |
| Estrutura | Arena | Arena, controles e física revistos | Oito salas, provas narrativas e progressão persistida |
| Combate | Dois estilos, quatro clipes sincronizados | Buffer, esquiva e ataques aéreos revistos | Ramificações, carga, peso, finalização condicional e variações inimigas |
| Arte | 26 quadros recuperados | Mais 22 quadros de teste | Mais 46 quadros no atlas, incluindo corrida de 12, reações e derivações de inimigos e escolta |
| Validação | Sete testes de simulação | Doze testes de simulação e sequência de cambalhota no Chromium | Vinte testes de simulação, dois de progressão e travessia auditada por comandos reais no Chromium |

O motor Phaser segue responsável pelo carregamento gráfico, cena e áudio. A simulação fixa em 60 ticks por segundo e o progresso por sala independem dele. A geometria é um argumento da simulação, e eventos ligam os clipes, som, pausa de impacto e câmera. Os WebPs e JavaScript são incorporados ao HTML de produção. Manter Phaser nesta etapa preserva a base testável. Uma decisão de migração ainda dependeria de perfis em Android físico e de uma prova que isolasse o gargalo.

## Evidências e limites

- [Pesquisa técnica e licenças](OPERACAO-PESQUISA-E-LICENCAS.md)
- [Inventário de animações](OPERACAO-ANIMACOES.md)
- [Auditoria independente](OPERACAO-AUDITORIA.md)

O recorte ainda precisa de conteúdo, cadência e testes de jogo para demonstrar uma primeira fase de 20–30 minutos. O tempo de uma rota automatizada mede o caminho crítico exercitado e não substitui sessões humanas. Parte das animações de salto, cambalhota, Gato, inimigos e golpes ainda usa ciclos curtos ou reaproveitamento. Os números de desktop emulado não validam 60 FPS no Android físico. As conclusões de qualidade comercial permanecem abertas.
