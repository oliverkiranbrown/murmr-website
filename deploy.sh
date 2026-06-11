#!/bin/bash
set -euo pipefail   # exit on any error, treat unset vars as errors

APP_DIR="/opt/murmr-website"
APP_NAME="murmr-app"

echo "1. Pulling latest code..."
cd "$APP_DIR"
git pull origin main

echo "2. Installing dependencies..."
pnpm install --frozen-lockfile

echo "3. Building..."
pnpm build

echo "4. Reloading PM2..."
pm2 reload "$APP_NAME"
pm2 save

echo "Done! Status:"
pm2 status
echo "Nice. Deploy complete"
