# Smart Balai Kota

Platform terintegrasi Sekretariat Daerah untuk pengelolaan aktivitas pimpinan daerah (Gubernur, Wakil Gubernur, Sekda).

**Modul:**

1. Tracking Surat Pimpinan
2. Reservasi Ruangan Balai Kota
3. Pendampingan VVIP / Protokol
4. Penjadwalan Agenda Pimpinan

## Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind + Shadcn UI + Recharts + FullCalendar + TanStack Query
- **Backend**: NestJS + Prisma + Postgres 16 + Socket.io + MinIO
- **Auth**: JWT (access + refresh) dengan RBAC permission matrix
- **Realtime**: Socket.io gateway
- **Integrasi**: Google Calendar, Outlook Calendar, WhatsApp Gateway, SMTP
- **Deploy**: Docker Compose

## Struktur Repo

```
smart-balai-kota/
├── apps/
│   ├── api/      # NestJS backend
│   └── web/      # Next.js frontend
├── packages/
│   └── shared-types/
├── docker/
└── docker-compose.yml
```

## Quick Start (Dev)

```bash
# 1. Salin env
cp .env.example .env

# 2. Install dependencies (npm workspaces)
npm install

# 3. Hidupkan Postgres, MinIO, Mailhog
npm run infra:up

# 4. Migrate + seed database
npm run prisma:migrate
npm run prisma:seed

# 5. Jalankan API dan Web di dua terminal
npm run dev:api    # → http://localhost:3001 (swagger: /api/docs)
npm run dev:web    # → http://localhost:3000
```

### Default Credentials (seed)

| Role               | Email                            | Password    |
|--------------------|----------------------------------|-------------|
| Super Admin        | superadmin@balaikota.local       | password123 |
| Admin Setda        | adminsetda@balaikota.local       | password123 |
| Operator Pimpinan  | operator@balaikota.local         | password123 |
| Protokol           | protokol@balaikota.local         | password123 |
| Peminjam Ruangan   | peminjam@balaikota.local         | password123 |
| Pimpinan (Gub)     | gubernur@balaikota.local         | password123 |

> Ganti semua password sebelum deploy production.

## Deployment

Lihat [`DEPLOYMENT.md`](./DEPLOYMENT.md).

## API Documentation

Swagger UI tersedia di `http://localhost:3001/api/docs` setelah API berjalan.

## Lisensi

Proprietary — Sekretariat Daerah Provinsi.
