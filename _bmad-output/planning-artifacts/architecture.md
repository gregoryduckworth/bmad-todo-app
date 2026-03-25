---
stepsCompleted: ['step-01-init', 'step-02-context', 'step-03-starter', 'step-04-decisions', 'step-05-patterns', 'step-06-structure', 'step-07-validation', 'step-08-complete']
status: 'complete'
completedAt: '2026-03-24'
inputDocuments:
  - product-brief-bmad-todo-app.md
  - product-brief-bmad-todo-app-distillate.md
  - prd.md
workflowType: 'architecture'
project_name: 'bmad-todo-app'
user_name: 'Greg'
date: '2026-03-24'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
34 FRs across 8 capability areas. Core product capability is CRUD on a single entity (todo) with PostgreSQL persistence. The architectural weight is not in the domain logic but in the supporting infrastructure: API documentation (OpenAPI/Swagger/Postman), accessibility (WCAG 2.1 AA), three-layer testing, Docker deployment, and auth-ready extensibility seams. FR32 (add auth without modifying business logic) is the single most architecturally significant requirement -- it mandates clean layer separation as a functional constraint, not a style preference.

**Non-Functional Requirements:**
26 NFRs across 6 categories. Performance targets are modest (API < 200ms, FCP < 1.5s, bundle < 150KB) and achievable without optimisation heroics. The challenging NFRs are maintainability (NFR19-22: TypeScript strict, linting in CI, ADRs, verified README) and testability (NFR23-26: all three test layers gated in CI). These NFRs mean the CI pipeline is architecturally significant -- it enforces quality contracts on every push.

**Scale and Complexity:**

- Primary domain: Full-stack web (SPA + REST API + PostgreSQL)
- Complexity level: Low -- single entity, single user, CRUD operations
- Estimated architectural components: 8 (React SPA, Express API, PostgreSQL, Zustand store, OpenAPI spec, Docker Compose, CI pipeline, migration tooling)

### Technical Constraints and Dependencies

- TypeScript strict mode across frontend and backend
- React + Vite frontend, Express backend, PostgreSQL database
- Zustand for client state management, Tailwind CSS for styling
- No component library -- all UI components handcrafted with accessibility built in
- Docker Compose must produce a working stack on ARM and x86 with zero additional configuration
- OpenAPI specification as the API contract source of truth
- Three test layers (Vitest, Playwright, Postman) must all execute in CI
- Architecture must support JWT authentication addition in V2 without rewriting existing code

### Cross-Cutting Concerns Identified

- **Error handling:** Unified strategy across client and server. Client uses optimistic updates with rollback on failure (NFR2, NFR16). Server returns structured errors without leaking internals (NFR8).
- **Input validation:** Defense in depth -- client-side for UX responsiveness, server-side for data integrity (NFR7, FR26).
- **Accessibility:** Pervasive concern affecting every interactive component. Not a layer or library -- it's a design constraint on all UI work (FR19-23, NFR11-15).
- **Environment configuration:** Must work seamlessly across Docker production, local development, and CI test execution. Single `.env.example` with sensible defaults (FR25).
- **TypeScript type safety:** Strict mode enforced across entire codebase with zero type errors in CI (NFR19). Shared types between frontend and backend where API contracts overlap.

## Starter Template Evaluation

### Primary Technology Domain

Full-stack web application: React SPA frontend + Express REST API backend + PostgreSQL database. Two separate applications orchestrated by Docker Compose.

### Starter Options Considered

**Turborepo / Nx monorepo:** Rejected. Workspace tooling overhead provides no benefit for a two-package project. Adds complexity that obscures the architectural clarity the project is designed to showcase.

**Community Express TypeScript starters (express-typescript-starter-template, express-starter):** Rejected. Existing starters either bundle unnecessary dependencies (Prisma, Redis, JWT auth) or don't match the specific layered architecture pattern required. The backend project structure is a portfolio deliverable -- it must be authored, not inherited.

**Vite React TypeScript template + manual Express scaffold:** Selected. Pragmatic split: use well-maintained scaffolding where it adds value (frontend tooling), hand-craft where structure is the deliverable (backend architecture).

### Selected Starter: Vite React TypeScript Template (frontend) + Manual Scaffold (backend)

**Rationale for Selection:**
The frontend benefits from Vite's battle-tested TypeScript configuration, HMR setup, and build optimisation. The backend must be hand-structured because the repository/service/middleware layer pattern, the auth-ready seams, and the migration tooling are core to the portfolio narrative. Using a community starter would obscure the architectural intentionality.

