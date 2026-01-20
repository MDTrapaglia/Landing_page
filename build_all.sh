#!/bin/bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

cd "$SCRIPT_DIR"

echo "Cleaning .next build artifacts..."
rm -rf .next

echo "Running production build..."
npm run build

echo "Build complete. Fresh .next folder generated."
