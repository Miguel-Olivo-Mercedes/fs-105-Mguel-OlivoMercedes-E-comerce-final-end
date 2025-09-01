#!/usr/bin/env bash
set -Eeuo pipefail

PORT="${PORT:-5000}"

# 1) Ir al backend
cd "$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
if [ -d ecommerce/backend ]; then
  cd ecommerce/backend
elif [ -d backend ]; then
  cd backend
else
  echo "❌ No encuentro el backend (ecommerce/backend o backend)"; exit 1
fi

# 2) Asegurar venv y deps
if [ ! -d venv ]; then
  echo "⚙️  Creando venv..."
  python3 -m venv venv
fi
source venv/bin/activate

if [ -f requirements.txt ]; then
  pip install -r requirements.txt
else
  pip install flask flask-cors flask-sqlalchemy flask-migrate flask-jwt-extended python-dotenv stripe
fi

# 3) Asegurar wsgi.py y FLASK_APP
export FLASK_APP="wsgi:app"
if [ ! -f wsgi.py ]; then
cat > wsgi.py <<'PY'
from app import create_app
app = create_app()
if __name__ == "__main__":
    app.run()
PY
fi

echo "🧪 Health: (si ya está corriendo puede fallar este ping)"
curl -sS http://127.0.0.1:$PORT/api/auth/health || true
echo

# 4) Correr
if [ "${1:-}" = "--bg" ]; then
  pkill -f "flask" 2>/dev/null || true
  nohup flask run -p "$PORT" > /tmp/flask.log 2>&1 &
  echo "🚀 Backend en http://127.0.0.1:$PORT (log: /tmp/flask.log)  PID=$!"
else
  echo "🚀 Backend en http://127.0.0.1:$PORT"
  flask run -p "$PORT"
fi