**Initialization Commands:**

Frontend:
```bash
npm create vite@latest client -- --template react-ts
cd client
npm install tailwindcss @tailwindcss/vite
```

Backend:
```bash
mkdir -p server/src/{routes,services,repositories,middleware,config,types,validation}
cd server
npm init -y
npm install express
npm install -D typescript @types/node @types/express tsx
```

**Architectural Decisions Provided by Starter:**

**Language and Runtime:**
TypeScript with strict mode. Frontend uses Vite's multi-tsconfig approach (app + node configs). Backend targets ES2022 with NodeNext module resolution.

**Styling Solution:**
Tailwind CSS v4 via `@tailwindcss/vite` plugin. No PostCSS configuration needed. No `tailwind.config.js` -- v4 uses CSS-first configuration via `@import "tailwindcss"`.

**Build Tooling:**
Vite for frontend development and production builds. `tsx` for backend development with hot reload. TypeScript compiler (`tsc`) for backend production builds.

**Testing Framework:**
Vitest (shares Vite config, zero additional bundler setup). Playwright installed separately for E2E. Postman collection maintained alongside OpenAPI spec.

**Code Organisation:**
Frontend: Standard Vite React structure (`src/`, `public/`, component-based organisation). Backend: Hand-crafted layered architecture (`routes/`, `services/`, `repositories/`, `middleware/`). Root-level Docker Compose connects both.

**Development Experience:**
Vite HMR for frontend (sub-second refresh). `tsx --watch` for backend (automatic restart on change). Docker Compose for full-stack integration testing.

**Note:** Project initialisation using these commands should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- Database driver and migration strategy (pg + node-pg-migrate)
- API specification approach (spec-first OpenAPI)
- Validation library (Zod)
- Docker base images and build strategy (Node 22 LTS, PostgreSQL 17, multi-stage)

**Important Decisions (Shape Architecture):**
- Error response format (structured JSON)
- Security middleware stack (helmet + cors + rate-limit)
- Frontend component organisation (flat structure)
- API client approach (native Fetch)
- CI pipeline structure (single workflow, parallel jobs)

**Deferred Decisions (Post-MVP):**
- API versioning (not needed until V2)
- Authentication implementation (V2, seams only in V1)
- Caching strategy (unnecessary at V1 data volume)
- Horizontal scaling (single Docker Compose instance sufficient)

### Data Architecture

| Decision | Choice | Version | Rationale |
|----------|--------|---------|-----------|
| PostgreSQL driver | pg (node-postgres) | Latest | Repository pattern provides abstraction; ORM would be redundant layer. Raw parameterized SQL is reviewable and transparent. |
| Migration tool | node-pg-migrate | Latest | Lightweight, TypeScript-native, plain up/down migration functions. No external binary dependencies. |
| Validation | Zod | Latest | TypeScript-native schema validation with type inference. Single source for runtime validation and static types. |
| Connection pooling | pg.Pool (built-in) | -- | Built into pg driver. Pool size configurable via environment variable. |

**Data model:** Single `todos` table with columns: `id` (UUID, primary key), `text` (VARCHAR, not null), `completed` (BOOLEAN, default false), `created_at` (TIMESTAMP, default now). Auth-ready: `user_id` column can be added in V2 migration without schema rewrite.

### Authentication and Security

| Decision | Choice | Rationale |
|----------|--------|-----------|
| V1 Authentication | None (auth-ready seams) | Architecture supports auth without implementing it. Middleware slot, request context pattern, repository scoping parameter. |
| Security headers | helmet | Standard Express security headers with sensible defaults. |
| CORS | cors middleware | Configured for frontend origin. Tightened per environment. |
| Rate limiting | express-rate-limit | Prevents abuse. Configurable limits per environment. |
| Query safety | Parameterized queries only | NFR9 compliance. No string concatenation in SQL. Enforced by pg driver usage pattern. |

### API and Communication Patterns

| Decision | Choice | Rationale |
|----------|--------|-----------|
| API style | REST | Simple CRUD operations on single resource. REST is the natural fit. |
| Specification | OpenAPI 3.0 YAML (spec-first) | Spec is source of truth. Written as standalone file, served via swagger-ui-express. Postman collection derived from spec. |
| Error format | Structured JSON (`{ error: { code, message, details } }`) | Consistent shape across all errors. Programmatic codes for client handling, human messages for display. |
| API versioning | None | Single version for V1. Can add path prefix in V2 if needed. |
| Content type | JSON only | Request and response bodies are JSON. No multipart, no form-encoded. |

