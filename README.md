# RealEstateCRM — Open Source Real Estate CRM + Property Portal

A 100% open-source, self-hosted real estate CRM inspired by **99acres, Nobroker, Housing.com, RSoft, Zillow, and Realtor.com**, with **WhatsApp** as a primary communication channel.

Built with **free, open-source frameworks only** — no paid SaaS, no Google Maps API key, no vendor lock-in.

## 🚀 Tech Stack

| Layer | Open-Source Choice |
|-------|-------------------|
| Frontend | Next.js 14 + React + TypeScript + Tailwind CSS |
| Backend | NestJS (Node.js) |
| Database | SQLite (dev) / PostgreSQL + PostGIS (prod via Docker) |
| Search | Meilisearch |
| Cache / Queue | Redis + BullMQ |
| Auth / Identity | Keycloak (self-hosted SSO / RBAC / MFA) |
| File Storage | MinIO (S3-compatible) |
| Maps | Leaflet + OpenStreetMap (free tiles) |
| Real-time | Socket.io |
| WhatsApp | Baileys (free) or WhatsApp Business API (Meta) |
| Deployment | Docker, Docker Compose, Nginx |

## 📦 Quick Start (Local, No Docker)

```bash
cd backend
npm install --legacy-peer-deps
npm run start:dev
# API: http://localhost:3000
# Swagger: http://localhost:3000/api
```

## 🐳 Full Stack (Docker)

```bash
docker compose up --build -d
# Portal: http://localhost:3001
# API: http://localhost:3000
# Keycloak: http://localhost:8080 (admin/admin)
# MinIO: http://localhost:9001 (minioadmin/minioadmin)
```

## 🗺️ Features

- **Property Portal** — Map-first search (Leaflet + OpenStreetMap), filters, listings
- **CRM Pipeline** — Kanban: New → Contacted → Site Visit → Negotiation → Closed Won/Lost
- **WhatsApp** — Click-to-chat, inbound webhook → auto lead, auto-reply, OTP, broadcast
- **Multi-tenancy** — Isolated broker/agency data, white-label (logo, color, domain)
- **Lead Management** — Sources: website, WhatsApp, phone, walk-in; scoring (hot/warm/cold)
- **Documents** — MinIO file uploads for agreements/IDs
- **Visits** — Site visit scheduling & feedback
- **Campaigns** — WhatsApp/email/SMS broadcast

## 📁 Structure

```
/backend/          # NestJS API (auth, users, tenants, properties, leads, whatsapp, etc.)
/frontend/         # Next.js portal
/whatsapp-bot/     # Baileys WhatsApp service
/mobile/           # React Native/Expo skeleton
/migrations/       # PostgreSQL + PostGIS SQL
/nginx/            # Reverse proxy
```

## 🔐 WhatsApp Setup

Visit `http://localhost:3002/api/qr` and scan with WhatsApp → Linked Devices.

For production, switch `WHATSAPP_PROVIDER=waba` for official WhatsApp Business API (Meta charges per conversation).

## 📄 License

MIT — All dependencies are open-source (MIT, Apache 2.0, BSD, or PostgreSQL licenses).