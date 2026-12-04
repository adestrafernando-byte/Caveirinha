# Exu Caveirinha e o Gato — A Travessia

## Missão para o Codex Game Studios
Direção criativa: Fernando Blue Wolf. Executar revisão multidisciplinar, sem exigir que o diretor compile ou revise cada detalhe. Ler AGENTS.md e .agentlens/INDEX.md, identificar os fluxos e agentes adequados e delegar quando o ambiente permitir. Não alegar execução de agentes sem evidência.

## Decisões confirmadas recuperadas
- Plataforma de ação e exploração 2D, pixel art sombria, referências Castlevania e Blasphemous; identidade original com raízes na Umbanda e Quimbanda.
- Joana, médium de Caveirinha e dona do Gato, está abatida e pede ajuda diante de uma oferenda. O Gato mia; Caveirinha aparece em espírito, invisível a Joana. Diálogo em caixa com retrato, sem dublagem prevista.
- Caveirinha já escoltava a alma de uma garota sem nome. A primeira fase termina com a entrega dessa alma após o chefe, no portão dourado do cemitério, onde um anjo de luz com asas a recebe. A câmera fica dentro do cemitério. Só depois começa a missão contra a maldição de Joana.
- O Gato percebe presenças, revela caminhos, espanta espíritos e combate na montaria guerreira. O cemitério muda de atmosfera entre vibrações celeste, infernal e limbo.
- Versão 3 documentada: três chamas, Guardião do Esquecimento, cruzeiro de retorno, combos, esquiva, percepção e evolução. Alfa 0.4 documentada: foice com combo de três golpes, punhal espiritual, pulo duplo, defesa perfeita, controles de toque e teclado, Quiumba. Não confundir protótipo com cânone aprovado.
- Há registro de 47 artes conceituais e pranchas de poses; arquivos de imagem e código ainda precisam ser localizados e importados se ausentes.

## Revisão solicitada
1. Narrativa: preservar os acontecimentos confirmados; propor chefe inicial, diálogos, arcos e conciliação das três chamas com a escolta, sem decidir sozinho pontos em aberto.
2. Design de combate: combos terrestres e aéreos, esquiva, defesa perfeita, contra-ataques, punhal, foice, finalizações; definir sinais, janelas e reações dos inimigos.
3. Fases e exploração: mapa interconectado, atalhos, segredos, cruzeiros, progressão por habilidades e funções da escolta e do Gato.
4. Arte e áudio: preservar personagens e arte existente; propor direção visual e sonora original, legível no celular. Não copiar recursos das referências comerciais.
5. Engenharia: avaliar protótipo existente antes de propor migração para Phaser; arquitetura modular, controles multitoque, desempenho e testes.
6. QA: plano de testes de colisão, combate, progressão, checkpoints, controles e aparelho físico; distinguir testes executados dos planejados.

## Entregáveis
Inventário de fontes, relatório por especialidade, documento mestre consolidado, riscos e lacunas, backlog priorizado e plano de uma primeira fase jogável. Classificar decisões como confirmadas, propostas ou pendentes. Não alterar código, arquivos dos agentes nem cânone durante esta revisão. Fazer perguntas ao diretor somente quando realmente bloqueado.

## Fontes identificadas
Prompt_Caveirinha_Game_Studios.md; LEIA-ME.txt (Reconstrução Alfa 0.4, 21/11/2026); Caveirinha_Estudo_e_Roteiro.pdf; protótipo versão 3. A presente missão é uma síntese dos registros recuperados, não substitui as fontes completas. Verificar sua presença antes de afirmar que foram analisadas.

## Requisitos adicionais do diretor criativo — 04/12/2026
- Prioridade máxima: combate expressivo, ágil, acrobático e variado, com muitas animações, transições naturais, combos encadeáveis terrestres e aéreos e respostas claras dos inimigos. Preservar a foice original e o visual dos protagonistas.
- Incluir diversidade de armas e estilos de combate. Foice e punhal espiritual são referências existentes. Propor outras armas originais (por exemplo, corrente espiritual, espada ou bastão), cada qual com alcance, velocidade, combos, vantagens, desvantagens e progressão distintos; exemplos são propostas, não decisões finais.
- Avaliar corridas, saltos, salto duplo, cambalhotas, esquivas, ataques em movimento, defesa, contra-ataques, interrupções, ataques carregados, lançamentos aéreos, finalizações e transições para a montaria guerreira do Gato. Priorizar precisão, legibilidade e controles confortáveis no celular; testar antes de fixar tempos ou quantidades.
- Entregar uma matriz de movimentos e combos por arma e personagem, com poses-chave, duração estimada, janelas de entrada e recuperação, área de contato, reação adversária, efeitos visuais e sonoros e critérios de teste. Diferenciar arte conceitual, sprite pronto, animação integrada e recurso realmente testado.
- Auditar os arquivos existentes antes de solicitar novas imagens. Produzir lista priorizada das lacunas artísticas: personagem/arma/inimigo/cenário, ação, poses ou quadros necessários, dimensões propostas, enquadramento lateral, referência visual, alinhamento de pés e pivô, transparência, paleta, convenção de nomes e instrução de geração. Incluir sprites de combate, chefes, efeitos, tiles e cenários apenas conforme a necessidade real.
- O diretor autorizou que o ChatGPT gere as imagens faltantes a partir dessas solicitações específicas. Não exigir que ele produza ou revise manualmente cada arte. Preservar a consistência do Caveirinha, do Gato e do universo Blue Wolf; validar as pranchas e recortes antes de integrar. Não declarar que uma imagem foi gerada ou integrada sem evidência.
- Usar Castlevania e Blasphemous como referências de qualidade, não como fonte de recursos ou personagens. Entregar recomendações priorizadas para uma primeira fase excelente e um plano de expansão para um jogo maior.

## Arsenal confirmado pelo diretor — 04/12/2026
Esta decisão substitui os exemplos de arsenal especulativos anteriores: Caveirinha utiliza foice, daga (punhal), corrente, punhos e garras quando necessário. Possui também um estado de transformação com asas e foice espectral, a mais poderosa das foices. Preservar o desenho original da foice e as referências visuais já existentes. Não considerar espada ou bastão confirmados.
- Propor identidades mecânicas distintas: foice para alcance e golpes amplos; daga para velocidade e precisão; corrente para alcance variável e controle; punhos e garras para combate próximo. Estas funções são hipóteses a testar, não atributos já aprovados.
- Desenvolver combos terrestres e aéreos, transições entre armas, esquivas, contra-ataques e finalizações; avaliar liberdade de encadeamento sem sacrificar precisão e leitura. Diferenciar animações de punhos e garras.
- Estado espectral: desenvolver asas, animações de ativação/desativação, ataques exclusivos da foice espectral e possibilidades de mobilidade aérea. Estudar recurso, duração, desbloqueio, recuperação e limitações para manter as demais armas relevantes. Voo livre e valores de dano não foram confirmados.
- Solicitar ao game designer uma matriz de balanceamento por arma (alcance, velocidade, dano, risco, custo, utilidade, progressão), ao animador uma matriz de poses e transições e ao QA testes de combos, exploração, chefes e controles de toque. Gerar lista priorizada de artes faltantes para cada arma, punhos, garras, asas, foice espectral, efeitos e transformação. Aproveitar a base existente antes de encomendar imagens.
- Usar Castlevania e Blasphemous como referências de qualidade, ritmo, impacto, variedade e profundidade. Propor melhorias sem descaracterizar o universo original; registrar decisões confirmadas separadamente de hipóteses.
