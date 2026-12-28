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
identity=
while IFS='=' read -r key value || [[ -n "$key" ]]; do
  case "$key" in
    SSH_TARGET) target=$value ;;
    VPN_PROFILE) profile=$value ;;
    SSH_IDENTITY) identity=$value ;;
  esac
done < "$config"
[[ -n "$target" && "$target" != -* ]] || { echo 'Invalid SSH_TARGET' >&2; exit 1; }

# No host VPN or direct SSH fallback. Resolve local aliases without connecting.
[[ -n "$profile" && "$profile" != */* ]] || { echo 'Invalid VPN_PROFILE' >&2; exit 1; }
vpn="$root/.deploy/$profile.ovpn"
[[ -r "$vpn" && ! -L "$vpn" ]] || { echo 'Missing local .ovpn profile' >&2; exit 1; }
options=$(ssh -G "$target" 2>/dev/null)
user=$(awk '$1=="user" {print $2; exit}' <<< "$options")
host=$(awk '$1=="hostname" {print $2; exit}' <<< "$options")
port=$(awk '$1=="port" {print $2; exit}' <<< "$options")
[[ -n "$user" && "$host" =~ ^[0-9]+(\.[0-9]+){3}$ && "$port" =~ ^[0-9]+$ ]] || {
  echo 'SSH_TARGET must resolve to a user and an IPv4 address in the local SSH config.' >&2
  exit 1
}
lookup=$host
if [[ "$port" != 22 ]]; then lookup="[$host]:$port"; fi
known=$(ssh-keygen -F "$lookup" -f "$HOME/.ssh/known_hosts") || {
  echo 'Verify the SSH host key and add it to known_hosts first.' >&2
  exit 1
}

# Only the selected public identity is sent to the client. The private key stays on the host.
if [[ -z "$identity" ]]; then
  while IFS= read -r file; do
    file=${file/#\~/$HOME}
    if [[ -f "$file.pub" ]]; then identity=$file; break; fi
  done < <(sed -n 's/^identityfile //p' <<< "$options")
fi
identity=${identity/#\~/$HOME}
[[ -n "$identity" && -f "$identity.pub" ]] || { echo 'Set SSH_IDENTITY to a key with a .pub file.' >&2; exit 1; }
public_key=$(awk 'NR==1 {print $1, $2}' "$identity.pub")
fingerprint=$(ssh-keygen -lf "$identity.pub" | awk 'NR==1 {print $2}')

endpoint=${DOCKER_HOST:-$(docker context inspect --format '{{.Endpoints.docker.Host}}')}
if [[ -n "${DOCKER_CONTEXT:-}" ]]; then
  endpoint=$(docker context inspect "$DOCKER_CONTEXT" --format '{{.Endpoints.docker.Host}}')
fi
[[ "$endpoint" == unix://* ]] || { echo 'Use a local Docker engine.' >&2; exit 1; }
agent_socket=${SSH_AUTH_SOCK:?Start the local SSH agent first.}
if [[ "$(uname -s)" == Darwin ]]; then
  agent_socket=/run/host-services/ssh-auth.sock
fi
image=$(docker build --quiet "$root/scripts/deploy")
runtime=$(mktemp -d /tmp/portfolio-ssh.XXXXXXXX)
added=false
cleanup() {
  if [[ "$added" == true ]]; then
    ssh-add -qd "$identity.pub" 2>/dev/null || echo 'Temporary identity expires after 120s.' >&2
  fi
  if [[ -s "$runtime/cid" ]]; then
    docker rm -f "$(cat "$runtime/cid")" >/dev/null 2>&1 || true
  fi
  rm -f "$runtime/cid"
  rmdir "$runtime"
}
trap cleanup EXIT
trap 'exit 130' INT TERM HUP

# Preserve identities already loaded by the user, even on connection failure.
identities=$(ssh-add -l) || [[ $? == 1 ]]
if ! awk -v fp="$fingerprint" '$2 == fp {found=1} END {exit !found}' <<< "$identities"; then
  SSH_ASKPASS_REQUIRE=never ssh-add -qt 120 "$identity" </dev/null
  added=true
fi

printf '%s %s %s\n%s\n%s\n' "$user" "$host" "$port" "$public_key" "$known" |
  docker run --rm --init -i --cidfile "$runtime/cid" --network bridge \
    --label portfolio.ssh=temporary --log-driver none \
    --read-only --tmpfs /run:rw,noexec,nosuid,nodev,size=4m \
    --cap-drop ALL --cap-add NET_ADMIN --device /dev/net/tun \
    --security-opt no-new-privileges \
    --mount "type=bind,src=$vpn,dst=/client.ovpn,readonly" \
    --mount "type=bind,src=$agent_socket,dst=/agent.sock,readonly" \
    -e SSH_AUTH_SOCK=/agent.sock "$image" "$1"
