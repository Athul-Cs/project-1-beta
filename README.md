# GTA 6 Hype Tracker 🎮

A real-time news aggregator dashboard for everything GTA 6 — official announcements, community theories, insider leaks, and unverified rumors — unified in a single premium dark-mode feed.

---

## ✨ Features

- **Unified News Feed** — Official news, leaks, and community content in one chronological stream
- **Live Auto-Refresh** — Frontend polls the backend every 15 seconds; backend pulls RSS feeds every 15 minutes
- **Expand-to-Read** — Click any card for a full animated modal with source link, reading time, and confidence rating
- **Category Filters** — Filter by Official / Community / Leaks / Rumors
- **Hype Analytics** — Live charts showing search volume, social mentions, and overall hype score
- **Framer Motion Animations** — Smooth layoutId-based card expansion transitions

---

## 🗂 Project Structure

```
project-1-beta/
├── client/          # Next.js 16 frontend (React 19, Tailwind CSS 4, Recharts, Framer Motion)
├── server/          # Express backend (Prisma ORM, SQLite, node-cron, RSS parser)
└── package.json     # Root-level convenience scripts
```

---

## 🚀 Quick Start

### 1. Install all dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 2. Set up the database

```bash
cd server
npx prisma db push
```

> The database is automatically seeded with 10 curated GTA 6 milestones on first run.

### 3. Configure environment

Create `server/.env`:

```env
DATABASE_URL="file:./dev.db"
PORT=3001
```

### 4. Run in development

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🏗 Production Build

```bash
# Build server
cd server && npm run build

# Build client
cd client && npm run build

# Start both
cd server && npm start        # runs on port 3001
cd client && npm start        # runs on port 3000
```

---

## 🗃 Database Reset

If you need to wipe and re-seed:

```bash
cd server
npx prisma db push --force-reset
```

---

## 🔧 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Animations | Framer Motion 12 |
| Charts | Recharts 3 |
| Icons | Lucide React |
| Backend | Express 5, TypeScript, ts-node |
| ORM | Prisma 5 (SQLite) |
| Scheduling | node-cron |
| RSS | rss-parser |

---

## 📡 API Endpoints

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/health` | Liveness check |
| `GET` | `/api/news` | All news items sorted by date (desc) |

---

## 📁 Key Files

| File | Purpose |
|---|---|
| `server/index.ts` | Express app, seed data, cron schedule |
| `server/rssService.ts` | RSS fetch, filter, and DB write logic |
| `server/prisma/schema.prisma` | Database schema |
| `client/src/app/news/page.tsx` | Main news feed with modal |
| `client/src/app/analytics/page.tsx` | Hype analytics dashboard |
| `client/next.config.ts` | Allowed image domains |
