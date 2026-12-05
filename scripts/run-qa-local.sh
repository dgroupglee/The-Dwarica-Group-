#!/usr/bin/env bash
set -euo pipefail
npm run build
npm run guards
npm run qa:ci
