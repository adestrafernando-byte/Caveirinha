# Caveirinha V7 · Plano de QA comparativo

Estudo de 06/12/2026. Os casos abaixo são planejados para uma build V7. A evidência existente vem da V6, incluindo 45 testes aprovados, aquisição da língua e uso do laço no Chromium. A bancada V5/V6 estabilizou o p95 em 66,6–66,7 ms no desktop e 50,1 ms em viewport Android emulado. A variação entre rodadas foi maior que a diferença entre versões. [QA V6](/workspace/Caveirinha-V6/lab/V6-QA.md) · [Auditoria independente V6](/workspace/Caveirinha-V6/lab/V6-AUDITORIA.md)

## Lacunas que entram no recorte

| Evidência ou fragilidade V6 | O que a V7 precisa verificar |
| --- | --- |
| A bancada rodou na Oferenda. O encontro com o Demônio e o uso da língua na Câmara não foram medidos sob carga. | Medir a sala comum e uma rota de combate comum entre versões. Medir também o trecho espiritual novo em uma série própria. |
| A captura independente de V6 usou resolução Android e teclado. O uso simultâneo de direção, modificador e ação da língua em aparelho físico continua pendente. | Rodar entradas reais de toque em Chromium e repetir no Chrome Android de entrada e intermediário. Registrar separadamente. |
| A abertura do selo e a notificação superior de troca apareceram ao mesmo tempo. O nome do chefe morto e 0/67 permaneciam no HUD em uma captura. | Avaliar prioridade e expiração de feedback em interação encadeada, distinguindo estado do alvo, objetivo do cenário, escolha e resultado. |
| A língua foi adquirida e salva, mas o equipamento ativo retornou à foice após recarregar. A Sombra presa e lançada usou poses de contingência. | Distinguir posse de equipamento ativo no roteiro. Verificar a aparência persistente separadamente e testar legibilidade de captura/arremesso caso os clipes continuem provisórios. |
| A rota independente da Fenda terminou com 2 HP ao pressionar ataques próximos. A arte tem telegráficos curtos e escuros. | Incluir leitura de aviso e contra-jogo do Demônio, sem depender de arremetida cega nem tratar o tempo do operador como tempo de novato. |
| A V6 corrigiu flags textuais e saves em que a Fenda aparecia limpa sem a língua. | Preservar correções e validar novos estados espirituais incompatíveis, inclusive aparência ativa sem desbloqueio e NPC concluído com resolução inválida. |

## Rota principal · save vazio

O teste inicia com armazenamento novo e percorre uma partida completa por teclado ou toque. DevTools pode observar sala, vida, equipamento e flags. Ações de jogo entram pelos controles; o teste não injeta posição, vida, resultado ou conclusão.

| Caso | Roteiro | Aprovação |
| --- | --- | --- |
| RP-01 | Oferenda → Alameda → Cruzeiro. Avance a conversa de Joana, enfrente o Quiumba e ative o marco. | Ordem narrativa correta. Reinício e recarga retornam ao último marco previsto. |
| RP-02 | Cruzeiro → Jazigos → Ossário → Pátio. Verifique a saída sem a Chama, peça percepção ao Gato, desbloqueie salto duplo e retome. | Saída fecha e abre no evento correto. Os dois saltos ficam disponíveis após o evento. |
| RP-03 | Limpe o Pátio com a guarda do Vigia, use o atalho nos dois sentidos e salve na antessala. | O forte rompe a guarda, o retorno conserva as travas coerentes e o combate é retomável a partir do marco. |
| RP-04 | Derrote o Guardião e avance até a entrega no Portão Dourado. | A entrega acontece depois do chefe, registra a conclusão e restaura o Portão ao recarregar conforme a política de save. O gancho de Joana continua na ordem prevista. |
| RP-05 | Em nova partida, deixe os dois NPCs espirituais de lado. | A rota principal segue até a entrega sem exigir os NPCs ou uma aparência desbloqueada. |
| RP-06 | Em uma sessão distinta, visite a Fenda e a Câmara dos Ecos em save vazio. Teste selo fechado com arma errada, rendição e S + H, selo com língua, laço e arremesso. | Uma aquisição, uma abertura de passagem e uma resposta coerente por ação. Sair e recarregar preserva as flags; a política de re-equipar é registrada como observada. |

## Ramais espirituais · dois NPCs opcionais

