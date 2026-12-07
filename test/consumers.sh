#!/usr/bin/env bash
# Installs the packed package into a throwaway project and loads it the ways consumers do:
# require(), import, and TypeScript with node16 and bundler resolution.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

cd "$root"
pnpm build >/dev/null
pnpm pack --pack-destination "$work" >/dev/null
cp -R test/consumer/. "$work/"

cd "$work"
npm install --no-audit --no-fund --silent ./getmemberkit-fuso-*.tgz typescript@6
node require.cjs
node import.mjs
npx tsc -p tsconfig.node16.json
npx tsc -p tsconfig.bundler.json
echo "The package loads with require, import and TypeScript (node16, bundler)."
