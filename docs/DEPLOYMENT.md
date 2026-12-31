# Build e publicação do portfólio

O site usa Node.js 22, npm e Next.js. O serviço `portfolio.service` executa a aplicação na pasta indicada por `WorkingDirectory`. Há dois caminhos para publicar a `main`. Escolha SSH ou GitHub Actions e evite executá-los ao mesmo tempo.

## Verificar a versão local

Na raiz do repositório, confira o commit e valide a versão que será publicada.

```bash
git fetch origin main
git log -1 --oneline origin/main
npm ci --include=dev
npm run typecheck
npm test
npm run build
npm run test:routing
```

O `prebuild` gera as variáveis de CSS. O Next.js grava os arquivos em `build/`. Os testes de rotas iniciam e encerram um servidor local temporário. O deploy por SSH usa a `main` do GitHub, portanto alterações locais ainda não enviadas ficam de fora.

## Acesso local

Use um Docker local com containers Linux, acesso a `/dev/net/tun` e um agente OpenSSH ativo. Na primeira configuração, crie `.deploy/` na raiz com permissão `700`. Preencha `.deploy/connection.env` com uma linha por valor, sem aspas nem `export`. Substitua os exemplos pelos valores da sua máquina.

```dotenv
SSH_TARGET=usuario@192.0.2.10
VPN_PROFILE=nome-do-perfil
SSH_IDENTITY=~/.ssh/id_ed25519
```

- `SSH_TARGET` aceita um destino IPv4 ou um alias cujo `HostName` seja IPv4. `ssh -G` lê o usuário, o endereço e a porta locais sem abrir conexão. Confira a chave do servidor com o administrador e registre-a em `~/.ssh/known_hosts` antes do primeiro uso. O cliente só recebe as entradas correspondentes ao destino.
- Salve um perfil OpenVPN confiável e autossuficiente em `.deploy/<nome-do-perfil>.ovpn`, com certificados e chaves incorporados. `VPN_PROFILE` recebe o nome sem a extensão. O cliente espera um túnel TUN com autenticação sem prompts.
- `SSH_IDENTITY` é opcional. Por padrão, o script procura a primeira identidade da configuração SSH que tenha arquivo `.pub`. Para uma chave com senha, carregue-a no agente antes da execução. Se o script carregar uma identidade, define validade de 120 segundos e a remove ao sair. Identidades preexistentes permanecem no agente.
- Mantenha `connection.env` e o perfil com permissão `600`. Um perfil pode incorporar uma chave privada. Não copie seu conteúdo para o terminal, o PR, artefatos de CI ou `public/`. Guarde chaves SSH e senhas no agente ou gerenciador de credenciais da máquina.

Confira a exclusão local. O último comando deve retornar uma lista vazia.

```bash
git check-ignore .deploy/connection.env
git ls-files -- .deploy/
```

## Publicar por SSH

O [script de acesso](../scripts/deploy-ssh.sh) constrói uma [imagem Alpine](../scripts/deploy/Dockerfile) a partir de `scripts/deploy/`. O cache da imagem pode permanecer no Docker. A cada execução, OpenVPN e SSH rodam juntos em um container temporário com rede própria. O script não abre o Tunnelblick nem altera as rotas do Mac.

O container recebe o perfil somente para leitura, o dispositivo TUN e a capacidade `NET_ADMIN` na própria rede. O cliente ignora rotas enviadas pelo servidor VPN, cria uma rota para o IP do SSH e verifica se ela passa por `tun0`. O SSH fica vinculado a essa interface. Se o túnel falhar, o script aborta sem tentar uma conexão direta.

A chave privada SSH fica na máquina. O container recebe o socket do agente, a identidade pública selecionada e as chaves públicas conhecidas do destino. No macOS, o [encaminhamento do agente pelo OrbStack](https://docs.orbstack.dev/docker/) usa `/run/host-services/ssh-auth.sock`. Use somente imagens e perfis confiáveis, pois o socket permite solicitar assinaturas ao agente. O diretório `/run` do container fica em memória e o Docker remove o container ao sair.

Para conferir Node.js, npm, branch e serviço sem publicar, execute

```bash
bash scripts/deploy-ssh.sh check
```

Para publicar, confira o commit da `main`, o estado do servidor e a disponibilidade do `.env` de produção. O usuário remoto precisa poder reiniciar o serviço sem prompt. Em uma sessão SSH não interativa, o script carrega o NVM quando instalado.

```bash
bash scripts/deploy-ssh.sh deploy
```

### Comandos executados no servidor

O bloco abaixo resume o caminho de publicação dentro da sessão SSH. O modo `check` encerra a sessão após consultar o estado do serviço, antes do `git pull`.

```bash
(
  set -e
  site=$(systemctl show portfolio.service --property=WorkingDirectory --value)
  test -n "$site"
  cd "$site"
  test "$(git rev-parse --show-toplevel)" -ef .
  test "$(git branch --show-current)" = main
  test -z "$(git status --porcelain)"
  git pull --ff-only origin main
  test "$(git rev-parse HEAD)" = "$(git rev-parse FETCH_HEAD)"
  npm ci --include=dev
  npm run build
  test -s build/BUILD_ID
  test -s build/server/app/pt/Home.html
  test -s build/server/app/en/Home.html
  sudo -n systemctl restart portfolio.service
  systemctl is-active portfolio.service
  git log -1 --oneline
)
```

## Publicar pelo GitHub Actions

Em **Actions → Deploy to Self-Hosted Runner → Run workflow**, selecione `main`. O [workflow](../.github/workflows/deploy.yml) é manual. O runner Linux ARM64 deve estar no host do serviço, com acesso à pasta do site e permissão para reiniciar a unidade.

Configure o segredo `APP_ENV` do ambiente `production` com o conteúdo do `.env` codificado em Base64. O workflow prepara um arquivo temporário e só substitui o `.env` após decodificar um valor não vazio. O deploy por SSH preserva o arquivo existente.

O runner usa o cache do npm com `package-lock.json`. Se o serviço usa outro checkout, o workflow exige uma `main` limpa nesse diretório, busca a revisão no GitHub e só avança se o commit corresponder ao selecionado. Instala as dependências, compila e verifica os arquivos de produção na pasta do serviço antes do reinício.

## Verificar e recuperar

Confira se o processo está ativo e se o commit registrado no servidor corresponde à versão esperada. Teste os dois idiomas pelo domínio público.

```bash
for locale in pt en; do
  for page in Home Projects Timeline Contact Projects/{capela,ielb-plus,int6} \
    Projects/capela/{performance,arquitetura,plano,paginas} \
    Projects/ielb-plus/{documentos,arquitetura,paginacao,lotes,planos} \
    Projects/int6/{idioma,concorrencia}; do
    curl -fsS -o /dev/null -w '%{http_code} %{url_effective}\n' "https://schiitz.com/$locale/$page"
  done
done
```

Espere HTTP 200 nas 36 páginas. Para distinguir uma versão antiga em cache, compare o valor de `build/BUILD_ID` no servidor com o identificador presente no HTML publicado.

Se a branch divergir ou houver mudanças locais no servidor, confira `git status` e preserve essas alterações. Se a instalação ou o build falhar, o procedimento interrompe o deploy antes do reinício. Como o build ocorre na pasta ativa, um erro pode deixar arquivos incompletos em disco. Corrija a causa e gere novamente o build antes de reiniciar.

Se o serviço falhar após o reinício, consulte `systemctl status portfolio.service` e `journalctl -u portfolio.service -n 50 --no-pager` no host. Para recuperar uma versão anterior, reverta os commits problemáticos em um PR, integre a correção à `main` e publique novamente.