Celina parte do Cruzeiro (x260), com memória na Alameda (x630) e campo na Oferenda (x700). Abel está na Câmara dos Ecos (x330), com memória na Fenda (x600, após abrir o selo) e campo na Câmara (x805). A contemplação no Cruzeiro (x120) é o ponto de reversão de aparência. O ensaio do Bafo fica no Cruzeiro (x820). As posições são referências de navegação para a build candidata. Use salvamentos separados para testar resultados exclusivos e acione as escolhas pelos botões reais, com teclado e toque.

| Caso | Roteiro | Aprovação |
| --- | --- | --- |
| RE-01 | Investigue o primeiro e o segundo NPC. Verifique cada comando de aceitar e recusar, inclusive botão mantido e retorno após fechar o diálogo. | Escolha legível e aplicada uma vez por acionamento deliberado. Recusa conserva resultado neutro e deixa a rota principal disponível. |
| RE-02 | Aceite a escolta de Celina no Cruzeiro, afaste-se, retorne e leve-a à Oferenda. Recarregue antes e depois da confirmação final em partidas separadas. | Celina retoma do estado coerente. Só a conclusão do ramal concede a aparência correspondente. O prêmio não se repete ao reabrir o santuário. |
| RE-03 | Encontre Abel na Câmara dos Ecos. Abra a opção de dissipar, cancele pelo controle exibido e compare o estado. Em outro percurso, confirme pelo controle exibido. | Cancelamento mantém o estado anterior. Só confirmação conclui dissipação e habilita o resultado correspondente. |
| RE-04 | Em duas partidas de resultado, obtenha **uma aparência de luz** e **uma de sombra**. Recarregue para confirmar cada aparência. Depois serene um nível pela contemplação no Cruzeiro e recarregue no estado original. | A aparência ativa é exclusiva, persistente e reversível. Serenar restaura a aparência original quando a ressonância chega a zero e preserva a decisão do NPC. Nenhum efeito visual ou prêmio é duplicado. |
| RE-05 | Morra em combate com escolta em curso e repita com uma aparência já adquirida. Refaça com os NPCs recusados. | A morte e a recusa mantêm resultado neutro para a decisão espiritual. Recomeço restaura um estado jogável e não concede aparência por uma falha de combate. |
| RE-06 | Tente manipular ordem com Recarregar, Retomar e Interagir repetido em portas, santuário e dissolução. | Uso fora da janela recebe resposta clara. Nenhum atalho, duplicação ou perda do caminho principal. |
| RE-07 | Na área de ensaio, acione o Bafo pelo comando exibido no teclado e por toque. Observe o recurso próprio antes, durante e após acionar. Repita com saldo insuficiente, segurando o botão e após sair e voltar da área. | A condição de uso, a cobrança e a recuperação seguem a regra da build, com feedback claro. Os demais recursos preservam o comportamento esperado. Não há gasto duplicado por botão mantido nem ativação em condição indisponível. |

Para RE-04, conferir também as âncoras em idle, corrida, esquiva, salto, golpe de foice e língua sob as três aparências. Vida, colisões, alcance, janelas de combate e interações devem produzir as mesmas transições para as mesmas entradas, salvo regra mecânica aprovada. Tentar desbloquear as duas aparências por trajetórias legítimas e confirmar a exclusividade de uso conforme a política final de inventário.

## Migração e continuidade · save V6 separado

1. Colete saves V6 legítimos de partida inicial, Cruzeiro com Chama, língua adquirida antes do selo, Câmara já aberta e entrega concluída. Registre o hash do HTML e o estado esperado de cada save. Faça cópia para o teste.
2. Abra a V7 na mesma origem ou importe a cópia no perfil de QA. Confirme checkpoint, língua, selo, atalhos, escolhas antigas, conclusão e estado inicial dos NPCs novos. Mudança de endereço por si só não testa migração de localStorage.
3. Na V7, grave uma escolha espiritual em cada perfil migrado que permita acesso. Recarregue e confira preservação dos campos anteriores e do resultado novo. Teste a recuperação em memória se o armazenamento estiver indisponível.
4. Rode fixtures inválidas separadas, incluindo strings “false”, JSON truncado, checkpoint desconhecido, escolha sem seu NPC, aparência ativa sem aquisição e aquisição duplicada. Registre a política de reparo e mantenha o caminho principal jogável.

## Controles e aparelhos

