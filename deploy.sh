#!/usr/bin/env bash
# deploy.sh — stage, commit, and push to main (triggers GitHub Actions).
# Usage: ./deploy.sh [commit message]
set -euo pipefail

COMMIT_MSG="${1:-chore: update site}"

cd "$(git rev-parse --show-toplevel)"

echo "=== sulaksono-page deploy ==="

git add -A

if git diff --cached --quiet; then
  echo "   nothing to commit"
  exit 0
fi

git status --short
git commit -m "$COMMIT_MSG"
git push origin main

echo ""
echo "   pushed: $COMMIT_MSG"
echo "   CI/CD deploying: https://github.com/ilham9649/sulaksono-page/actions"
echo "   live: https://ilham.sulaksono.id"