**API endpoints (derived from FRs):**

| Method | Path | FR | Description |
|--------|------|----|-------------|
| GET | /api/todos | FR2, FR15 | List all todos |
| POST | /api/todos | FR1, FR15 | Create a todo |
| PATCH | /api/todos/:id | FR3, FR4, FR15 | Update a todo (toggle completion) |
| DELETE | /api/todos/:id | FR5, FR15 | Delete a todo |
| GET | /api/health | -- | Health check for Docker/CI |

### Frontend Architecture

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Component organisation | Flat `src/components/` | ~5 components total. Nested folders add indirection without benefit at this scale. |
| API client | Native Fetch API | 5 endpoints, no dependency needed. Thin wrapper for base URL, headers, error parsing. |
| Error handling | Error Boundary + Zustand error state | Boundary catches render crashes. Store holds API error state for expected failures. |
| Routing | None | Single-view application. No client-side router needed. |
| Forms | Controlled components | Single text input for todo creation. No form library warranted. |

### Infrastructure and Deployment

| Decision | Choice | Version | Rationale |
|----------|--------|---------|-----------|
| Node.js | LTS | 22 (Jod) | Maintenance LTS. Wider ecosystem compatibility than Node 24. |
| PostgreSQL | Docker image | 17 | Stable, widely deployed. Pinned major version prevents surprise upgrades. |
| Docker strategy | Multi-stage builds | -- | Separate build and production stages. No dev dependencies in production images. |
| Frontend serving | nginx | Alpine | Static file serving for Vite build output. Lightweight production image. |
| Environment config | .env + .env.example | -- | .env.example committed with documented defaults. .env gitignored. |
| CI | GitHub Actions | -- | Single workflow. Parallel lint+typecheck, then test jobs with PostgreSQL service container. |

### Decision Impact Analysis

**Implementation Sequence:**
1. Docker Compose + PostgreSQL + .env setup (infrastructure foundation)
2. Express scaffold with layered architecture (routes/services/repositories)
3. Database migration for todos table
4. REST API endpoints with Zod validation
5. OpenAPI spec + Swagger UI
6. Vite React scaffold with Tailwind
7. Zustand store + API client wrapper
8. UI components with accessibility
9. Vitest + Playwright + Postman tests
10. GitHub Actions CI pipeline
11. README and ADRs

**Cross-Component Dependencies:**
- Zod schemas shared conceptually between frontend validation and backend validation (same shapes, separate instances)
- OpenAPI spec must stay synchronised with Express route implementations
- Docker Compose networking connects frontend nginx to backend Express to PostgreSQL
- CI pipeline depends on Docker Compose for integration and E2E test environments

## Implementation Patterns and Consistency Rules

### Pattern Categories Defined

**12 critical conflict points identified** where AI agents could make different choices, grouped into naming, structure, format, state management, error handling, and testing.

### Naming Patterns

**Database Naming Conventions:**
- Tables: lowercase plural (`todos`, future `users`)
- Columns: snake_case (`created_at`, `user_id`)
- Primary keys: `id` (UUID)
- Foreign keys: `<entity>_id` (`user_id`)
- Indexes: `idx_<table>_<columns>` (`idx_todos_user_id`)
- Migrations: `<timestamp>_<description>.ts` (`001_create-todos-table.ts`)

**API Naming Conventions:**
- Endpoints: plural nouns, lowercase (`/api/todos`, not `/api/todo`)
- Route parameters: `:id` (Express colon syntax)
- Query parameters: camelCase if needed (`?completedOnly=true`)
- No trailing slashes (`/api/todos`, not `/api/todos/`)

**Code Naming Conventions:**

| Context | Convention | Example |
|---------|-----------|---------|
| Files (components) | PascalCase.tsx | `TodoItem.tsx` |
| Files (non-component) | kebab-case.ts | `todo-service.ts`, `todo-repository.ts`, `todo-store.ts`, `api-client.ts` |
| Files (tests) | `<source>.test.ts` | `todo-service.test.ts` |
| Files (test utilities) | kebab-case.ts | `test-utils.ts` |
| React components | PascalCase | `TodoItem`, `TodoList` |
| Functions/variables | camelCase | `createTodo`, `todoStore` |
| Constants | UPPER_SNAKE_CASE | `MAX_TODO_LENGTH`, `API_BASE_URL` |
| Types/interfaces | PascalCase | `Todo`, `CreateTodoRequest`, `ApiError` |
| Zustand store hook | `use<Name>Store` | `useTodoStore` |
| Zod schemas | camelCase + Schema suffix | `createTodoSchema`, `todoSchema` |

