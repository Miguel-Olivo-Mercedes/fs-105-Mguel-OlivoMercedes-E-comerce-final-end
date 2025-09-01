#!/usr/bin/env bash
set -Eeuo pipefail
PORT="${PORT:-5173}"

# Ir al frontend
ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
cd "$ROOT"
if [ -d ecommerce/frontend ]; then cd ecommerce/frontend; elif [ -d frontend ]; then cd frontend; else echo "❌ No encuentro frontend"; exit 1; fi

# deps
if [ ! -d node_modules ]; then
  if [ -f package-lock.json ]; then npm ci; else npm install; fi
fi

# Ejecutar
if [ "${1:-}" = "--bg" ]; then
  pkill -f "vite" 2>/dev/null || true
  nohup npm run dev -- --port "$PORT" > /tmp/vite.log 2>&1 &
  echo "⚡ Frontend: http://localhost:$PORT  (log: /tmp/vite.log)  PID=$!"
else
  echo "⚡ Frontend: http://localhost:$PORT"
  npm run dev -- --port "$PORT"
fi
