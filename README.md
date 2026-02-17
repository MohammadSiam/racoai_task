# Role-Based Project Marketplace

A full-stack project marketplace where **Buyers** create projects, **Problem Solvers** execute them, and **Admins** manage the platform. Built with a Turborepo monorepo architecture.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, Tailwind CSS 4, shadcn/ui, Framer Motion |
| Backend | Express 5, TypeORM, PostgreSQL |
| Auth | JWT (httpOnly cookies), bcrypt |
| Validation | Zod (shared between frontend and backend) |
| Monorepo | Turborepo with npm workspaces |

## Project Structure

```
.
├── apps/
│   ├── frontend/          # Next.js App Router frontend (port 3000)
│   └── backend/           # Express REST API (port 4000)
├── packages/
│   ├── ui/                # shadcn/ui components + Framer Motion animations
│   ├── shared/            # Shared types, enums, Zod validators
│   ├── eslint-config/     # ESLint configurations
│   └── typescript-config/ # TypeScript configurations
├── docker-compose.yml
└── package.json
```

## User Roles

| Role | Capabilities |
|------|-------------|
| **Admin** | View all users, change user roles, view all projects |
| **Buyer** | Create projects, review requests, manage tasks, review submissions |
| **Problem Solver** | Browse open projects, send requests, manage assigned tasks, upload submissions |

## Getting Started

### Prerequisites

- Node.js >= 18
- Docker (for PostgreSQL)
- npm

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd Practice
npm install
```

### 2. Start the database

```bash
docker compose up postgres -d
```

This starts a PostgreSQL 16 container on port `5432` with:
- Database: `marketplace`
- User: `postgres`
- Password: `postgres`

### 3. Configure environment variables

```bash
cp apps/backend/.env.example apps/backend/.env
```

The default `.env` values work out of the box with the Docker PostgreSQL setup.

### 4. Seed the database

```bash
npm run db:seed --workspace=backend
```

This creates the database tables and seeds an admin account.

### 5. Start development servers

```bash
npm run dev
```

This starts both frontend and backend concurrently:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000/api

## Default Admin Account

| Field | Value |
|-------|-------|
| Email | `admin@marketplace.com` |
| Password | `admin123` |

> **Important:** Change these credentials in production.

## Running with Docker (Full Stack)

To run everything (database + backend + frontend) in containers:

```bash
docker compose up --build
```

Services:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:4000
- **PostgreSQL**: localhost:5432

## API Endpoints

| Group | Base Path | Description |
|-------|----------|-------------|
| Auth | `/api/auth` | Register, login, logout, get current user |
| Users | `/api/users` | List users, change roles (admin only) |
| Profile | `/api/profile` | Solver profile CRUD |
| Projects | `/api/projects` | Project CRUD, assign solver, update status |
| Requests | `/api/projects/:id/requests` | Solver requests to join projects |
| Tasks | `/api/projects/:id/tasks` | Task CRUD within projects |
| Submissions | `/api/tasks/:id/submissions` | File submissions for tasks |

## Workflow

1. **Admin** seeds the platform and manages user roles
2. **Buyer** creates a project with a title, description, budget, and deadline
3. **Problem Solver** browses open projects and sends a request to join
4. **Buyer** reviews requests and accepts a solver (project becomes assigned)
5. **Buyer/Solver** creates tasks within the project
6. **Solver** works on tasks and uploads ZIP file submissions
7. **Buyer** reviews submissions and accepts or rejects them
8. Project is marked as completed when all work is done

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start all apps in development mode |
| `npm run build` | Build all packages and apps |
| `npm run lint` | Lint all packages and apps |
| `npm run db:seed --workspace=backend` | Seed the database with admin account |
