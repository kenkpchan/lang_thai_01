#!/usr/bin/env bash
# Start the Thai workshop on THIS computer at http://localhost:3000/integrated-tone-vocab
set -euo pipefail

ROOT="${THAI_LANG_ROOT:-/Users/apple123/_home/_thai_lang_01}"
BRANCH="${THAI_LANG_BRANCH:-cursor/google-translate-thai-font-7226}"
PORT="${THAI_LANG_PORT:-3000}"
URL="http://127.0.0.1:${PORT}/integrated-tone-vocab"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required. Install from https://nodejs.org/ then run this script again."
  exit 1
fi

if [[ ! -d "${ROOT}/.git" ]]; then
  echo "Cloning into ${ROOT} ..."
  mkdir -p "$(dirname "${ROOT}")"
  git clone https://github.com/ckpopak/lang-thai-01.git "${ROOT}"
fi

cd "${ROOT}"
echo "Updating branch ${BRANCH} ..."
git fetch origin "${BRANCH}"
git checkout "${BRANCH}"
git pull --ff-only origin "${BRANCH}" 2>/dev/null || true

echo "Running checks ..."
npm run check

if command -v lsof >/dev/null 2>&1 && lsof -ti ":${PORT}" >/dev/null 2>&1; then
  echo "Port ${PORT} is in use; stopping the old process ..."
  lsof -ti ":${PORT}" | xargs kill 2>/dev/null || true
  sleep 1
fi

echo ""
echo "Starting preview on this Mac only (not the cloud agent):"
echo "  ${URL}"
echo "Press Ctrl+C to stop."
echo ""

npx --yes serve -l "${PORT}" .
