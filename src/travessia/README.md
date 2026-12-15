# Exu Caveirinha e o Gato — A Travessia

Abra index.html com os três arquivos JS na mesma pasta. Para servir em rede local, execute `python3 -m http.server 8000 --directory src/travessia` na raiz e abra a porta 8000 no navegador. Prefira paisagem no celular. Para gerar um arquivo autônomo use `python3 tools/build_travessia.py Travessia.html` com um caminho novo. A gravação local depende da origem e das permissões do navegador. Prefira HTTP para manter o progresso.

| Teclado | Toque | Função |
|---|---|---|
| E ou Enter | Ação | Avançar, descansar, ouvir o Gato, acender ou entregar |
| Setas horizontais ou A/D | ◀ ▶ | Caminhar e orientar a defesa |
| Espaço duas vezes | Pular | Salto duplo |
| J | Golpe | Pressione de novo na recuperação para encadear. Também funciona no ar |
| K | Defesa | Segure para reduzir dano frontal. Acerte os ticks 3 a 7 para aparar e use J para contra-atacar |
| L | Rolar | Esquiva com janela de invulnerabilidade |
| Q | Troca | Foice de três golpes ou daga de dois. No menu, fim ou pausa, pressione Q duas vezes para reiniciar |
| M / P | Mapa / Pausa | Consultar ou retomar |

Use a foice à distância ou a daga de perto. O golpe a curta distância contra um alvo com até dois pontos de vida executa uma finalização automática. Observe a faixa no chão. Salte na fissura e role durante o avanço.

Passe pela Alameda e descanse no Cruzeiro. Acenda uma chama em cada uma das três salas seguintes. Nos Jazigos e no Ossário, ouça o Gato para revelar plataformas com lembranças opcionais. Limpe o Pátio e interaja na cruz para salvar e abrir o retorno ao Cruzeiro. A garota fica em abrigo durante o confronto. Após vencer, aproxime-se do anjo no Portão Dourado e use Ação.

O save v1 em localStorage guarda marcos, salas vistas ao salvar, lembranças, chamas, vitória e entrega. Inimigos comuns reaparecem ao entrar na sala. Recarregar ou morrer restaura o último marco com vida cheia. A entrega encerra esta fase.

Código sob a licença MIT do repositório. Imagens procedurais de art.js e sons sintetizados em game.js foram criados para esta entrega. Identidade e narrativa de Fernando Blue Wolf. Representações provisórias até revisão das pranchas autorais. Nenhum recurso de Blasphemous ou dos clones integra o jogo.

[Pesquisa e ADR](../../design/caveirinha/PESQUISA-TECNICA.md) · [Testes](../../production/qa/smoke-2026-12-15.md)
