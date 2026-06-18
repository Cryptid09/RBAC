#!/usr/bin/env bash
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "Starting Workbench RBAC..."
echo "  Backend  -> http://localhost:4000/api/v1"
echo "  Frontend -> http://localhost:5173"
echo ""

cd "$ROOT/backend"
npm run dev &
BACKEND_PID=$!

cd "$ROOT/frontend"
npm run dev &
FRONTEND_PID=$!

cleanup() {
  kill "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

wait
