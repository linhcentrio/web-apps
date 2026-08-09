#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
mkdir -p backups
if [ -f /home/ubuntu/.openclaw/workspace/.env.secrets ]; then
  set -a
  . /home/ubuntu/.openclaw/workspace/.env.secrets
  set +a
fi
out="backups/vinh-fruit-commerce-$(date +%Y%m%d-%H%M%S).sql"
npx wrangler d1 export vinh-fruit-commerce-db --remote --output="$out"
echo "$out"
