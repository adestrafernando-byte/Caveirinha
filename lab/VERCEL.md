# Preview privado na Vercel

O laboratório é um site estático. A Vercel instala as dependências do lockfile, executa os testes da simulação e publica somente a saída em `dist/`. Use Node.js 22.x. Nenhuma variável de ambiente é exigida pelo jogo.

## Publicar ou atualizar

1. Use um projeto Vercel na conta autorizada para o teste. Para uso pessoal que se enquadre nas condições do plano gratuito, selecione Hobby. Em **Settings → Deployment Protection**, habilite **Vercel Authentication**. Prefira **All Deployments** quando a conta já oferecer essa opção. Com **Standard Protection**, confirme que o arquivo do jogo será publicado apenas em Preview e que não será servido por nenhum domínio de produção.
2. Use a branch `feat/caveirinha-laboratorio-phaser`. Em um projeto conectado ao GitHub, mantenha Caveirinha privado, conceda à integração Vercel acesso somente a esse repositório e defina **Root Directory** como `lab`. O [vercel.json](vercel.json) fixa o preset Vite, a instalação, o comando de testes e build e o diretório de saída.
3. Para implantação manual em um projeto sem integração Git, execute `vercel link` dentro de `lab/` e selecione o projeto protegido. Use `vercel deploy` sem `--prod` e confira o ambiente atribuído no dashboard. A API pode classificar a primeira implantação como produção. Nesse caso, a autenticação precisa cobrir também os domínios padrão.
4. Aguarde **Ready** no dashboard. Abra a URL em aba anônima e confira que a Vercel exige autenticação. Abra a mesma URL em uma sessão com acesso e confira que a arena e o HUD carregam.

## Validar no Chrome do Android

1. Abra a URL específica de preview no Chrome, entre na conta Vercel autorizada e vire o aparelho para paisagem.
2. Segure direção e pressione Salto e Ataque juntos. Solte o Ataque e confirme que a direção continua funcionando até soltar o primeiro dedo.
3. Faça salto duplo, esquiva, troca de arma e defesa perto de um inimigo. Gire a tela ou troque de aba durante a partida e confira que os comandos não ficam presos.
4. Registre o aparelho, a versão do Android/Chrome e o resultado conforme o [roteiro de testes](TESTES.md).

## Implantação de teste

O projeto `caveirinha-laboratorio` foi criado na conta vinculada com Vercel Authentication para **All Deployments**, sem conexão ao Git nem alteração da visibilidade do repositório. O upload incluiu os arquivos do laboratório necessários à compilação. O Chromium emulado verificou três toques simultâneos em paisagem, soltura de comandos, visibilidade em retrato e troca de arma por teclado na build local. A validação de latência e conforto no Android físico continua pendente.
