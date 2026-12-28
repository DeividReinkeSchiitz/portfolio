#!/bin/sh
set -eu
umask 077

case "${1:-}" in
  check|deploy) ;;
  *) exit 2 ;;
esac

# Receive only the destination and its pinned host keys over stdin.
read -r user host port
read -r identity
printf '%s\n' "$identity" > /run/identity.pub
cat > /run/known_hosts
test -s /run/known_hosts
ssh-add -l >/dev/null || { echo 'SSH agent is unavailable inside Docker.' >&2; exit 1; }

# Ignore server-pushed default routes. Only the SSH endpoint needs the tunnel.
openvpn --log /run/openvpn.log --config /client.ovpn --tmp-dir /run --dev tun0 \
  --script-security 1 --auth-nocache --route-nopull --route "$host" 255.255.255.255 \
  --verb 3 </dev/null &
vpn_pid=$!
stop_vpn() {
  kill -TERM "$vpn_pid" 2>/dev/null || :
  wait "$vpn_pid" 2>/dev/null || :
}
trap stop_vpn EXIT
trap 'exit 130' INT TERM HUP

seconds=0
until grep -q 'Initialization Sequence Completed' /run/openvpn.log 2>/dev/null; do
  if ! kill -0 "$vpn_pid" 2>/dev/null; then
    echo 'OpenVPN exited before SSH. Check the profile and TUN permissions.' >&2
    # Never print the raw log, which includes private connection details.
    grep -Eo 'Options error|Permission denied|Read-only file system|Operation not permitted|AUTH_FAILED|TLS Error|VERIFY ERROR|Cannot open TUN/TAP dev|RTNETLINK answers|Cannot ioctl TUNSETIFF|Network is unreachable' /run/openvpn.log | tail -3 >&2
    exit 1
  fi
  if [ "$seconds" -ge 45 ]; then
    echo 'OpenVPN timed out after 45 seconds. SSH was not started.' >&2
    exit 1
  fi
  seconds=$((seconds + 1))
  sleep 1
done

ip -4 route get "$host" | grep -q ' dev tun0 ' || {
  echo 'SSH destination is outside the VPN. Aborting.' >&2
  exit 1
}
echo 'OpenVPN connected in Docker. SSH route verified on tun0.'
ssh -4 -T -B tun0 -l "$user" -p "$port" -o BatchMode=yes -o ConnectTimeout=12 \
  -o IdentitiesOnly=yes -i /run/identity.pub \
  -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/run/known_hosts \
  -o ForwardAgent=no -o ServerAliveInterval=15 -o ServerAliveCountMax=3 \
  "$host" bash -s -- "$1" <<'REMOTE'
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
