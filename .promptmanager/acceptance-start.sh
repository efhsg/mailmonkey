#!/bin/sh
# Acceptance environment of a PromptManager Loop (stack compose). PromptManager runs
# `sh .promptmanager/acceptance-start.sh <name>` in the worktree root with only PATH, HOME
# and DOCKER_HOST, after compose-setup.sh wrote .env.
#
# Starts the mocked app with invented mail (compose service `acceptance`); no key, no real
# mail. The last output line is ACCEPTANCE_URL=http://<name>.localhost:<AIMM_WEB_PORT>.
#
# Exit: 0 running, 1 failed, 2 invalid call.
set -eu

[ $# -eq 1 ] || { echo "Usage: sh .promptmanager/acceptance-start.sh <name>" >&2; exit 2; }
name=$1
case $name in
    '' | *[!a-z0-9_-]* | [_-]*) echo "Invalid Compose project name: $name" >&2; exit 2 ;;
esac

root=$(git rev-parse --show-toplevel)
cd "$root"

value() { sed -n "s/^$1=//p" .env 2>/dev/null | tail -n 1; }
[ "$(value COMPOSE_PROJECT_NAME)" = "$name" ] ||
    { echo ".env does not belong to project $name; run .promptmanager/compose-setup.sh $name first." >&2; exit 1; }
port=$(value AIMM_WEB_PORT)
[ -n "$port" ] || { echo ".env has no AIMM_WEB_PORT." >&2; exit 1; }

docker compose up -d --build --wait acceptance

echo "Open the link in your browser: the app with invented mail; the real model is not used."
echo "ACCEPTANCE_URL=http://$name.localhost:$port"
