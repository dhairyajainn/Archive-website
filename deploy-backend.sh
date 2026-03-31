#!/bin/bash

# Deployment Script for Reddy Anna VIP Backend
# This script will:
# 1. Build the backend
# 2. Upload to server via SCP
# 3. Restart PM2 process

# Configuration - Update these with your server details
SERVER_USER="root"
SERVER_HOST="your-server-ip"
SERVER_PATH="/www/wwwroot/reddyannavip.live/backend"
LOCAL_PATH="/Users/apple/Downloads/reddy888 2/backend"

echo "🚀 Starting Backend Deployment..."

# Step 1: Build the backend
echo "📦 Building backend..."
cd "$LOCAL_PATH"
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "✅ Build successful!"

# Step 2: Upload to server
echo "📤 Uploading to server..."

# Upload dist folder
scp -r dist/ $SERVER_USER@$SERVER_HOST:$SERVER_PATH/dist/

# Upload package.json and ecosystem.config.js
scp package.json ecosystem.config.js $SERVER_USER@$SERVER_HOST:$SERVER_PATH/

# Upload .env.production if exists
if [ -f ".env.production" ]; then
    scp .env.production $SERVER_USER@$SERVER_HOST:$SERVER_PATH/.env
    echo "✅ Environment file uploaded"
fi

echo "✅ Upload complete!"

# Step 3: SSH and restart PM2
echo "🔄 Restarting PM2 process..."
ssh $SERVER_USER@$SERVER_HOST << 'ENDSSH'
cd /www/wwwroot/reddyannavip.live/backend

# Install dependencies if needed
npm install --production

# Restart PM2
pm2 restart ecosystem.config.js

# Check status
pm2 list

# Show logs (last 20 lines)
pm2 logs reddyannavip-backend --lines 20
ENDSSH

echo "✅ Deployment complete!"
echo "🌐 Your site should be live at: https://reddyannavip.live"
