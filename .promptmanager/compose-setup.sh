#!/bin/sh
# Compose setup of a PromptManager worktree (stack compose). PromptManager runs
# `sh .promptmanager/compose-setup.sh <name>` in the worktree root, then checks that
# `docker compose config` resolves to <name> and that no container of the project runs.
#
# Writes .env with COMPOSE_PROJECT_NAME=<name> and a free web port for the acceptance
# environment. The key is AIMM_WEB_PORT because PromptManager reads that key
# (LoopAcceptanceEnvironment::WEB_PORT_KEY). Starts nothing and writes no secrets.
# Running it again keeps the port of an .env with the same name.
#
# Exit: 0 done, 1 failed, 2 invalid call.
set -eu

[ $# -eq 1 ] || { echo "Usage: sh .promptmanager/compose-setup.sh <name>" >&2; exit 2; }
name=$1
case $name in
    '' | *[!a-z0-9_-]* | [_-]*) echo "Invalid Compose project name: $name" >&2; exit 2 ;;
esac

root=$(git rev-parse --show-toplevel)
cd "$root"

value() { sed -n "s/^$1=//p" "$2" 2>/dev/null | tail -n 1; }

if [ -f .env ] && [ "$(value COMPOSE_PROJECT_NAME .env)" = "$name" ] && [ -n "$(value AIMM_WEB_PORT .env)" ]; then
    echo "Compose setup done: project $name, port $(value AIMM_WEB_PORT .env) (kept)."
    exit 0
fi

# Ports in the .env of the other worktrees are reserved, even while their stack is down.
taken=$(git worktree list --porcelain | sed -n 's/^worktree //p' | while IFS= read -r tree; do
    [ "$tree" = "$root" ] || value AIMM_WEB_PORT "$tree/.env"
done)

docker info >/dev/null 2>&1 || { echo "Docker Engine unreachable; cannot check ports." >&2; exit 1; }

# 0 when the Engine can publish the port on 127.0.0.1, 1 when it is in use.
port_free() {
    if probe=$(docker run --rm --pull missing --cap-drop ALL -p "127.0.0.1:$1:8765" busybox true 2>&1); then
        return 0
    fi
    case $probe in
        *"address already in use"* | *"port is already allocated"*) return 1 ;;
    esac
    echo "Cannot check port $1 through Docker: $probe" >&2
    exit 1
}

port=8780
while printf '%s\n' "$taken" | grep -qx "$port" || ! port_free "$port"; do
    port=$((port + 1))
    [ "$port" -le 8879 ] || { echo "No free port in 8780-8879." >&2; exit 1; }
done

printf 'COMPOSE_PROJECT_NAME=%s\nAIMM_WEB_PORT=%s\n' "$name" "$port" >.env
echo "Compose setup done: project $name, port $port."
