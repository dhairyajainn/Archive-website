#!/bin/bash
# ============================================
# Frontend Deployment Script - Local to VPS
# ============================================
# Instructions:
# 1. Upload frontend_build.tar.gz to /tmp/ on VPS via aaPanel File Manager
# 2. Upload this script to /tmp/ on VPS
# 3. SSH into VPS and run: bash /tmp/deploy-frontend.sh
# ============================================

echo "🚀 Starting Frontend Deployment..."
echo ""

cd /tmp

if [ ! -f "/tmp/frontend_build.tar.gz" ]; then
    echo "❌ Error: frontend_build.tar.gz not found in /tmp"
    echo "Please upload the file first via aaPanel File Manager"
    exit 1
fi

echo "📦 Extracting frontend build..."
rm -rf /tmp/frontend_temp
mkdir -p /tmp/frontend_temp
tar -xzf frontend_build.tar.gz -C /tmp/frontend_temp/

echo "🧹 Cleaning old frontend files..."
rm -rf /www/wwwroot/reddyannavip.live/public/*

echo "📋 Copying new files..."
cp -r /tmp/frontend_temp/* /www/wwwroot/reddyannavip.live/public/

echo "🔐 Setting permissions..."
chown -R www:www /www/wwwroot/reddyannavip.live/public/

echo "🔄 Reloading Nginx..."
/www/server/nginx/sbin/nginx -s reload

echo "🧹 Cleaning up temporary files..."
rm -rf /tmp/frontend_build.tar.gz /tmp/frontend_temp

echo ""
echo "✅ Deployment completed successfully!"
echo "🌐 Your site is now live at: https://reddyannavip.live"
echo ""
