# A Travessia V6 · auditoria independente

## Base de comparação

A V5 permitia concluir a entrega e restaurava uma partida concluída no Portão Dourado. O aviso de investigar a situação de Joana funcionava como gancho. A rota documentada concluiu a entrega em 52,86 s com entradas de teclado. O primeiro percurso falhou no Vigia com cargas longas sucessivas. A repetição alternou golpes fortes curtos e ataques leves durante a abertura. Esses tempos medem continuidade de uma rota conhecida. [Validação V5](V5-VALIDACAO.md)

A V5 armazenava os dados na chave `caveirinha-travessia-v1`. Como o navegador isola o armazenamento por origem, o teste de continuidade deve reutilizar a mesma origem ou carregar uma cópia controlada do save anterior. Abrir dois endereços distintos de prévia verifica uma partida nova em cada origem.

## Verificação reproduzível

| Escopo | Procedimento | Evidência esperada |
| --- | --- | --- |
| Migração | Gerar três partidas na V5, uma inicial, uma com marco ativo e uma após a entrega. Abrir a V6 na mesma origem com cada estado. Incluir um save legado com as coleções opcionais ausentes. | Marco e progresso existentes restaurados, novo caminho acessível conforme os requisitos e nenhuma exceção ao carregar. |
| Corrupção | Repetir com JSON inválido, coleções de tipo inválido, checkpoint desconhecido e armazenamento recusado. | Recuperação para um estado válido. A sessão consegue avançar com o armazenamento indisponível. |
| Bloqueios | Atingir os limites de sala antes e depois de cada ação obrigatória. Recarregar imediatamente após a aquisição e repetir após voltar pelo caminho. | Mensagem coerente na tentativa prematura, passagem depois da ação e persistência da habilitação. |
| Arte | Conferir hashes do material original, resolução, transparência e pivôs dos arquivos novos. Assistir ao uso do recurso no tamanho de exibição do jogo. | Material de origem preservado, atlas carregado e leitura consistente com efeito e lógica de interação. |
| Acesso | Abrir em sessão sem autenticação o endereço exato da implantação V6 e pedir a um usuário autorizado que abra a mesma URL no Chrome em paisagem. | Sessão anônima recebe barreira de acesso. A sessão autorizada recebe a versão esperada. Cada resultado deve ser registrado separadamente. |

## Teste independente de código e armazenamento

Executei o módulo de mundo no Node com armazenamento isolado. Usei o formato legado sem os campos da língua, um segundo save legado com a entrega já concluída e casos com JSON corrompido, checkpoint desconhecido e acesso ao armazenamento recusado. O Cruzeiro restaurou o marco em x400 com o encaminhamento, a Chama e o atalho anteriores. O save concluído restaurou o Portão em x672. A campanha continuou em memória quando ler e gravar o armazenamento gerou erro.

Entrei na Fenda pelo Cruzeiro, concluí o diálogo e cheguei à borda direita com a trava fechada. O teste alimentou o evento `tongue-acquired` em `stepWorld` e confirmou a persistência da aquisição independentemente do selo. Após a recarga, uma hitbox de foice que alcançava a argola e uma hitbox de língua fora dela mantiveram o selo fechado. Uma hitbox da língua em contato abriu a passagem e gravou o selo. Depois de recarregar, entrei na Câmara, gravei a escuta e voltei pelas duas saídas. Essa verificação cobre as fronteiras entre mundo e combate. A emissão do evento no encontro e a leitura da argola em movimento precisam de teste de integração.

| Achado | Severidade | Estado |
| --- | --- | --- |
| Um save malformado com `tongueUnlocked: "false"` e `tongueSealOpen: "false"` restaurava a Câmara aberta. | Média | Corrigido e revalidado com ambas as flags permanecendo fechadas. |
| Um save com `cleared` contendo a Fenda e sem a língua afastava o demônio, mantendo a Câmara fechada. | Alta para o ramal | Corrigido e revalidado. Ao entrar, o demônio permanece disponível e a trava continua fechada. |
| Os arquivos anteriores no diretório `lab/assets/originals` são idênticos aos da V5. | Evidência | Comparação por conteúdo concluída após integrar o atlas novo. As adições são a imagem WebP, os metadados e os clipes do demônio. |

## Arte do novo encontro

Inspecionei o atlas de 12 poses, 1262 × 230 em RGBA. As 12 células respeitam os limites da imagem e têm margem transparente nos quatro lados. As referências dos 12 clipes apontam para poses existentes. A prancha diferencia a criatura ereta, a língua horizontal, a varredura baixa, o bote, o dano e a rendição. A silhueta é escura e os clipes dos três ataques usam uma pose ativa cada. O contraste dos chifres e da língua ajuda a identificar os ataques na prancha. A leitura em tela pequena pode depender das pistas de HUD e partículas, especialmente nos ataques de língua com alcance longo. O atlas não permite atestar fluidez por si só.

## Rota em Chromium

Usei cópia estável da V6 e Chromium com viewport emulada de 844 × 390, DPR 2. Injetei apenas o save inicial no formato V5. Realizei deslocamento, combate, trocas e interações via eventos de teclado do navegador. A instrumentação observou a simulação e o armazenamento.

- A V6 restaurou o marco no Cruzeiro em x400, com a Chama e o encaminhamento anteriores. No ramal, o comando de finalização por foice encerrou o encontro, equipou a Língua-chicote e mostrou a fala do espólio. A estratégia de pressionar golpes de perto terminou com 2 HP.
- Na Fenda, em x733, o golpe de foice `f-01` deixou a trava fechada. O ataque `l-01` da língua abriu a mesma trava e apresentou a confirmação na HUD inferior. A captura desse instante mostra o aviso superior de troca ainda visível e o nome do demônio com 0/67. A prioridade de mensagens pode ser refinada para que a abertura seja o foco.
- A Câmara foi acessada, a escuta gravada e a página recarregada aos 22,17 s. O marco, o selo, a arma desbloqueada e a escuta foram restaurados. O equipamento ativo voltou à foice. Nenhuma exceção JavaScript foi registrada nessa passagem.

Captura, arremesso, desempenho no aparelho físico e proteção da implantação ficam fora desta execução. O tempo é de uma rota preparada, a partir de um save intermediário. Ele verifica a cadeia de desbloqueio e recuperação.

No código da V6 após as correções de armazenamento, executei também `node --test --test-isolation=none lab/*.test.mjs` e confirmei 45 aprovações. Para resultados de desempenho e gravações, consulte a bancada separada. [QA V6](V6-QA.md)