- **Desktop no Chromium.** Teclado para navegação, J/Q/H para combate, S + H para execução da Fenda, E para interagir e acionamento dos controles exibidos para aceitar, recusar, cancelar e confirmar. Validar teclado mantido, repetição, botão com foco e retorno de aba.
- **Android emulado.** Paisagem 844 × 390, DPR 2, mais retrato de 390 × 844 e largura mínima de 320 px. Validar três dedos, deslize horizontal e vertical, direção + salto + ataque, S + Forte em toque e soltar a carga enquanto se mantém direção. Abrir diálogo com contatos ativos, rotacionar e reaplicar toque após cancelamento. Conferir que escolha destrutiva exige gesto próprio e que o alvo de toque permanece pelo menos 48 × 48 pixels CSS onde o layout promete essa área.
- **Android físico.** Usar um aparelho de entrada e um intermediário. Registrar aparelho, Android, Chrome, taxa de tela, orientação, escala visual, modo de energia e temperatura inicial/final. Executar os trechos de combate na Fenda e no Pátio, uma escolta, uma recusa, uma confirmação e uma recarga. Incluir brilho baixo, troca real de aplicativo e retorno da área segura do navegador. Medir latência percebida com vídeo da tela e, quando houver saída de trace, guardar captura DevTools Android.
- **Acesso à prévia.** Verificar a URL exata em sessão autorizada e em sessão anônima, registrando separadamente carregamento e barreira de autenticação. Nenhum aparelho físico conta como aprovação até executar o roteiro.

## Bancada V6 ↔ V7

Servir os HTMLs empacotados no mesmo loopback, registrar SHA-256, bytes brutos e bytes gzip. Usar um único Chromium, mesma versão, backend, viewports e dimensões efetivas do canvas. A comparação começa após preaquecer por dois segundos em cada sala, sem gravação ou Chrome concorrente. Ativar `?perfil=leve` em uma ablação separada, na mesma build, sem combinar seus dados com o perfil normal.

| Ensaio | Condições e comparação |
| --- | --- |
| Cena comum leve | Oferenda após diálogo, save limpo, estímulo igual de movimento, salto, ataques e troca. Rodadas alternadas V6 → V7 → V7 → V6 → V6 → V7 por perfil. |
| Cena comum de combate | Pátio ou Fenda, escolhido antes da execução, com estado inicial equivalente produzido pelo roteiro de jogo. Aplicar sequência fixa de 15 s. Evitar que uma saída de sala ou morte transforme a maior parte da amostra em tela inerte. |
| Carga exclusiva V7 | Capturar uma escolta e uma decisão espiritual, incluindo troca de aparência. Comparar V7 normal e leve na mesma cena e sequência. Registrar o novo custo separadamente da comparação entre builds. |
| Persistência e empacotado | Medir abertura, tempo até primeira interação e tamanho, com armazenamento limpo e com cópia V6. Em teste sem rede externa, verificar que o HTML empacotado consegue começar por loopback. Registrar políticas do navegador caso impeçam abertura direta por `file://`. |

Em cada janela, salvar rAF/s, quadros do canvas, p50/p95/p99 do intervalo, quantidades acima de 33,3 e 50 ms e duração. Quando instrumentado de forma equivalente nos dois builds, guardar o custo de simulação e apresentação. Usar pelo menos três passagens por condição e mostrar valores individuais. Resultado dentro da dispersão com p95 estável indica **inconclusivo para ganho ou regressão**. Repetir se dimensões, cena, backend ou contenção mudarem. Comparar perfil leve e normal quanto a legibilidade dos avisos de ataque e das escolhas.

## Evidência e aprovação

Registrar versão, meio de entrada, caso, estado anterior/posterior, resultado e arquivo. Guardar logs e capturas curtas de aquisição, escolha segura, aparência restaurada e regressões. Separar testes de lógica, Chromium emulado e Android físico. Qualquer rota que avance apenas com injeção de estado serve como diagnóstico, com uma etiqueta própria.

Para aprovação funcional, exigir a rota principal em save vazio, os dois ramais opcionais, o ensaio do Bafo, migração V6 sem perda e controles sem travamento nem confirmação involuntária no recorte de laboratório. Congelamento, perda de save, bloqueio da rota principal e dissipação acionada ao cancelar são bloqueadores. O tempo de uma rota automatizada verifica continuidade. Duração de novato exige sessões observadas separadamente.