### Structure Patterns

**Test Location:**
Tests co-located with source files. `todo-service.ts` -> `todo-service.test.ts` in the same directory. E2E tests in a dedicated `e2e/` directory at project root. Postman collection in `postman/` at project root.

**Backend Call Chain:**
Route handler -> Service -> Repository -> Database. Each layer only calls the layer directly below it. Routes never call repositories directly. Services never import route-specific types (Express Request/Response).

**Repository Mapping Pattern:**
Each repository file contains explicit `toDto(row)` and `toRow(dto)` functions that handle snake_case <-> camelCase transformation at the database boundary. No utility libraries for mapping. The mapping is trivial per entity and serves as documentation of the DB-to-API boundary.

```typescript
function toDto(row: TodoRow): Todo {
  return {
    id: row.id,
    text: row.text,
    completed: row.completed,
    createdAt: row.created_at.toISOString(),
  };
}
```

**Import Order (enforced by ESLint):**
1. Node built-ins (`node:path`, `node:fs`)
2. External packages (`express`, `zod`, `pg`)
3. Internal modules (`./services`, `./repositories`)
4. Types (type-only imports last)

### Format Patterns

**API Response Formats:**

Success (single item):
```json
{ "data": { "id": "uuid", "text": "Buy milk", "completed": false, "createdAt": "2026-03-24T10:00:00.000Z" } }
```

Success (list):
```json
{ "data": [{ "id": "uuid", "text": "Buy milk", "completed": false, "createdAt": "2026-03-24T10:00:00.000Z" }] }
```

Error:
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Text is required", "details": [{ "field": "text", "message": "Must not be empty" }] } }
```

**Data Format Rules:**
- JSON fields: camelCase (`createdAt`, not `created_at`). Transformation via repository `toDto()`/`toRow()` functions.
- Dates: ISO 8601 strings in API responses (`2026-03-24T10:00:00.000Z`)
- IDs: UUID v4 strings (generated server-side by PostgreSQL `gen_random_uuid()`)
- Booleans: `true`/`false` (never `1`/`0`)
- Null: explicit `null` in JSON when a field has no value (never omit the field)

**HTTP Status Codes:**

| Scenario | Status | Body |
|----------|--------|------|
| List todos | 200 | `{ data: [...] }` |
| Create todo | 201 | `{ data: { ... } }` |
| Update todo | 200 | `{ data: { ... } }` |
| Delete todo | 204 | No body |
| Validation error | 400 | `{ error: { code: "VALIDATION_ERROR", ... } }` |
| Not found | 404 | `{ error: { code: "NOT_FOUND", ... } }` |
| Server error | 500 | `{ error: { code: "INTERNAL_ERROR", message: "Something went wrong" } }` |

### State Management Patterns

**Zustand Store Structure:**

```typescript
interface ApiError {
  code: string;
  message: string;
  details?: { field: string; message: string }[];
}

