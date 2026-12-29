#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."

if [ "${AIR_STARTUP_MODE:-}" = warmup ]; then WARMUP=1; else WARMUP=; fi

healthcheck() {
  until curl -fs http://127.0.0.1:5173/ | grep -Fq '<title>DevEvents | Developer events</title>'; do
    kill -0 "$server" || { cat /tmp/devevents-web.log; return 1; }
    sleep 1
  done
  npm run build
  npm test
}

stamp=node_modules/.air-dependencies
key=$(sha256sum package.json package-lock.json)
if [[ ! -x node_modules/.bin/vite || ! -f $stamp || $(cat "$stamp") != "$key" ]]; then
  npm ci --prefer-offline --no-audit --no-fund
  echo "$key" > "$stamp"
fi

nohup node --input-type=module -e '
  import { createServer } from "vite"
  const server = await createServer({server: {host: "0.0.0.0", allowedHosts: true}})
  await server.listen()
  server.printUrls()
' >/tmp/devevents-web.log 2>&1 </dev/null &
server=$!

if [ -n "$WARMUP" ]; then healthcheck; fi
