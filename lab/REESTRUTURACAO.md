# Segundo piloto · movimento e combate

A revisão usa Blasphemous 1 como referência para o compromisso de um golpe, a janela de evasão e a leitura da recuperação. Blasphemous 2 orienta a distinção entre armas e a passagem entre ações terrestres e aéreas. O piloto mantém os personagens, armas e cenário de Caveirinha e usa regras calibradas para a arena própria.

## Como avaliar

1. No Android em paisagem, comece a correr, solte a direção e inverta sem tirar o dedo do direcional. O centro deve ficar neutro. Use **Esquiva** e observe a cambalhota completa. No teclado, use **Shift** ou **L**.
2. Compare um toque curto em **Salto** com um toque sustentado. Teste salto duplo, pouso e uma esquiva seguida de salto. Segure uma direção e use salto e ataque com outros dedos.
3. Encadeie os três golpes de foice. Use **Elevar + Ataque** e ataque no ar. Depois use **Mergulho + Ataque** no ar e observe a reação no pouso. Troque para a daga, teste a estocada, o corte de retorno e a estocada aérea.
4. Compare a leitura do acerto, da esquiva e do contra-ataque. O Quiumba pode ser lançado e o Guardião resiste a esse lançamento. Observe o Gato acelerar, desacelerar e atravessar desníveis com movimento próprio.

## Implementação

A camada de entrada mantém os contatos independentes e oferece deslize horizontal com centro neutro. Perda de foco, mudança de orientação e cancelamento limpam contatos. A simulação segue determinística a 60 Hz, com aceleração, frenagem e inversão próprias. Usa tolerância de borda, buffer de comandos, salto variável e esquiva de 19 ticks, com proteção entre os ticks 2 e 10 e saídas antecipadas explícitas. Os golpes mantêm início, contato e recuperação no relógio da simulação. O pouso em mergulho tem contato único e os inimigos têm reações coerentes com impacto, lançamento e peso.

O Phaser renderiza os eventos. Pausa breve no impacto, partículas, reação de pouso e impulso de câmera dão leitura ao contato. O movimento reduzido desativa o impulso de câmera. O Gato segue com aceleração, apoio, salto e cadência próprios, fora das caixas de combate.

## Arte do piloto

O atlas de movimento separado inclui **22 quadros de teste** gerados com ImageGen a partir das referências da Alfa `attack_00.png`, `attack_05.png` e `attack_09.png`. Cobre cambalhota, salto, queda, pouso, faixas aéreas de foice e daga e retorno da daga. Preserva a leitura do crânio, capuz, roupa, pingente e calçado, com células compatíveis com o pivô já usado. As tiras originais da Alfa continuam preservadas. Poses ainda descobertas reutilizam o atlas recuperado. O mergulho já funciona na simulação e ainda precisa de uma pose dedicada.

O script `build-motion-atlas.py` empacota as três pranchas brutas na ordem indicada pelo próprio comando. O atlas e os metadados desta avaliação estão versionados. A validação integrada no Chromium registrou **os seis quadros da cambalhota** em sequência. [Evidência de QA](REESTRUTURACAO-QA.md)

O piloto aguarda avaliação em Android físico. A produção artística em massa fica suspensa.
