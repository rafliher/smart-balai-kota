# Deployment Guide — Smart Balai Kota

## Prasyarat Server

- Docker Engine ≥ 24.0
- Docker Compose plugin v2
- Reverse proxy (Nginx / Traefik) untuk TLS termination
- Domain & sertifikat (Let's Encrypt direkomendasikan)
- Resource minimum: 4 vCPU, 8 GB RAM, 100 GB SSD

## 1. Clone Repo

```bash
git clone <repo-url> /opt/smart-balai-kota
cd /opt/smart-balai-kota
```

## 2. Konfigurasi `.env`

```bash
cp .env.example .env
nano .env
```

**Wajib ganti** sebelum production:

- `POSTGRES_PASSWORD` — minimal 24 karakter random.
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` — pakai `openssl rand -hex 32`.
- `MINIO_ACCESS_KEY`, `MINIO_SECRET_KEY`.
- `SMTP_*` — kredensial SMTP internal Pemprov.
- `WA_GATEWAY_URL`, `WA_GATEWAY_TOKEN` — gateway WhatsApp.
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI` — production OAuth.
- `OUTLOOK_CLIENT_ID`, `OUTLOOK_CLIENT_SECRET`.
- `CORS_ORIGINS` — domain frontend produksi.
- `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SOCKET_URL` — URL publik API.

## 3. Build & Run

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

Tunggu hingga `postgres` dan `minio` healthy:

```bash
docker compose ps
```

## 4. Migrate Database & Constraints

Migrasi Prisma di-deploy otomatis saat container `api` start (`prisma migrate deploy`). Setelah itu, jalankan constraint tambahan (GIST exclusion + trigram index) sekali:

```bash
docker compose exec api sh -c "psql $DATABASE_URL -f prisma/post-migrate.sql"
```

## 5. Seeder (Opsional, sekali saja)

```bash
docker compose exec api npx ts-node prisma/seed.ts
```

Pastikan **ganti semua password default** setelah login pertama.

## 6. Reverse Proxy

Contoh blok Nginx untuk web + API + socket.io:

```nginx
server {
  listen 443 ssl http2;
  server_name balaikota.example.id;
  ssl_certificate     /etc/letsencrypt/live/.../fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/.../privkey.pem;

  location /api/ {
    proxy_pass http://127.0.0.1:3001;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }
  location /socket.io/ {
    proxy_pass http://127.0.0.1:3001;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }
}
```

## 7. Backup

- **Postgres**: cron harian `pg_dump $DATABASE_URL > /backup/sbk-$(date +%F).sql`.
- **MinIO**: cron mingguan `mc mirror minio/smart-balai-kota /backup/minio/`.
- **.env**: simpan di vault organisasi (jangan commit).

## 8. Monitoring

- Healthcheck: `GET /health` (public).
- Logs: `docker compose logs -f api web`.
- Recommended: tambahkan Loki/Promtail + Grafana untuk centralized logs, Uptime Kuma untuk eksternal probe.

## 9. Update Aplikasi

```bash
git pull
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

Migrasi otomatis dijalankan saat container `api` restart.

## 10. Rollback

Tag setiap rilis di git (`git tag v0.x.y && git push --tags`) sebelum deploy. Rollback:

```bash
git checkout v0.x.y
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

> **Catatan**: rollback migrasi tidak otomatis. Untuk schema breaking change, restore dump Postgres.

## 11. Hardening Checklist

- [ ] HTTPS-only di reverse proxy (HSTS + redirect 80→443).
- [ ] Postgres tidak terekspos ke publik (firewall whitelist).
- [ ] MinIO console (`:9001`) hanya akses internal/VPN.
- [ ] Rotasi `JWT_*_SECRET` setiap 90 hari.
- [ ] Audit log review berkala.
- [ ] Backup terverifikasi (uji restore minimal kuartalan).
