# Zenith - Modern Full-Stack E-commerce Platform

Zenith is a premium, high-performance e-commerce platform built with a focus on speed, design, and developer experience. It uses a monorepo architecture to manage both the frontend and backend in a single workspace.

## 🚀 Tech Stack

### Frontend (`apps/web`)
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 4 & Vanilla CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks & Context API

### Backend (`apps/api`)
- **Framework**: Node.js & Express
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: SQLite (Dev) / PostgreSQL (Prod ready)
- **Logging**: Winston
- **Auth**: JWT (JSON Web Tokens) & Bcrypt

### DevOps & Infrastructure
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Workspace-based Monorepo
- **CI/CD**: GitHub Actions Config (Internal)

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Install dependencies from the root:
   ```bash
   npm install
   ```

2. Set up the database:
   ```bash
   cd apps/api
   npx prisma db push
   npx ts-node src/seed.ts
   ```

### Running Locally

Run both frontend and backend concurrently from the root:
```bash
# Start Backend
npm run dev:api

# Start Frontend
npm run dev:web
```

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **API Health Check**: [http://localhost:5000/health](http://localhost:5000/health)

## 🏗️ Project Structure
```text
.
├── apps/
│   ├── api/          # Express backend
│   └── web/          # Next.js frontend
├── docker-compose.yml # Infrastructure orchestration
└── package.json       # Monorepo workspace config
```

## 🔒 Environment Variables
Check `.env.example` (or `apps/api/.env`) for necessary configuration:
- `DATABASE_URL`: Prisma connection string.
- `JWT_SECRET`: Secret key for authentication.
- `PORT`: Server port (default 5000).

## 📄 License
MIT
