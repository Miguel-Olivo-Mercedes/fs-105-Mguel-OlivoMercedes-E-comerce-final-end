#!/usr/bin/env bash
set -Eeuo pipefail

PORT="${PORT:-5173}"

# 1) Ir al frontend
cd "$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
if [ -d ecommerce/frontend ]; then
  cd ecommerce/frontend
elif [ -d frontend ]; then
  cd frontend
else
  echo "❌ No encuentro el frontend (ecommerce/frontend o frontend)"; exit 1
fi

# 2) Instalar deps si faltan
if [ ! -d node_modules ]; then
  if [ -f package-lock.json ]; then
    npm ci
  else
    npm install
  fi
fi

# 3) Correr Vite
if [ "${1:-}" = "--bg" ]; then
  pkill -f "vite" 2>/dev/null || true
  nohup npm run dev -- --port "$PORT" > /tmp/vite.log 2>&1 &
  echo "⚡ Frontend en http://localhost:$PORT (log: /tmp/vite.log)  PID=$!"
else
  echo "⚡ Frontend en http://localhost:$PORT"
  npm run dev -- --port "$PORT"
fi
