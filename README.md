# Himalayan Beans Monorepo ☕

This is a **Turborepo** monorepo for **Himalayan Beans**, a specialty coffee subscription platform. It contains both the **Next.js web app** and the **NestJS API** backend, along with shared packages.

---

## 📂 Project Structure

```
himalayan-beans/
├── apps/
│   ├── web/   # Next.js frontend (Tailwind, NextAuth, RTK Query, Stripe checkout)
│   └── api/   # NestJS backend (TypeORM + PostgreSQL, Swagger API docs)
├── packages/
│   └── types/ # Shared TypeScript types (Coffee, FeaturedCoffee, etc.)
├── turbo.json # Turborepo pipeline config
├── package.json # Root package.json with workspaces
└── README.md
```

---

## 🚀 Apps

### Web (Next.js)

- Tech stack: Next.js 14 (App Router), Tailwind CSS, NextAuth.js, Redux Toolkit Query
- Features:
  - Product catalog
  - Featured products
  - Shopping cart
  - Coffee subscriptions
  - Social login with Google
  - Stripe checkout

### API (NestJS)

- Tech stack: NestJS, TypeORM, PostgreSQL, Swagger (OpenAPI)
- Features:
  - Product CRUD
  - Authentication endpoints
  - Orders & Subscriptions
  - Stripe webhook integration

### Packages

- `types`: Shared TypeScript types across web and api

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 20+
- pnpm (recommended) or npm
- PostgreSQL running locally or in Docker

### Install dependencies

From repo root:

```bash
pnpm install
# or
npm install
```

### Run apps in dev mode

From repo root:

```bash
pnpm dev
```

This runs both apps with Turborepo.

---

## 📦 Build

```bash
pnpm build
```

Outputs:

- `apps/web/.next`
- `apps/api/dist`
- `packages/types/dist`

---

## 🐳 Docker

Each app has its own Dockerfile. You can also run them together with Docker Compose:

```bash
docker compose up --build
```

---

## 🔑 Environment Variables

### Web

- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `STRIPE_PUBLIC_KEY`

### API

- `DATABASE_URL` (Postgres connection)
- `JWT_SECRET`
- `STRIPE_SECRET_KEY`

---

## 📖 Documentation

- API docs: `http://localhost:3000/api/docs` (Swagger UI)
- Web app: `http://localhost:3001`

---

## 🧾 License

MIT
