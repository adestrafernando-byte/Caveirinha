# Operação Caveirinha · auditoria independente

Revisão de 05/12/2026. A tarefa de auditoria ficou separada das alterações na simulação, no mapa e nos atlas. Os testes de navegador usam Chromium headless em loopback, com eventos reais enviados pelo DevTools. A execução em ambiente emulado mede a versão executada e seus controles. O conforto do polegar e o desempenho térmico dependem de validação em hardware físico.

## Referência anterior

Usei como baseline o HTML empacotado do piloto v2, com SHA-256 `a40a31610dbc633a75e25a3ad68228c7965f61a638f00170c3abf97bf050f007`. O teste independente abriu a arena, decodificou os quatro WebPs, verificou troca de arma, reinício e três toques simultâneos com liberação. Não houve erro JavaScript nem requisição externa nesse teste.

| Evidência na v2 | Severidade para a operação | Consequência e critério |
| --- | --- | --- |
| Uma arena fixa com duas plataformas e dois inimigos. | Alta | A estrutura anterior valida controles e combate isolado. Para testar exploração, percorrer regiões conectadas, recuperar um item, voltar por uma rota alternativa e retomar a sessão. |
| O fundo foi recuperado da Alfa e o protagonista usa a arte original. Os adversários desenhados em código têm contornos mais simples. | Média | A diferença salta aos olhos lado a lado. Aprovar cada inimigo em escala do telefone, verificando contraste, pose de ataque e recuperação. |
| Na viewport em paisagem 844 × 390, os controles ocupam dois trilhos laterais e a área jogável fica no centro. | Média | Os alvos de toque passam o teste funcional. O HUD e a escala da arena devem permitir ler o alcance e o sinal de perigo sem aproximar o aparelho. |
| A corrida original do Caveirinha tem seis quadros. A extensão alfa varia entre eles e o último pixel inferior fica entre as linhas 71 e 77 em uma célula de 112 × 96, com pés na origem y=78. | Média | Avaliar no vídeo se a suspensão prevista de uma fase se distingue de deslizamento. Conferir a transição corrida → freio → repouso e a continuidade de bacia e pés. A caixa alfa isolada não distingue cabo, tecido e sola. |
| O clipe de cambalhota tem seis poses autorais de teste. A caixa dos seis quadros termina no mesmo y=78. | Informativa | A v2 já possui uma rolagem visível. Uma comparação honesta exige avaliar a ação sob pressão inimiga, o encadeamento de saída e o intervalo de proteção. |

### Amostragem preliminar de desempenho

Em uma sessão headless a 844 × 390, razão de pixels 2, medi intervalos de `requestAnimationFrame` por seis segundos durante toques de direção, salto, ataque e esquiva. Foram 134 callbacks, mediana de 49,9 ms, P95 de 66,7 ms e máximo de 83,4 ms. Foram 81 intervalos acima de 33,4 ms. O valor caracteriza esta execução em desktop compartilhado, onde o navegador e outras tarefas competem por recursos. Usar somente medições repetidas com o mesmo harness e ambiente para comparar builds. A meta de 60 FPS em aparelhos compatíveis equivale a aproximadamente 16,7 ms por quadro.

## Critérios para o novo piloto

- **Alta. Travessia completa.** Um vídeo contínuo deve mostrar começo, transições entre regiões, pelo menos uma recompensa pesquisável, um confronto e a saída narrativa. Anotar partes recortadas do vídeo e registrar a duração observada. Uma rota curta de auditoria e o alvo de 20–30 minutos são métricas separadas.
- **Alta. Combate e resposta.** Exercitar golpe leve, pesado e carregado, troca ou ramificação, defesa perfeita, lançador, perseguição aérea e aterrissagem. Verificar resposta visual em antecipação, contato e recuperação, inclusive em ataques errados, evasão e inimigos pesados. Distinguir regressões de equilíbrio e de arte.
- **Alta. Controles.** Em paisagem, testar três contatos simultâneos, retorno de aplicativo, foco, esquiva e transição de sala sem prender um botão. Comparar com teclado os mesmos comandos. Em aparelho físico, verificar conforto e precisão dos polegares e repetir após aquecimento.
- **Média. Comunicação artística.** Marcar o que é arte original recuperada, pose nova, efeito procedural e reaproveitamento. Conferir se as ligações entre poses mantêm apoio e direção e se o Gato continua visível perto de pisos escuros.
- **Média. Desempenho.** Registrar método, amostra, dispositivo, resolução, mediana e cauda de frame time em combate, exploração e transição. Reproduzir em Android físico antes da aprovação da meta de 60 FPS.

## Revisão da operação integrada

