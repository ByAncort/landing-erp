#!/usr/bin/env bash
# Instala o actualiza la landing en el servidor. Se puede repetir sin problema.
# Uso, desde la raíz del repo: bash deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."

DOMINIO=necronet.cl
DISPONIBLE=/etc/nginx/sites-available/$DOMINIO
ACTIVO=/etc/nginx/sites-enabled/$DOMINIO

[ -f .env ] || printf 'NEXT_PUBLIC_SITE_URL=https://%s\nNEXT_PUBLIC_CTA_URL=\nERP_API_URL=\nLANDING_API_KEY=\n' "$DOMINIO" > .env

grep -qE '^LANDING_API_KEY=.+' .env || echo "Aviso: sin LANDING_API_KEY en .env (la misma del ERP), el formulario de demo responde error."

docker compose up -d --build --wait

# La copia de nginx no se pisa si ya existe: Certbot la modifica.
if [ ! -e "$DISPONIBLE" ]; then
  if sudo grep -rlE "server_name[^;]*[[:space:]]$DOMINIO([[:space:];]|$)" /etc/nginx/sites-enabled/ /etc/nginx/conf.d/; then
    echo "Ya hay otra configuración de nginx para $DOMINIO (arriba). Revísala antes de seguir." >&2
    exit 1
  fi
  sudo cp deploy/nginx-necronet.conf "$DISPONIBLE"
fi
[ -e "$ACTIVO" ] || sudo ln -s "$DISPONIBLE" "$ACTIVO"

# Si la configuración no es válida, se retira el enlace para no afectar al ERP en la próxima recarga.
if ! sudo nginx -t; then
  sudo rm "$ACTIVO"
  echo "nginx rechazó la configuración; no se recargó." >&2
  exit 1
fi
sudo systemctl reload nginx

sudo grep -q ssl_certificate "$DISPONIBLE" || sudo certbot --nginx -d "$DOMINIO" --redirect

curl -fsS -o /dev/null -w "https://$DOMINIO responde %{http_code}\n" "https://$DOMINIO/"
