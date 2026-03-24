# Minimal Fullstack Monorespo

## Overview

A full-stack monorepo application with a React frontend, Hono REST API backend, and a SQLite database managed via Drizzle ORM. All packages share a single `node_modules` at the root for simplicity.

---

## Tech Stack

| Layer          | Technology                         |
|----------------|------------------------------------|
| Frontend       | React 19 + Vite 8                  |
| Routing        | React Router DOM 7                 |
| Data Fetching  | TanStack React Query 5 + Axios     |
| Backend        | Hono 4 on @hono/node-server        |
| Database       | SQLite via better-sqlite3          |
| ORM            | Drizzle ORM + Drizzle Kit          |
| Language       | TypeScript 6                       |
| Runtime        | Node.js + tsx                      |

---

## Project Structure

```
csm/
├── client/
├── server/
├── database/
├── shared/
├── dist/client/
├── .env
├── database.db
├── vite.config.ts
├── drizzle.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm v9+

### Installation

```bash
git clone <repo-url>
cd <repo-name>
npm install
```

---

## Environment Variables

```env
SERVER_PORT=8000
CLIENT_PORT=3000
VITE_SERVER_PORT=8000
```

---

## Scripts

- `npm run dev` – Start client and server
- `npm run start` – Production build and server

---

## Development

```bash
npm run dev
```

- Frontend: http://localhost:3000  
- API: http://localhost:8000/api  

---

## Production

```bash
npm run start
```

- App: http://localhost:8000  

---

## API Routes

- GET `/health`
- GET `/api/users`
- GET `/api/users/:id`

---

## Database

SQLite + Drizzle ORM

```bash
npm run db:push
npm run db:generate
npm run db:migrate
npm run seed
npm run reset
```
