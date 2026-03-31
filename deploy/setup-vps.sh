#!/usr/bin/env bash
set -euo pipefail

# VPS initial setup script
# Run this once on your VPS to prepare it for deployments

DOMAIN="ashughildiyal.cloud"
WEB_ROOT="/var/www/${DOMAIN}"

echo "==> Installing Nginx"
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx

echo "==> Creating web root"
sudo mkdir -p "${WEB_ROOT}"
sudo chown -R "$USER:$USER" "${WEB_ROOT}"

echo "==> Copying Nginx config"
sudo cp "$(dirname "$0")/nginx.conf" "/etc/nginx/sites-available/${DOMAIN}"
sudo ln -sf "/etc/nginx/sites-available/${DOMAIN}" "/etc/nginx/sites-enabled/${DOMAIN}"
sudo rm -f /etc/nginx/sites-enabled/default

echo "==> Testing Nginx config"
sudo nginx -t

echo "==> Restarting Nginx"
sudo systemctl restart nginx

echo "==> Obtaining SSL certificate"
sudo certbot --nginx -d "${DOMAIN}" -d "www.${DOMAIN}" --non-interactive --agree-tos -m "your-email@example.com"

echo "==> Done! Your VPS is ready for deployments."
echo ""
echo "Next steps:"
echo "  1. Add these GitHub repo secrets:"
echo "     - VPS_HOST: your VPS IP address"
echo "     - VPS_USER: your SSH username"
echo "     - VPS_SSH_KEY: your private SSH key"
echo "  2. Push to main branch to trigger deployment"
