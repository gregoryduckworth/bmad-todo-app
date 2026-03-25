# bmad-todo-app

A deliberately minimal full-stack todo application built to demonstrate production-grade engineering discipline, not feature count.

## Why This Exists

Portfolio projects tend to fall into two traps: tutorial clones (trivial scope, no tests) or ambitious half-builds (complex scope, broken CI). This project occupies the middle ground — a small, complete product where every layer is production-grade.

The scope is intentionally simple: create, view, complete, and delete tasks. The engineering is not.

## Quick Start

```bash
# Clone and run
git clone https://github.com/gregduckworth/bmad-todo-app.git
cd bmad-todo-app
cp .env.example .env
docker compose up
```

Open [http://localhost:5173](http://localhost:5173) for the app, [http://localhost:3000/api/docs](http://localhost:3000/api/docs) for interactive API docs.

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS v4 | Modern, fast build, type-safe, utility-first CSS |
| State | Zustand | Right-sized for single-entity state (see [ADR-002](docs/adr/002-zustand-over-redux.md)) |
| Backend | Express 5, TypeScript, PostgreSQL 17 | Minimal, typed, reliable persistence |
| Database | pg driver, node-pg-migrate | No ORM overhead (see [ADR-004](docs/adr/004-pg-over-orm.md)) |
| API Docs | OpenAPI 3.0, Swagger UI, Postman | Spec-first API design (see [ADR-005](docs/adr/005-spec-first-openapi.md)) |
| Testing | Vitest, Playwright, Newman | Unit, E2E, and API contract testing |
| Deployment | Docker Compose, nginx | Single command, production-like |
| CI | GitHub Actions | Lint, typecheck, and all test layers on every push |
| Accessibility | WCAG 2.1 AA, axe-core | Automated checks in CI, keyboard-first design |

## Architecture

```
client/               React SPA (Vite + Tailwind v4)
  e2e/              Playwright E2E tests
  playwright.config.ts
  src/
    api/              Fetch-based API client
    components/       Handcrafted accessible components
    store/            Zustand store with optimistic updates
server/               Express REST API
  src/
    routes/           HTTP handlers
    services/         Business logic
    repositories/     Database access with DTO mapping
    middleware/       Error handling, validation, security
    migrations/       Schema migrations
```

**Layer rules:** Routes call services, services call repositories, repositories own the database. No layer skipping. See [ADR-006](docs/adr/006-auth-ready-without-auth.md) for how this enables future auth without rewrites.

## Development

```bash
# Backend (requires PostgreSQL)
cd server
npm install
npm run dev

# Frontend
cd client
npm install
npm run dev

# Full stack via Docker
docker compose up
```

### Testing

```bash
# Server unit tests
cd server && npm test

# Client unit tests
cd client && npm test

# API contract tests (requires running server)
npm run test:api --prefix server
# (equivalent: npx newman run postman/bmad-todo-app.postman_collection.json -e postman/local.postman_environment.json)

# E2E tests (Playwright starts Docker Compose; requires Docker)
cd client
npm run test:e2e:install   # first run only — install browsers
npm run test:e2e
```

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/todos` | List all todos |
| POST | `/api/todos` | Create a todo |
| PATCH | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

Full API documentation available at `/api/docs` when the server is running.

## Design Decisions

Every technology choice is documented with rationale:

- [ADR-001: TypeScript Strict Mode](docs/adr/001-typescript-strict-mode.md)
- [ADR-002: Zustand over Redux](docs/adr/002-zustand-over-redux.md)
- [ADR-003: No Component Library](docs/adr/003-no-component-library.md)
- [ADR-004: pg over ORM](docs/adr/004-pg-over-orm.md)
- [ADR-005: Spec-First OpenAPI](docs/adr/005-spec-first-openapi.md)
- [ADR-006: Auth-Ready Without Auth](docs/adr/006-auth-ready-without-auth.md)

## Accessibility

- WCAG 2.1 AA compliant
- Full keyboard navigation
- Screen reader support with ARIA live regions
- System-aware dark mode (`prefers-color-scheme`)
- Respects `prefers-reduced-motion`
- Automated axe-core checks in CI

## License

MIT
