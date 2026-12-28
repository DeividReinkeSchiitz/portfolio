#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 1 || ( $1 != check && $1 != deploy ) ]]; then
  echo 'Usage: bash scripts/deploy-ssh.sh {check|deploy}' >&2
  exit 2
fi

root=$(cd "$(dirname "$0")/.." && pwd)
config="$root/.deploy/connection.env"
[[ -r "$config" ]] || { echo 'Missing .deploy/connection.env. See docs/DEPLOYMENT.md.' >&2; exit 1; }

# Read data only. Never evaluate shell commands from the local file.
target=
profile=
while IFS='=' read -r key value || [[ -n "$key" ]]; do
  case "$key" in
    SSH_TARGET) target=$value ;;
    VPN_PROFILE) profile=$value ;;
  esac
done < "$config"
[[ -n "$target" && "$target" != -* ]] || { echo 'Invalid SSH_TARGET' >&2; exit 1; }

# Pass only the name of an installed configuration to Tunnelblick.
tunnelblick() {
  osascript - "$1" "$profile" <<'APPLESCRIPT'
on run argv
  set taskName to item 1 of argv
  set profileName to item 2 of argv
  tell application "Tunnelblick"
    if taskName is "connect" then
      if (get state of first configuration whose name is profileName) is "EXITING" then
        return (connect profileName)
      end if
      return false
    else if taskName is "disconnect" then
      return (disconnect profileName)
    end if
    repeat 45 times
      if (get state of first configuration whose name is profileName) is "CONNECTED" then return
      delay 1
    end repeat
    error "VPN connection timed out"
  end tell
end run
APPLESCRIPT
}

if [[ -n "$profile" ]]; then
  started=$(tunnelblick connect)
  if [[ "$started" == true ]]; then
    trap 'tunnelblick disconnect >/dev/null' EXIT
  fi
  tunnelblick wait
fi

ssh -T -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=12 \
  "$target" bash -s -- "$1" <<'REMOTE'
set -eo pipefail
operation=${1:-}
site=$(systemctl show portfolio.service --property=WorkingDirectory --value)
test -n "$site"
cd "$site"
test "$(git rev-parse --show-toplevel)" -ef .
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [[ -s "$NVM_DIR/nvm.sh" ]]; then
  . "$NVM_DIR/nvm.sh"
fi
node --version
npm --version
git status --short --branch
if [[ "$operation" == check ]]; then
  systemctl is-active portfolio.service
  exit
fi

test "$operation" = deploy
test "$(git branch --show-current)" = main
test -z "$(git status --porcelain)" || { echo 'Uncommitted changes on server' >&2; exit 1; }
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
REMOTE
