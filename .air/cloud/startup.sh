#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."

healthcheck() {
  until curl -fsS http://127.0.0.1:5173/ | grep -q '/src/main.tsx'; do
    kill -0 "$vite_pid" || { cat /tmp/devevents-vite.log; return 1; }
    sleep 1
  done
  curl -fsS http://127.0.0.1:5173/src/main.tsx >/dev/null
  npm run build
  npm test
}

stamp=node_modules/.air-dependencies
key=$(sha256sum package.json package-lock.json; node --version)
if [[ ! -x node_modules/.bin/vite || $(cat "$stamp" 2>/dev/null) != "$key" ]]; then
  npm ci --prefer-offline --no-audit --no-fund
  echo "$key" > "$stamp"
fi

nohup node_modules/.bin/vite --host 0.0.0.0 >/tmp/devevents-vite.log 2>&1 </dev/null &
vite_pid=$!
if [[ ${AIR_STARTUP_MODE:-} == warmup ]]; then
  healthcheck
fi
