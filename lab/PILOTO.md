# Piloto jogável com artes recuperadas

O piloto parte da demonstração visual e incorpora recursos da **Reconstrução Alfa 0.4**, atribuídos no `LEIA-ME.txt` a Fernando Blue Wolf. Os originais permanecem na [branch de referências](https://github.com/adestrafernando-byte/Caveirinha/tree/assets/referencias-artisticas). A amostra de origem é o blob `bbf65d09d5c7782b6f119a45815cd3dffc3b7028`. A pasta `assets/pilot/` contém cópias idênticas de `bg_moon.webp` e `ground.webp`.

## O que avaliar

1. Em paisagem, compare a postura parada com a corrida. Observe altura aparente, apoio dos pés, direção e contraste com o cenário recuperado.
2. Execute a sequência de foice e troque para a daga. Observe preparação, contato e recuperação, incluindo o retorno à guarda. O terceiro golpe reaproveita poses da Alfa.
3. Observe o Gato em repouso, corrida e inversão. Neste piloto ele acompanha a apresentação e não altera colisões ou progressão.
4. Teste teclado e toque. Veja [os controles do laboratório](README.md), o [roteiro de verificação](PILOTO-TESTES.md) e a [fila de produção](PILOTO-IMAGEGEN.md).

O piloto mantém as regras de combate, o mapa de colisão e o elenco da arena de teste. Nos estados sem quadros dedicados, a apresentação reaproveita poses recuperadas. O nome Quiumba no ZIP identifica o chefe da Alfa. O piloto evita substituir os inimigos da arena por esse desenho sem conferir a correspondência narrativa.

## Atlas e proveniência

O atlas lossless contém 26 quadros. As células do Caveirinha medem 112 × 96 com pivô em (56, 78). As do Gato medem 48 × 40 com pivô em (24, 32). As poses de alta resolução dos ataques foram reduzidas e alinhadas em derivados. As máscaras do script removem fragmentos identificáveis em algumas margens. Onde a exportação fonte já perdeu parte da pose, manter a limitação registrada e buscar a prancha completa para o próximo lote.

Para reproduzir o atlas, execute `python3 build-original-atlas.py --help` e indique a pasta `assets/` do ZIP extraído. O script requer Python com Pillow e produz `actors.webp`, `actors.json` e `clips.json`. O atlas acompanha os estados e ticks do laboratório, sem reimportar os tempos de combate do HTML da Alfa.

## Executar localmente

Em `lab/`, rode `npm ci`, `npm test`, `npm run build` e `npm run preview`. O HTML empacotado fica em `dist/index.html`. No Chrome do Android, o preview da Vercel exige acesso à conta autorizada. A versão anterior possui implantação e branch próprias.

A criação em massa fica reservada para depois da avaliação do piloto. Os prompts propostos apontam para os originais e para as poses vizinhas de cada lacuna.
