# A Travessia · teste jogável V5

Abra a prévia no Chrome em paisagem no Android e autentique com a conta autorizada no projeto. O jogo aceita teclado e toque. A base de comparação é a V4 publicada e a versão V5 usa a mesma arte de cenário e dos protagonistas. [Prévia protegida](https://caveirinha-laboratorio-33vuzmegn-bluewolf71427321893-3292.vercel.app/) · [Perfil leve](https://caveirinha-laboratorio-33vuzmegn-bluewolf71427321893-3292.vercel.app/?perfil=leve)

## Roteiro de jogo

1. Na Alameda, acerte **Ataque** e pressione **Troca** cedo. Com teclado, use **J** e **Q**. O comando fica no buffer até a janela em recuperação. Ao errar ou bater em uma guarda fechada, o encadeamento não ocorre. No ar, um acerto de foice pode levar à estocada aérea de daga, e vice-versa. O elo fica disponível novamente ao pousar.
2. Nos Jazigos, peça ao Gato que revele a Chama da Passagem. Salte e pressione **Esquiva** no ar. Ela pode ser usada uma vez até aterrissar, independentemente do salto duplo.
3. Na arena final, encare a guarda nova na segunda fase do Guardião. Rompa com **Forte** ou defesa perfeita. A guarda volta a fechar após a janela de punição.
4. Ao deixar um inimigo menor em recuperação de dano com pouca vida, pressione **Mergulho + Forte** no chão. O enquadramento curto só aparece se a finalização acertar. A preferência de movimento reduzido desativa o enquadramento.
5. Depois de um encontro, abra o diálogo de uma presença encaminhável. Use **E / Usar** para encaminhar ou **S / Mergulho** para voltar depois. O adiamento deixa a presença disponível e só a confirmação grava o encaminhamento.

## Testes e comparação

Os 31 cenários de simulação e mundo passaram. Cinco casos novos cobrem troca em acerto, erro e guarda, troca aérea, limitação da esquiva aérea, mudança de fase do Guardião e adiamento do encaminhamento. O comando `node --test --test-isolation=none *.test.mjs` em `lab` discrimina cada caso com Node 24. A configuração da Vercel usa Node 22, `npm test` e `npm run build`.

| Perfil em Chromium headless | V4 | V5 | Intervalo p95 V4 / V5 |
| --- | ---: | ---: | ---: |
| Desktop, 1280 × 720, DPR 1 | 30,87 quadros/s | 31,81 quadros/s | 50,1 / 50,1 ms |
| Android emulado, 844 × 390, DPR 2 | 33,80 quadros/s | 33,18 quadros/s | 50,05 / 50,05 ms |

Em cada viewport, duas rodadas por build na Oferenda, ordem V4 → V5 → V5 → V4. Cada janela de oito segundos usou a mesma sequência de comandos, WebGL com SwiftShader e medidas de rAF e de quadros do canvas. As contagens coincidiram e não houve exceções. O arquivo `Caveirinha-V5-Bancada.json` contém as amostras. As pequenas diferenças de taxa média e o mesmo p95 não sustentam uma conclusão de ganho de motor ou de regressão móvel. A carga da arena e o Android físico ainda precisam de medição.

| Artefato comparado | SHA-256 |
| --- | --- |
| V4 | `114cfdd633f76f8a9547e9c87cd3a88e03f3b39982e1e0f2b2c6a2c7c32470a3` |
| V5 | `f362a3300bf3354568fce63909b4c34a671a37a2c1dd1458a846a64b81945a59` |

[Pesquisa, licenças e decisões de integração](V5-ENGENHARIA.md)

## Partidas de verificação

Um roteiro por entradas de teclado no Chromium confirmou a primeira troca foice–daga na Alameda, com `d-04` e o Quiumba ainda vivo. Uma segunda execução percorreu o jogo até o Portão em 52,86 s, com o Encaminhamento da Alameda adiado e depois confirmado, recarga no Cruzeiro, Chama, esquiva aérea nos Jazigos, atalho, Vigia e Guardião. O Guardião entrou em segunda fase com guarda fechada e o personagem terminou com 11 HP. A simulação foi observada por DevTools. Os comandos fizeram as ações. Nenhuma exceção JavaScript foi registrada na rota concluída.

Na primeira tentativa de rota, insistir na carga longa contra o Vigia terminou em morte no Pátio. A repetição chegou ao Portão usando golpes fortes curtos na abertura e ataques leves quando a guarda estava aberta. O tempo da rota verifica continuidade. Ele não estima duração de uma primeira sessão.

A troca aérea e a defesa perfeita contra o Vigia foram verificadas por simulação. O enquadramento da finalização é acionado pelo evento de acerto do simulador. A defesa perfeita no Guardião, a ergonomia em Android físico e a qualidade das animações ainda precisam de playtest.
