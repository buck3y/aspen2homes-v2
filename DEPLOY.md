# Deploying to a Vultr VPS (or any bare Node box)

The app builds to a **standalone** server bundle: one `server.js` plus a trimmed
`node_modules`. No PM2-required framework runtime, no Docker needed.

## Requirements

- Node.js **20.9+** on the VPS (`node -v`). Next 16 needs it.
- A reverse proxy in front (Caddy or nginx) for TLS and port 80/443.
- A Postgres database for leads (self-hosted on the same box, or anywhere
  reachable). See "Postgres" below. No third-party lead services.

## Build & run (on the VPS)

```bash
git clone https://github.com/buck3y/aspen2homes-v2.git
cd aspen2homes-v2
npm ci
npm run build

# standalone bundle + static assets the server needs at runtime
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/static

# env (put these in /etc/aspen2homes.env, chmod 600 — never in the repo)
export NEXT_PUBLIC_SITE_URL="https://your-domain.example"   # baked at BUILD time
export DATABASE_URL="postgres://aspen2:CHANGE_ME@127.0.0.1:5432/aspen2_leads"
# optional email notification:
# export RESEND_API_KEY="re_..."
# export LEAD_NOTIFY_EMAIL="you@example.com"

HOSTNAME=127.0.0.1 PORT=3111 node .next/standalone/server.js
```

`NEXT_PUBLIC_SITE_URL` is a **build-time** variable (canonical tags, sitemap, OG).
Rebuild after changing it. `DATABASE_URL` (and the optional Resend vars) are
read at request time.

## Postgres

On the VPS (Debian/Ubuntu):

```bash
sudo apt-get install -y postgresql
sudo -u postgres createuser aspen2          # then set a password:
sudo -u postgres psql -c "ALTER USER aspen2 WITH PASSWORD 'CHANGE_ME';"
sudo -u postgres createdb -O aspen2 aspen2_leads

# apply the schema once:
psql "postgres://aspen2:CHANGE_ME@127.0.0.1:5432/aspen2_leads" -f sql/schema.sql
```

Keep Postgres on localhost or a private network only; the app connects over
`DATABASE_URL` and nothing else needs to reach it.

## systemd unit

`/etc/systemd/system/aspen2homes.service`:

```ini
[Unit]
Description=Aspen II Homes website
After=network-online.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/aspen2homes
EnvironmentFile=/etc/aspen2homes.env
Environment=HOSTNAME=127.0.0.1
Environment=PORT=3111
ExecStart=/usr/bin/node /opt/aspen2homes/.next/standalone/server.js
Restart=on-success
RestartSec=3

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now aspen2homes
```

## Reverse proxy

**Caddy** (`/etc/caddy/Caddyfile`):

```
your-domain.example {
    reverse_proxy 127.0.0.1:3111
}
```

**nginx** (`/etc/nginx/sites-available/aspen2homes`):

```
server {
    listen 80;
    server_name your-domain.example;

    location / {
        proxy_pass http://127.0.0.1:3111;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Then TLS with your usual tool (certbot / Caddy automatic).

## Updating

```bash
cd /opt/aspen2homes
git pull
npm ci && npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/static
sudo systemctl restart aspen2homes
```

## Leads

`POST /api/lead` inserts into the `leads` table in your own Postgres
(schema: `sql/schema.sql` in this repo). The optional Resend email is a
notification on top, never the store. If Postgres is unreachable and no email
went out, the endpoint returns 502 and the form shows a "call us" error — a
lead is never dropped silently.

Read the leads:

```bash
psql "$DATABASE_URL" -c "SELECT created_at, name, phone, interest FROM leads ORDER BY created_at DESC LIMIT 20;"
```