interface TodoState {
  todos: Todo[];
  isLoading: boolean;
  error: ApiError | null;
  fetchTodos: () => Promise<void>;
  createTodo: (text: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
}
```

- Single store, no slices (single domain entity)
- Actions are async methods on the store (not separate action creators)
- `isLoading` scoped to data fetching, not individual mutations
- Optimistic updates for toggle and delete: update local state immediately, revert on API failure
- `error` is `ApiError | null`, preserving structured error details including field-level validation. Cleared on next successful action.

### Error Handling Patterns

**Backend Error Flow:**
1. Route handler wraps logic in try/catch
2. Known errors (validation, not-found) thrown as typed errors with status codes
3. Express error middleware catches all errors, formats as structured JSON response
4. Unknown errors logged with full detail, returned to client as generic 500

**Frontend Error Flow:**
1. API client (`src/api/api-client.ts`) throws on non-2xx responses, parsing error body into `ApiError`
2. Zustand actions catch errors, set `error` state with full `ApiError` structure
3. UI reads `error` from store, renders field-level details when available, falls back to `message`
4. Error cleared automatically on next successful action
5. React Error Boundary wraps the app root for unexpected render crashes

**Error Code Constants:**

```typescript
const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
} as const;
```

### Testing Patterns

**Test Naming Convention:**
`describe('<ClassName or module>')` with `it('<verb> <expected behaviour>')`.

```typescript
describe('TodoService', () => {
  it('creates a todo and returns it with generated id', async () => { ... });
  it('throws NOT_FOUND when toggling non-existent todo', async () => { ... });
});
```

**Mock Strategy:**
- Backend unit tests: `vi.mock()` for repository dependencies in service tests
- Frontend integration tests: MSW (Mock Service Worker) to intercept fetch at the network level
- No manual `__mocks__/` directories

**Test Data Factory:**
Shared `test-utils.ts` provides factory functions with sensible defaults:

```typescript
function createTestTodo(overrides?: Partial<Todo>): Todo {
  return {
    id: crypto.randomUUID(),
    text: 'Test todo',
    completed: false,
    createdAt: new Date().toISOString(),
    ...overrides,
  };
}
```

All test files use factory functions. No hardcoded UUIDs scattered across tests.

**Integration Test Isolation:**
Each test suite runs inside a database transaction that rolls back after completion. No schema recreation between tests. Provides fast, isolated test execution without database pollution.

**Postman Collection Sync:**
Collection generated from OpenAPI spec via `openapi-to-postmanv2` CLI. Collection checked into git under `postman/`. CI step validates the collection is up to date with the spec. Manual edits to the collection are forbidden -- changes flow through the spec.

### Process Patterns

**Validation Timing:**
- Server-side (Zod): mandatory, runs on every request in route handler before calling service
- Client-side: optional UX enhancement only (e.g., disable submit button if input is empty). Never trust client validation.

**Loading States:**
- `isLoading: true` set before API call, `false` after completion (success or error)
- UI shows skeleton/spinner only during initial data fetch, not during mutations
- Mutations use optimistic updates (no loading indicator needed)

**Logging:**
- Backend: structured JSON to stdout (`{ level, message, timestamp, ...context }`)
- Log levels: `error` (failures), `warn` (recoverable issues), `info` (request lifecycle)
- No `console.log` in production code -- use logger utility
- Frontend: `console.error` for caught API failures only (development aid)

### Enforcement Guidelines

**All AI Agents MUST:**
- Follow the naming conventions in every file they create or modify
- Use the backend call chain (route -> service -> repository) without skipping layers
- Use `toDto()`/`toRow()` functions in repositories for all database row mapping
- Return API responses in the documented format with correct status codes
- Handle errors through the established patterns, never swallowing exceptions
- Co-locate test files with their source files
- Use `vi.mock()` for backend mocks and MSW for frontend mocks
- Use test factory functions from `test-utils.ts` for all test data
- Run integration tests inside rollback transactions

**Pattern Verification:**
- ESLint rules enforce import order and naming conventions
- TypeScript strict mode catches type mismatches at compile time
- API integration tests verify response format compliance
- CI validates Postman collection matches OpenAPI spec
- PR review checklist includes pattern conformance check

## Project Structure and Boundaries

### Complete Project Directory Structure

```
bmad-todo-app/
├── README.md
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   └── adr/
│       ├── 001-typescript-strict-mode.md
│       ├── 002-zustand-over-redux.md
│       ├── 003-no-component-library.md
│       ├── 004-pg-over-orm.md
│       ├── 005-spec-first-openapi.md
│       └── 006-auth-ready-without-auth.md
├── postman/
│   └── bmad-todo-app.postman_collection.json
├── e2e/
│   ├── playwright.config.ts
│   ├── todo-crud.spec.ts
│   ├── accessibility.spec.ts
│   ├── fixtures/
│   └── helpers/
│
├── client/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   ├── index.html
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── index.css
│       ├── api/
│       │   ├── api-client.ts
│       │   └── api-client.test.ts
│       ├── components/
│       │   ├── AppHeader.tsx
│       │   ├── AppHeader.test.tsx
│       │   ├── TodoInput.tsx
│       │   ├── TodoInput.test.tsx
│       │   ├── TodoList.tsx
│       │   ├── TodoList.test.tsx
│       │   ├── TodoItem.tsx
│       │   ├── TodoItem.test.tsx
│       │   ├── ErrorMessage.tsx
│       │   ├── ErrorMessage.test.tsx
│       │   ├── LoadingSpinner.tsx
│       │   ├── EmptyState.tsx
│       │   ├── DeleteConfirmation.tsx
│       │   └── DeleteConfirmation.test.tsx
│       ├── store/
│       │   ├── todo-store.ts
│       │   └── todo-store.test.ts
│       ├── types/
│       │   └── todo.ts
│       └── test/
│           ├── test-utils.ts
│           └── setup.ts
│
└── server/
    ├── package.json
    ├── tsconfig.json
    ├── Dockerfile
    ├── openapi.yaml
    └── src/
        ├── index.ts
        ├── app.ts
        ├── config/
        │   ├── database.ts
        │   └── environment.ts
        ├── middleware/
        │   ├── error-handler.ts
        │   ├── error-handler.test.ts
        │   ├── validate.ts
        │   └── validate.test.ts
        ├── routes/
        │   ├── todo-routes.ts
        │   ├── todo-routes.test.ts
        │   └── health-routes.ts
        ├── services/
        │   ├── todo-service.ts
        │   └── todo-service.test.ts
        ├── repositories/
        │   ├── todo-repository.ts
        │   └── todo-repository.test.ts
        ├── types/
        │   ├── todo.ts
        │   └── errors.ts
        ├── utils/
        │   └── logger.ts
        ├── validation/
        │   └── todo-schemas.ts
        ├── migrations/
        │   └── 001_create-todos-table.ts
        └── test/
            ├── test-utils.ts
            └── setup.ts