| Achado | Severidade e encaminhamento |
| --- | --- |
| **Corrigido e testado.** O save traz a sala e `world.spawnX`. A primeira versão da integração buscava `room.spawnX`, ausente no catálogo, e podia retomar na sala certa em posição errada. A arena agora lê `world.spawnX`. Após ativar o Cruzeiro e recarregar, o personagem reapareceu em x=400. | Alta, resolvida no caso exercitado. |
| **Observado em execução.** No Chromium, com comandos de teclado e sem injeção de estado de jogo, fiz a introdução, atravessei a Alameda, ativei o Cruzeiro, interagi com o Gato nos Jazigos e percorri o atalho Pátio → Cruzeiro → Pátio. | A navegação, a Chama, o save e a rota alternativa têm verificação independente. A rota direta até a primeira volta ao Pátio foi medida em 36 s de relógio naquele ensaio, com pouca exploração e cenário headless. Não estabelece duração de campanha em uma partida humana. |
| **Conclusão funcional.** Na mesma rota com entrada de teclado real, derrotei os dois inimigos do Pátio, ativei a antessala, derrotei o Guardião e finalizei o diálogo do Portão. O estado persistido indicou fim da travessia. A sequência inteira registrou 57,35 s e terminou com 35 de 100 pontos de vida. A prova usa um snapshot congelado com a mesma simulação e o mesmo mapa. Uma alteração posterior na arena acrescentou a arte de abertura do Portão e ocultou o sprite da garota após a entrega. | Alta para a meta de campanha. A duração alvo de 20–30 minutos ainda não está demonstrada. O ensaio foi uma rota direta com leitura mínima e sem colecionar os segredos. |
| **Profundidade observada.** A rota venceu os encontros obrigatórios por aproximação e repetição de ataque leve, sem recorrer ao pesado, à defesa perfeita ou à perseguição aérea. | Alta para o objetivo de domínio. Manter uma rota de aprendizado, mas testar confrontos que recompensem alcance, guarda, janelas de punição e alternância entre armas. |
| **Observado no atlas e no código.** Há 20 poses derivadas no atlas de respostas, incluindo defesa, dano, troca e ataques pesados. A revisão adicionou 12 quadros de corrida em `gait.webp`. A apresentação avança esse ciclo conforme a velocidade horizontal. A cambalhota ainda tem seis quadros. O Gato dispõe de repouso, corrida e deslocamento de cena, com substituição de pose no salto. | Média. A corrida atinge a faixa solicitada. A avaliação da continuidade da passada, os ciclos da cambalhota e do Gato e os quadros próprios de cada golpe permanecem critérios de aprovação. |
| **Observado na arquitetura.** As oito regiões têm geometria, indicadores e objetivos distintos. O Phaser reutiliza as texturas de fundo por chave e reconstrói as camadas rasterizadas de cenário na troca, com descarte explícito ao finalizar a cena. | Média. Solução adequada ao recorte. Medir custo e picos de frame time ao atravessar as arestas e voltar repetidamente antes de ampliar o mapa. |
| **Pendente de aprovação.** Defesa, reposicionamento e câmera já têm sinais distintos, enquanto a sensibilidade ao polegar, a leitura do Gato e a percepção de fluidez ainda precisam de revisão em Android físico com uma partida registrada. | Alta para lançamento. Testes automatizados contribuem para a decisão e não constituem aceite de produto. |

### Revisão de gravação e correções

Revisei quadros de duas gravações reais feitas pela frente de QA. A travessia tem 56,4 s e a demonstração de mecânicas tem 40,77 s, ambas em 1280 × 720 com exportação H.264 a 30 fps. Essa cadência é do arquivo e não mede o navegador. A travessia confirma a troca de ambientes, a presença de inimigos, a arena e o diálogo final. Em escala de tela, parte do sprite escuro de Caveirinha se confunde com o chão e o Guardião ainda tem acabamento diferente. A arte do Portão produz contraste forte no desfecho e sua borda retangular continua visível como composição provisória.

A gravação revelou o aviso “Treino concluído” em salas sem combate. A condição original de vitória aceitava o conjunto vazio de inimigos e disparava feedback inadequado. A integração corrigiu a apresentação para suprimir aviso sem inimigos e usar “Área segura” depois do combate. Os vídeos registram o estado anterior dessa apresentação.

Confirmei a alteração de equilíbrio que reduz em 55% o dano leve recebido por Golem e Guardião durante preparação e contato, com aviso de absorção. Repeti a travessia com teclado no snapshot que inclui o ajuste, o ciclo de 12 quadros e a arte do Portão. O trajeto completo passou sem exceções JavaScript em 93,40 s de relógio, com 59 pontos de vida, confirmação de entrega persistida e reaparecimento em x=400 após recarregar. Permaneci com a foice e venci usando a sequência terrestre até `f-03`. O teste verificou que o ajuste preserva a rota e que alternar armas ainda é opcional para esse percurso. As duas durações foram coletadas com carga variável de processos e não medem isoladamente o efeito do ajuste.
