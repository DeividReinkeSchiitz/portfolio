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

Na primeira configuração, crie `.deploy/` na raiz com permissão `700`. Guarde o destino SSH e, se necessário, o nome do perfil instalado em `.deploy/connection.env`. Use uma linha por valor, sem aspas nem `export`.

```dotenv
SSH_TARGET=usuario@servidor.example
VPN_PROFILE=nome-do-perfil
```

- O destino também pode ser um alias do OpenSSH. O cliente usa as chaves e o arquivo `known_hosts` da máquina. Antes do primeiro acesso, confira a identidade do servidor com o administrador. O script não aceita uma chave de host desconhecida.
- No macOS, instale o perfil no Tunnelblick. Guarde uma cópia para recuperação em `.deploy/<nome-do-perfil>.ovpn`. O script usa o [perfil instalado no Tunnelblick](https://www.tunnelblick.net/cAppleScriptSupport.html) pelo nome. A primeira execução pode solicitar permissão de Automação do macOS. Deixe `VPN_PROFILE=` vazio caso o servidor já seja acessível sem o cliente.
- Mantenha `connection.env` e o perfil com permissão `600`. Um perfil pode incorporar uma chave privada. Não copie seu conteúdo para o terminal, o PR, artefatos de CI ou `public/`. Guarde chaves SSH e senhas no agente ou gerenciador de credenciais da máquina.

Confira a exclusão local. O último comando deve retornar uma lista vazia.

```bash
git check-ignore .deploy/connection.env
git ls-files -- .deploy/
```

## Publicar por SSH

O [script de acesso](../scripts/deploy-ssh.sh) aceita dois comandos. Ambos aguardam a VPN quando configurada e usam SSH sem prompts. Se o script iniciou a conexão, ele pede a desconexão ao sair. Uma sessão já aberta permanece ativa.

Para conferir Node.js, npm, branch e serviço sem publicar, execute

```bash
bash scripts/deploy-ssh.sh check
```

Para publicar, confira o commit da `main`, o estado do servidor e a disponibilidade do `.env` de produção. O usuário remoto precisa poder reiniciar o serviço sem prompt. Em uma sessão SSH não interativa, o script carrega o NVM quando instalado.

```bash
bash scripts/deploy-ssh.sh deploy
```

### Procedimento manual equivalente

Conecte a VPN se necessário e abra `ssh <destino>` com o destino do arquivo local. Na sessão remota, execute o bloco abaixo. O bloco usa um subshell para interromper a publicação no primeiro erro e manter sua sessão aberta.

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
  for page in Home Projects Projects/capela Projects/ielb-plus Projects/int6 Timeline Contact; do
    curl -fsS -o /dev/null -w '%{http_code} %{url_effective}\n' "https://schiitz.com/$locale/$page"
  done
done
```

Espere HTTP 200 nas 14 páginas. Para distinguir uma versão antiga em cache, compare o valor de `build/BUILD_ID` no servidor com o identificador presente no HTML publicado.

Se a branch divergir ou houver mudanças locais no servidor, confira `git status` e preserve essas alterações. Se a instalação ou o build falhar, o procedimento interrompe o deploy antes do reinício. Como o build ocorre na pasta ativa, um erro pode deixar arquivos incompletos em disco. Corrija a causa e gere novamente o build antes de reiniciar.

Se o serviço falhar após o reinício, consulte `systemctl status portfolio.service` e `journalctl -u portfolio.service -n 50 --no-pager` no host. Para recuperar uma versão anterior, reverta os commits problemáticos em um PR, integre a correção à `main` e publique novamente.