```

**Key structural decisions:**
- `index.ts` is the entry point that imports `createApp()` from `app.ts` and calls `app.listen()`. Tests import `createApp()` directly to avoid port conflicts.
- `index.css` is the only CSS file (`@import "tailwindcss"`). No `App.css` -- Tailwind v4 handles all styling via utility classes in JSX.
- `DeleteConfirmation.tsx` is purpose-specific (not a generic `ConfirmDialog`) to prevent scope creep.
- `AppHeader.tsx` provides a visual anchor (app title, task count) so agents don't inline header logic in `App.tsx`.

### Architectural Boundaries

**API Boundary (HTTP):**
Frontend (`client/`) communicates with backend (`server/`) exclusively via REST API over HTTP. No shared runtime code. No direct database access from frontend. The OpenAPI spec (`server/openapi.yaml`) is the contract between the two.

**Backend Layer Boundaries:**

```
Route Handler (todo-routes.ts)
  ↓ receives Express req/res, extracts params, calls service
Service (todo-service.ts)
  ↓ contains business logic, calls repository, throws typed errors
Repository (todo-repository.ts)
  ↓ executes SQL via pg.Pool, maps rows via toDto()/toRow()
PostgreSQL
```

Each layer only imports from the layer directly below. Services never touch Express types. Repositories never touch service logic. This boundary enables auth insertion in V2 at the middleware level without changing services or repositories.

**Frontend Layer Boundaries:**

```
React Components (TodoList, TodoItem, TodoInput)
  ↓ read state and call actions from store
Zustand Store (todo-store.ts)
  ↓ calls API client methods, manages state and optimistic updates
API Client (api-client.ts)
  ↓ sends HTTP requests, parses responses/errors
