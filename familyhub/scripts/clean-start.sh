#!/bin/bash

echo "🧹 Cleaning Next.js cache and dependencies..."

# Kill any running dev servers
pkill -f "npm run dev" 2>/dev/null || true

# Remove cache and build files
rm -rf .next
rm -rf node_modules
rm -f package-lock.json

# Clean npm cache
npm cache clean --force

echo "📦 Reinstalling dependencies..."
npm install

echo "🚀 Starting development server..."
npm run dev