Express API
```

Components never call the API client directly. All data flows through the store.

**Data Boundary:**
Database uses snake_case (`created_at`). API uses camelCase (`createdAt`). Transformation happens exclusively in repository `toDto()`/`toRow()` functions. No other layer performs case conversion.

### Requirements to Structure Mapping

| FR Category | Primary Location | Supporting Files |
|-------------|-----------------|------------------|
| Task Management (FR1-6) | `server/src/routes/todo-routes.ts`, `server/src/services/todo-service.ts`, `server/src/repositories/todo-repository.ts` | `server/src/validation/todo-schemas.ts` |
| Task Presentation (FR7-11) | `client/src/components/TodoItem.tsx`, `client/src/components/EmptyState.tsx`, `client/src/components/LoadingSpinner.tsx`, `client/src/components/ErrorMessage.tsx` | `client/src/store/todo-store.ts` |
| Data Persistence (FR12-14) | `server/src/repositories/todo-repository.ts`, `server/src/migrations/001_create-todos-table.ts` | `server/src/config/database.ts` |
| API Interface (FR15-18) | `server/openapi.yaml`, `server/src/routes/`, `postman/` | `server/src/app.ts` (Swagger UI mount) |
| Accessibility (FR19-23) | `client/src/components/*.tsx` (all), `e2e/accessibility.spec.ts` | CI axe checks |
| Deployment (FR24-26) | `docker-compose.yml`, `.env.example`, `server/Dockerfile`, `client/Dockerfile` | `.github/workflows/ci.yml` |
| Quality Assurance (FR27-31) | Co-located `*.test.ts` files, `e2e/`, `postman/`, `.github/workflows/ci.yml` | `*/test/setup.ts`, `*/test/test-utils.ts` |
| Developer Extensibility (FR32-34) | `docs/adr/`, `server/src/middleware/`, `server/src/migrations/` | `README.md` |

### Data Flow

**Create Todo (happy path):**
1. User types text in `TodoInput`, presses Enter
2. `TodoInput` calls `useTodoStore().createTodo(text)`
3. Store calls `apiClient.createTodo({ text })`
4. `api-client.ts` sends `POST /api/todos` with JSON body
5. `todo-routes.ts` validates body via Zod schema
6. `todo-service.ts` calls `todoRepository.create(text)`
7. `todo-repository.ts` executes `INSERT INTO todos` via pg.Pool, returns `toDto(row)`
8. Response flows back: repository -> service -> route -> `201 { data: todo }`
9. `api-client.ts` parses response, returns `todo`
10. Store adds todo to `todos` array, clears `error`
11. `TodoList` re-renders with new todo

**Delete Todo (optimistic, error path):**
1. User clicks delete on `TodoItem`, confirms in `DeleteConfirmation`
2. Store removes todo from local `todos` array immediately (optimistic)
3. Store calls `apiClient.deleteTodo(id)`
4. API returns 404 (todo already deleted or does not exist)
5. `api-client.ts` throws `ApiError`
6. Store catches error, re-fetches full todo list to restore correct state, sets `error`
7. `ErrorMessage` renders the error

### Test Infrastructure

**Server test setup (`server/src/test/setup.ts`):**
- Configures test database connection pool
- Exports `getTestApp()` factory that returns configured Express app without calling `listen()`
- Provides transaction wrapping for test isolation (each test runs in a transaction that rolls back)
- Exports test database pool for direct assertions

**Client test setup (`client/src/test/setup.ts`):**
- Configures MSW (Mock Service Worker) handlers for API mocking
- Sets up test environment (jsdom)
- Provides render utilities with store context

**E2E infrastructure (`e2e/`):**
- `fixtures/` contains seed data for known database states
- `helpers/` contains setup/teardown utilities (database reset, API health check waits)
- `playwright.config.ts` configured for Docker Compose base URL

### Development Workflow Integration

**Local Development:**
- `docker compose up db` starts PostgreSQL only
- `cd server && npm run dev` starts Express with `tsx --watch`
- `cd client && npm run dev` starts Vite dev server with HMR
- Frontend proxies API requests to backend via Vite proxy config

**Full Stack (Docker):**
- `docker compose up` starts all three services (PostgreSQL, backend, frontend/nginx)
- Backend runs migrations on startup
- Frontend served via nginx with API proxy to backend

**CI Pipeline (`ci.yml`):**
1. Lint + typecheck (parallel, fast fail)
2. Server unit + integration tests (PostgreSQL service container)
3. Client unit tests
4. E2E tests (full Docker Compose stack)
5. Postman collection validation (Newman via `npm run test:api`)
6. Accessibility audit (axe)

## Architecture Validation Results

### Coherence Validation

**Decision Compatibility:** All technology choices verified compatible. TypeScript strict + React + Vite + Tailwind v4, Express 5 + pg + Zod + node-pg-migrate, Vitest + Playwright + MSW + Newman, Docker multi-stage builds with Node 22 Alpine, PostgreSQL 17. No contradictory decisions found.

**Pattern Consistency:** All implementation patterns align with technology decisions. Naming conventions match driver/framework conventions. Backend layer chain aligns with Express middleware architecture. Test co-location works with Vitest defaults. MSW intercepts at network level matching Fetch API client.

**Structure Alignment:** Project structure directly supports all patterns and boundaries. Each backend layer has its own directory. Test files co-located per pattern. Separate client/server with Docker Compose as integration point.

### Requirements Coverage Validation

**Functional Requirements: 34/34 covered**

| FR Range | Capability | Architectural Support |
|----------|-----------|----------------------|
| FR1-6 | Task Management CRUD | Routes, Services, Repositories, DeleteConfirmation component |
| FR7-11 | Task Presentation | TodoItem, EmptyState, LoadingSpinner, ErrorMessage + Zustand state |
| FR12-14 | Data Persistence | PostgreSQL, UUID gen_random_uuid(), TIMESTAMP DEFAULT now() |
| FR15-18 | API Interface | Express routes, openapi.yaml, swagger-ui-express at /api/docs, Postman collection |
| FR19-23 | Accessibility | Component-level ARIA, focus management, prefers-reduced-motion |
| FR24-26 | Deployment and Operations | docker-compose.yml, .env.example, Zod validation middleware |
| FR27-31 | Quality Assurance | Co-located tests, e2e/, postman/, ci.yml with all layers |
| FR32-34 | Developer Extensibility | Middleware chain, docs/adr/, migrations/ with node-pg-migrate |

**Non-Functional Requirements: 26/26 covered**

| NFR Category | Architectural Support |
|-------------|----------------------|
| Performance (NFR1-6) | Optimistic UI, Vite build, pg.Pool connection reuse |
| Security (NFR7-10) | Zod validation, helmet, parameterized queries, auth-ready middleware slot |
| Accessibility (NFR11-15) | axe CI checks, component patterns, ARIA live regions, colour contrast |
| Reliability (NFR16-18) | Error handling patterns (backend + frontend), PostgreSQL persistence, ApiError state |
| Maintainability (NFR19-22) | TypeScript strict, ESLint CI, ADRs, README structure |
| Testability (NFR23-26) | Three test layers, CI gating, transaction rollback isolation |

### Implementation Readiness Validation

**Decision Completeness:** All critical decisions documented with technology choices and verified versions. No placeholder or deferred critical decisions remain.

**Structure Completeness:** Every file and directory specifically named. FR-to-file mapping is explicit. No ambiguity about where any capability lives.

**Pattern Completeness:** Naming, structure, format, state, error handling, testing, and process patterns all defined with concrete examples. Refined through two Party Mode reviews.

### Gap Analysis Results

**Critical Gaps:** None.

**Minor Gaps Resolved:**

1. **Database migration on startup:** `server/src/index.ts` calls `runMigrations()` before `app.listen()`. If migration fails, process exits with error code so Docker restarts it.

2. **Docker Compose networking:** Services named `db` (PostgreSQL on port 5432), `server` (Express on port 3000), `client` (nginx on port 80). Server connects to `db:5432`. Client proxies `/api` to `server:3000`.

3. **Health check endpoint coverage:** Add `health-routes.test.ts` verifying 200 response with `{ status: "ok" }`.

4. **Swagger UI mount point:** Mounted at `/api/docs` in `app.ts`, serving the `openapi.yaml` spec.

### Architecture Completeness Checklist

**Requirements Analysis:**
- [x] Project context thoroughly analysed (34 FRs, 26 NFRs extracted)
- [x] Scale and complexity assessed (low complexity, 8 components)
- [x] Technical constraints identified (TypeScript, Docker, WCAG 2.1 AA)
- [x] Cross-cutting concerns mapped (error handling, validation, accessibility, env config, type safety)

**Architectural Decisions:**
- [x] Critical decisions documented with verified versions
- [x] Technology stack fully specified (14 core decisions across 5 categories)
- [x] Integration patterns defined (API boundary, layer boundaries, data boundary)
- [x] Performance considerations addressed (optimistic UI, connection pooling, bundle targets)

**Implementation Patterns:**
- [x] Naming conventions established (database, API, code)
- [x] Structure patterns defined (test location, backend call chain, import order, repository mapping)
- [x] Format patterns specified (API responses, HTTP status codes, data formats)
- [x] State and error handling patterns documented
- [x] Testing patterns defined (naming, mocking with vi.mock/MSW, factories, transaction rollback)

**Project Structure:**
- [x] Complete directory structure defined (every file named)
- [x] Component boundaries established (backend layers, frontend layers)
- [x] Integration points mapped (HTTP boundary, data boundary)
- [x] Requirements-to-structure mapping complete (all 34 FRs mapped to files)

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High -- all FRs and NFRs have explicit architectural support, patterns are comprehensive (refined through two Party Mode sessions), and the project structure is specific enough for AI agents to implement without ambiguity.

**Key Strengths:**
- Every decision has documented rationale (feeds directly into ADRs)
- Layer boundaries are enforceable (import restrictions, test patterns)
- Auth-ready seams are architecturally proven (Journey 3 validates the extension path)
- Three test layers with clear infrastructure (co-location, MSW, transaction rollback, Newman)

**Areas for Future Enhancement (V2+):**
- WebSocket support if real-time features are added
- Horizontal scaling via container orchestration if needed
- API versioning strategy when V2 auth changes the contract
- Caching layer if data volume grows

### Implementation Handoff

**AI Agent Guidelines:**
- Follow all architectural decisions exactly as documented
- Use implementation patterns consistently across all components
- Respect project structure and boundaries (especially layer call chain)
- Use the naming conventions, error formats, and test patterns without deviation
- Refer to this document for all architectural questions

**First Implementation Priority:**
1. Scaffold project structure (client via Vite template, server manually)
2. Docker Compose with PostgreSQL
3. Database migration for todos table
4. Express API with layered architecture
5. OpenAPI spec and Swagger UI
6. React frontend with Zustand and accessibility
7. Test infrastructure across all three layers
8. CI pipeline
9. README and ADRs
