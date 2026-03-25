---
stepsCompleted: ['step-01-validate-prerequisites', 'step-02-design-epics', 'step-03-create-stories', 'step-04-final-validation']
status: 'complete'
completedAt: '2026-03-24'
inputDocuments:
  - prd.md
  - architecture.md
workflowType: 'epics-and-stories'
partyModeReviews: ['epic-structure', 'story-quality']
---

# bmad-todo-app - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for bmad-todo-app, decomposing the requirements from the PRD and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

- FR1: User can create a new todo by providing a text description
- FR2: User can view all existing todos upon opening the application
- FR3: User can mark a todo as complete
- FR4: User can mark a completed todo as incomplete (toggle)
- FR5: User can delete a todo
- FR6: User can confirm or cancel a delete action before it executes
- FR7: User can distinguish completed todos from active todos at a glance
- FR8: User can see when each todo was created
- FR9: User can see an informative empty state when no todos exist
- FR10: User can see loading feedback while data is being retrieved
- FR11: User can see meaningful error feedback when an operation fails
- FR12: System persists all todo data across browser sessions
- FR13: System assigns a unique identifier to each todo upon creation
- FR14: System records creation timestamp automatically for each todo
- FR15: System exposes REST API endpoints for all todo CRUD operations
- FR16: System provides machine-readable API specification (OpenAPI)
- FR17: System provides interactive API documentation (Swagger UI)
- FR18: System provides importable API test collection (Postman)
- FR19: User can perform all core actions (create, complete, delete) using only a keyboard
- FR20: User can navigate the application with a screen reader
- FR21: System provides visible focus indicators during keyboard navigation
- FR22: System announces dynamic content changes to assistive technology
- FR23: System respects user motion preferences for animations
- FR24: Operator can start the entire application stack with a single command
- FR25: Operator can configure application settings via environment variables
- FR26: System validates data integrity across all API requests
- FR27: System includes unit tests for business logic
- FR28: System includes integration tests for API endpoints
- FR29: System includes end-to-end tests for critical user flows
- FR30: System includes automated accessibility checks in CI pipeline
- FR31: System runs all quality checks on every code push via CI
- FR32: Developer can add authentication without modifying existing business logic
- FR33: Developer can understand architectural decisions via documented ADRs
- FR34: Developer can run database migrations via documented tooling

### NonFunctional Requirements

- NFR1: API CRUD endpoints respond within 200ms at p95 under normal load
- NFR2: UI provides visual feedback within 100ms of user action via optimistic updates
- NFR3: First Contentful Paint under 1.5 seconds on local Docker deployment
- NFR4: Time to Interactive under 2.0 seconds on local Docker deployment
- NFR5: Largest Contentful Paint under 2.5 seconds on local Docker deployment
- NFR6: Production JavaScript bundle size under 150KB gzipped
- NFR7: All API inputs validated and sanitised before processing
- NFR8: API returns appropriate HTTP status codes without leaking internal implementation details
- NFR9: Database queries use parameterised statements exclusively (no string concatenation)
- NFR10: Architecture supports addition of authentication middleware without structural changes
- NFR11: Zero critical or serious axe-core violations in automated CI checks
- NFR12: All interactive elements reachable and operable via keyboard alone
- NFR13: Minimum 4.5:1 colour contrast ratio for normal text, 3:1 for large text
- NFR14: All animations respect prefers-reduced-motion media query
- NFR15: Screen reader can announce all status changes via ARIA live regions
- NFR16: Application recovers gracefully from API failures without data loss
- NFR17: Todo data persists across browser refreshes and application restarts
- NFR18: Application handles network interruptions with user-visible error messaging
- NFR19: TypeScript strict mode enabled with zero type errors across entire codebase
- NFR20: ESLint and Prettier enforced in CI with zero violations on every push
- NFR21: All architectural decisions documented in ADRs with rationale
- NFR22: README provides complete setup-to-running instructions verified against a clean environment
- NFR23: Unit test coverage for all service and repository business logic
- NFR24: Integration tests cover all API endpoints including success and error scenarios
- NFR25: E2E tests cover all critical user journeys (create, complete, delete)
- NFR26: All test layers execute in CI on every push with pass/fail gating

### Additional Requirements

- Starter template: Vite React TS template (frontend in client/) + manual Express scaffold (backend in server/) as independent directories
- Docker Compose with PostgreSQL 17, Node 22 LTS, multi-stage builds
- Database: pg driver with parameterized queries, node-pg-migrate for migrations, Zod for validation
- API: Spec-first OpenAPI 3.0 YAML, swagger-ui-express mounted at /api/docs
- Backend layers: routes -> services -> repositories with toDto()/toRow() mapping at repository boundary
- Frontend: Zustand store (useTodoStore), native Fetch API client, MSW for test mocking
- CI: GitHub Actions single workflow with parallel lint+typecheck, then sequential test jobs
- Test infrastructure: co-located test files, vi.mock() for backend, MSW for frontend, test factories in test-utils.ts, transaction rollback for integration tests
- Implementation sequence: Docker/DB -> API -> Frontend -> Tests -> CI -> README/ADRs
- Security middleware: helmet, cors, express-rate-limit
- Error format: structured JSON { error: { code, message, details } }
- Logging: structured JSON to stdout via server/src/utils/logger.ts

### UX Design Requirements

No UX Design document available. UI requirements derived from PRD user journeys and accessibility requirements (FR19-23, NFR11-15).

### FR Coverage Map

| FR | Epic | Story | Description |
|----|------|-------|-------------|
| FR1 | Epic 2 | 2.3 | Create todo |
| FR2 | Epic 2 | 2.3 | View all todos |
| FR3 | Epic 2 | 2.4 | Mark todo complete |
| FR4 | Epic 2 | 2.4 | Toggle todo incomplete |
| FR5 | Epic 2 | 2.4 | Delete todo |
| FR6 | Epic 2 | 2.4 | Delete confirmation |
| FR7 | Epic 2 | 2.4 | Visual completed/active distinction |
| FR8 | Epic 2 | 2.3 | Creation timestamp visible |
| FR9 | Epic 2 | 2.5 | Empty state |
| FR10 | Epic 2 | 2.5 | Loading state |
| FR11 | Epic 2 | 2.5 | Error state |
| FR12 | Epic 1 | 1.1 | Cross-session persistence |
| FR13 | Epic 1 | 1.2 | Unique todo IDs |
| FR14 | Epic 1 | 1.2 | Auto creation timestamp |
| FR15 | Epic 1 | 1.2, 1.3 | REST API endpoints |
| FR16 | Epic 3 | 3.1 | OpenAPI specification |
| FR17 | Epic 3 | 3.1 | Swagger UI |
| FR18 | Epic 3 | 3.2 | Postman collection |
| FR19 | Epic 2 | 2.6 | Keyboard navigation |
| FR20 | Epic 2 | 2.6 | Screen reader support |
| FR21 | Epic 2 | 2.6 | Focus indicators |
| FR22 | Epic 2 | 2.6 | ARIA announcements |
| FR23 | Epic 2 | 2.6 | Motion preferences |
| FR24 | Epic 1 | 1.1 | Single command deployment |
| FR25 | Epic 1 | 1.1 | Environment configuration |
| FR26 | Epic 1 | 1.4 | Data validation |
| FR27 | Epic 3 | 3.3 | Unit tests |
| FR28 | Epic 3 | 3.3 | Integration tests |
| FR29 | Epic 3 | 3.5 | E2E tests |
| FR30 | Epic 3 | 3.6 | Accessibility CI checks |
| FR31 | Epic 3 | 3.6 | CI quality gating |
| FR32 | Epic 4 | 4.3 | Auth-ready extensibility |
| FR33 | Epic 4 | 4.1 | ADRs with rationale |
| FR34 | Epic 4 | 4.3 | Migration tooling documented |

## Epic List

### Epic 1: Backend API and Data Persistence
After this epic, a developer can run `docker compose up` and interact with a fully functional REST API. Todos can be created, read, updated, and deleted via HTTP. Data persists in PostgreSQL across restarts. Health check endpoint confirms system status.
**FRs covered:** FR12, FR13, FR14, FR15, FR24, FR25, FR26

### Epic 2: Frontend Application and Accessible UI
After this epic, a user can manage todos through a responsive, accessible browser interface. All CRUD operations work with immediate visual feedback via optimistic updates. Keyboard navigation, screen reader support, focus management, and all UI states (empty, loading, error) are handled. Delete confirmation prevents accidental data loss.
**FRs covered:** FR1, FR2, FR3, FR4, FR5, FR6, FR7, FR8, FR9, FR10, FR11, FR19, FR20, FR21, FR22, FR23

### Epic 3: Quality Assurance and API Documentation
After this epic, the API is documented via OpenAPI spec with Swagger UI and a Postman collection. All three test layers (unit, integration, E2E) pass. Automated accessibility checks run in CI. GitHub Actions enforces quality on every push.
**FRs covered:** FR16, FR17, FR18, FR27, FR28, FR29, FR30, FR31

### Epic 4: Portfolio Readiness
After this epic, the repository is a complete portfolio piece. README is structured as a reviewer landing page. Architecture Decision Records explain every technology choice with rationale. Migration tooling is documented. Auth-ready extensibility is explicitly called out.
**FRs covered:** FR32, FR33, FR34

---

## Stories

---

## Epic 1: Backend API and Data Persistence

### Story 1.1: Project Setup, Database, and Express Scaffold

As an **operator**,
I want the entire application stack to start with a single command and the Express server to respond on a health endpoint,
So that I can confirm the infrastructure and API foundation are working before building features.

**FRs:** FR12, FR24, FR25

**Acceptance Criteria:**

**Given** the repository is freshly cloned
**When** the operator runs `docker compose up`
**Then** three containers start: PostgreSQL 17, backend (Node 22 LTS), and the frontend placeholder
**And** PostgreSQL accepts connections on the configured port
**And** the backend container waits for PostgreSQL readiness before starting

**Given** the Docker stack is running
**When** the operator sends `GET /api/health`
**Then** the server responds with `200 OK` and a JSON body containing `{ status: "ok" }`

**Given** the project root
**When** inspecting the directory structure
**Then** `server/` contains the Express 5.x scaffold with TypeScript strict mode
**And** `client/` contains the Vite React TS starter
**And** each directory has its own `package.json` and can install dependencies independently

**Given** the backend starts
**When** the initial migration runs
**Then** a `todos` table is created with columns: `id` (UUID, PK, default gen_random_uuid()), `title` (VARCHAR(255), NOT NULL), `completed` (BOOLEAN, default false), `created_at` (TIMESTAMPTZ, default now()), `updated_at` (TIMESTAMPTZ, default now())
**And** `node-pg-migrate` records the migration version

**Given** environment configuration
**When** the operator inspects `docker-compose.yml` and `.env.example`
**Then** database host, port, name, user, and password are configurable via environment variables
**And** the backend port is configurable
**And** `.env.example` documents all required variables with sensible defaults

**Technical Notes:**
- Multi-stage Docker builds for both client and server
- `node-pg-migrate` for migration management
- Express 5.x with TypeScript, strict mode enabled
- Backend layering scaffold: `routes/`, `services/`, `repositories/`, `middleware/`

---

### Story 1.2: Create and List Todo API Endpoints

As a **developer**,
I want API endpoints to create a new todo and list all todos,
So that the frontend can persist and retrieve todo data.

**FRs:** FR13, FR14, FR15

**Acceptance Criteria:**

**Given** the API is running
**When** a client sends `POST /api/todos` with body `{ "title": "Buy groceries" }`
**Then** the server responds with `201 Created`
**And** the response body contains a todo object with a UUID `id`, the given `title`, `completed: false`, and ISO 8601 `createdAt` and `updatedAt` timestamps
**And** the todo is persisted in the database

**Given** todos exist in the database
**When** a client sends `GET /api/todos`
**Then** the server responds with `200 OK` and an array of todo DTOs
**And** each DTO contains `id`, `title`, `completed`, `createdAt`, `updatedAt`
**And** todos are ordered by `created_at` descending (newest first)

**Given** no todos exist in the database
**When** a client sends `GET /api/todos`
**Then** the server responds with `200 OK` and an empty array `[]`

**Given** the repository layer
**When** data crosses the repository boundary
**Then** `toDto()` maps snake_case DB columns to camelCase API fields
**And** `toRow()` maps camelCase input to snake_case DB columns
**And** all queries use parameterised statements via the `pg` driver

**Technical Notes:**
- Repository pattern with explicit `toDto()`/`toRow()` mapping
- Service layer orchestrates between route handlers and repositories
- Zod schema validates `POST` request body (title: string, 1-255 chars)

---

### Story 1.3: Update and Delete Todo API Endpoints

As a **developer**,
I want API endpoints to update a todo's completion status and delete a todo,
So that the frontend can support toggling and removing tasks.

**FRs:** FR15

**Acceptance Criteria:**

**Given** a todo with `id: abc-123` exists
**When** a client sends `PATCH /api/todos/abc-123` with body `{ "completed": true }`
**Then** the server responds with `200 OK` and the updated todo DTO
**And** `completed` is `true` and `updatedAt` reflects the current time

**Given** a todo with `id: abc-123` exists and is completed
**When** a client sends `PATCH /api/todos/abc-123` with body `{ "completed": false }`
**Then** the server responds with `200 OK` and the updated todo DTO with `completed: false`

**Given** a todo with `id: abc-123` exists
**When** a client sends `DELETE /api/todos/abc-123`
**Then** the server responds with `204 No Content`
**And** the todo no longer appears in `GET /api/todos`

**Given** no todo with `id: nonexistent` exists
**When** a client sends `PATCH /api/todos/nonexistent` or `DELETE /api/todos/nonexistent`
**Then** the server responds with `404 Not Found` and a structured error response

**Technical Notes:**
- Zod schema validates PATCH body (completed: boolean, optional title: string 1-255 chars)
- UUID format validation on path parameter
- Same repository/service pattern as Story 1.2

---

### Story 1.4: API Error Handling and Security Middleware

As a **developer**,
I want consistent structured error responses and security hardening across all API endpoints,
So that the API is predictable for consumers and resistant to common vulnerabilities.

**FRs:** FR26

**Acceptance Criteria:**

**Given** any API request with invalid input
**When** Zod validation fails
**Then** the server responds with `400 Bad Request` and body `{ "error": { "code": "VALIDATION_ERROR", "message": "<human-readable>", "details": [<field-level errors>] } }`

**Given** any API request for a non-existent resource
**When** the resource is not found
**Then** the server responds with `404 Not Found` and body `{ "error": { "code": "NOT_FOUND", "message": "<human-readable>" } }`

**Given** an unhandled exception occurs in any route
**When** the global error handler catches it
**Then** the server responds with `500 Internal Server Error` and body `{ "error": { "code": "INTERNAL_ERROR", "message": "An unexpected error occurred" } }`
**And** the actual error details are logged server-side but NOT exposed to the client

**Given** the server is running
**When** any request is received
**Then** Helmet security headers are applied
**And** CORS is configured to allow the frontend origin
**And** express-rate-limit is applied to API routes

**Given** the structured logger
**When** any request completes or errors
**Then** structured JSON logs are written to stdout including method, path, status code, and duration

**Technical Notes:**
- Global Express error-handling middleware as the final middleware
- `server/src/middleware/error-handler.ts` with typed error classes
- `server/src/utils/logger.ts` for structured JSON logging
- helmet, cors, express-rate-limit configured in `server/src/app.ts`

---

**Epic 1 Summary:** 4 stories delivering a complete, secure REST API with PostgreSQL persistence, Docker orchestration, and structured error handling. After completion, all CRUD operations work via HTTP and data survives container restarts.

---

## Epic 2: Frontend Application and Accessible UI

### Story 2.1: React Application Shell with Tailwind and Docker Integration

As a **developer**,
I want a React application scaffolded with Vite, TypeScript, and Tailwind CSS v4, served through Docker,
So that I have a working frontend foundation connected to the backend.

**Acceptance Criteria:**

**Given** the Docker stack is running
**When** a user navigates to the frontend URL
**Then** the React application loads and displays a page shell (header with app title, main content area)
**And** Tailwind CSS v4 styles are applied

**Given** the Vite development server
**When** API requests are made from the frontend
**Then** requests to `/api/*` are proxied to the backend container
**And** no CORS issues occur during development

**Given** the `client/` directory
**When** inspecting the configuration
**Then** TypeScript strict mode is enabled
**And** ESLint and Prettier are configured
**And** the Vite config includes the proxy configuration for `/api`

**Technical Notes:**
- Vite React TS starter with Tailwind CSS v4 (new CSS-first configuration)
- Docker multi-stage build: dev stage with hot reload, prod stage with nginx
- Proxy config in `vite.config.ts` for development API access

---

### Story 2.2: Todo State Management and API Client

As a **developer**,
I want a Zustand store managing todo state with an API client using native Fetch,
So that the UI has a reliable data layer with optimistic updates.

**Acceptance Criteria:**

**Given** the application loads
**When** the `useTodoStore` hook initialises
**Then** it fetches all todos from `GET /api/todos` and populates the store
**And** `isLoading` is `true` during the fetch and `false` after

**Given** the store has todos loaded
**When** `addTodo(title)` is called
**Then** an optimistic todo appears immediately in the store with a temporary ID
**And** a `POST /api/todos` request is sent
**And** on success, the temporary ID is replaced with the server-assigned UUID

**Given** an optimistic add is in progress
**When** the API request fails
**Then** the optimistic todo is removed from the store
**And** an error is set in the store's `error` state

**Given** the store has a todo
**When** `toggleTodo(id)` is called
**Then** the todo's `completed` state flips optimistically in the store
**And** a `PATCH /api/todos/:id` request is sent
**And** on failure, the `completed` state reverts

**Given** the store has a todo
**When** `deleteTodo(id)` is called
**Then** the todo is optimistically removed from the store
**And** a `DELETE /api/todos/:id` request is sent
**And** on failure, the todo is restored to the store

**Technical Notes:**
- `client/src/store/useTodoStore.ts` with Zustand
- `client/src/api/todoApi.ts` wrapping native Fetch with typed responses
- Optimistic update pattern: mutate store -> fire request -> revert on error
- MSW handlers prepared in `client/src/mocks/` for future test usage

---

### Story 2.3: Create and View Todo UI

As a **user (Sarah)**,
I want to type a task description and see it appear in my todo list with its creation time,
So that I can quickly capture tasks and see when I added them.

**FRs:** FR1, FR2, FR8

**Acceptance Criteria:**

**Given** the application is loaded with existing todos
**When** Sarah views the page
**Then** all todos are displayed in a list, ordered newest first
**And** each todo shows its title and creation timestamp

**Given** the creation timestamp
**When** it is displayed to the user
**Then** it shows as a human-readable relative time (e.g., "2 hours ago", "yesterday")
**And** the full ISO 8601 date/time is available via a `title` attribute on hover
**And** timestamps under 1 minute show as "just now"

**Given** the todo input area
**When** Sarah types "Buy groceries" and submits (Enter key or button click)
**Then** the new todo appears at the top of the list within 100ms (optimistic)
**And** the input field is cleared and retains focus for rapid entry
**And** the todo shows "just now" as its creation time

**Given** the input field
**When** Sarah submits an empty or whitespace-only value
**Then** the submission is prevented
**And** a brief validation message is shown

**Given** the input field
**When** Sarah types a title exceeding 255 characters
**Then** input is constrained to 255 characters
**And** a character count or limit indicator is visible

**Technical Notes:**
- `client/src/components/TodoInput.tsx` for the creation form
- `client/src/components/TodoList.tsx` and `TodoItem.tsx` for display
- Use a lightweight relative-time formatter (e.g., small utility or `Intl.RelativeTimeFormat`)

---

### Story 2.4: Complete, Uncomplete, and Delete Todo UI

As a **user (Sarah)**,
I want to check off completed tasks, uncheck them if needed, and delete tasks I no longer need,
So that my todo list accurately reflects my current work.

**FRs:** FR3, FR4, FR5, FR6, FR7

**Acceptance Criteria:**

**Given** an active (incomplete) todo
**When** Sarah clicks the checkbox or toggle
**Then** the todo visually transitions to a completed state (strikethrough text, muted colours)
**And** the state change is optimistic (immediate visual feedback)

**Given** a completed todo
**When** Sarah clicks the checkbox or toggle again
**Then** the todo reverts to active styling
**And** the state change is optimistic

**Given** a todo item
**When** Sarah clicks the delete button
**Then** a confirmation dialog or inline confirmation appears ("Delete this todo?")
**And** the todo is NOT deleted until Sarah confirms

**Given** the delete confirmation is shown
**When** Sarah confirms the deletion
**Then** the todo is removed from the list with a smooth transition
**And** the deletion is optimistic

**Given** the delete confirmation is shown
**When** Sarah cancels the deletion
**Then** the todo remains in the list unchanged
**And** focus returns to the todo item

**Given** a completed todo
**When** Sarah views the todo list
**Then** completed todos are visually distinct from active todos (strikethrough, muted/dimmed text, reduced opacity)
**And** the distinction meets WCAG 2.1 AA contrast requirements (not relying on colour alone)

**Technical Notes:**
- Completed state via CSS classes toggled by `completed` property
- Delete confirmation can be inline (expand/collapse) rather than a modal for better UX
- `prefers-reduced-motion` respected for transitions

---

### Story 2.5: Loading, Empty, and Error States

As a **user (Sarah)**,
I want clear visual feedback when data is loading, when I have no todos, and when something goes wrong,
So that I always understand what the application is doing.

**FRs:** FR9, FR10, FR11

**Acceptance Criteria:**

**Given** the application is loading todos for the first time
**When** the fetch is in progress
**Then** a loading skeleton or spinner is displayed in the todo list area
**And** the loading indicator is accessible (announced to screen readers via `aria-busy`)

**Given** the fetch completes with zero todos
**When** the empty list is displayed
**Then** an informative empty state is shown (illustration or icon + message like "No todos yet. Add one above!")
**And** the message directs attention to the input area

**Given** the API returns an error during initial load
**When** the error state is active
**Then** a user-friendly error message is displayed (not raw error text)
**And** a "Retry" button is available to attempt the fetch again

**Given** an individual operation fails (create, toggle, delete)
**When** the optimistic update is reverted
**Then** a toast or inline notification briefly explains the failure
**And** the notification auto-dismisses after a reasonable duration (5 seconds)
**And** the notification is announced to screen readers via an ARIA live region

**Technical Notes:**
- Loading skeleton preferred over spinner for perceived performance
- Error notifications as a toast system in `client/src/components/Toast.tsx`
- ARIA live region (`aria-live="polite"`) for dynamic announcements

---

### Story 2.6: Accessibility Audit and Refinement

As a **user (Sarah)**,
I want to use the entire application with a keyboard and screen reader,
So that the application is usable regardless of how I interact with it.

**FRs:** FR19, FR20, FR21, FR22, FR23

**Acceptance Criteria:**

**Given** the application is loaded
**When** Sarah navigates using only the Tab key
**Then** all interactive elements (input, buttons, checkboxes) are reachable in a logical order
**And** the current focus is indicated with a visible focus ring that meets 3:1 contrast ratio

**Given** a screen reader is active
**When** the todo list loads or updates
**Then** the list count is announced (e.g., "Todo list, 5 items")
**And** adding a todo announces "Todo added" via `aria-live` region
**And** completing a todo announces the state change
**And** deleting a todo announces "Todo deleted"

**Given** the delete confirmation is open
**When** navigating with keyboard
**Then** focus is trapped within the confirmation UI
**And** Escape key dismisses the confirmation and returns focus to the triggering element

**Given** the user's system has `prefers-reduced-motion: reduce` enabled
**When** any transition or animation would play
**Then** the animation is suppressed or replaced with an instant state change

**Given** all text in the application
**When** measured against WCAG 2.1 AA contrast requirements
**Then** normal text meets 4.5:1 contrast ratio
**And** large text meets 3:1 contrast ratio
**And** interactive element boundaries meet 3:1 contrast ratio against adjacent colours

**Given** running `axe-core` against the application
**When** all pages and states are tested
**Then** zero critical or serious violations are reported

**Technical Notes:**
- Manual keyboard walkthrough as part of story completion
- `axe-core` integrated into dev tooling (e.g., browser extension or vitest-axe)
- Focus management utilities in `client/src/utils/focus.ts`
- Semantic HTML: `<main>`, `<section>`, `<ul>` for lists, `<button>` for actions

---

**Epic 2 Summary:** 6 stories delivering a complete, accessible, responsive frontend. After completion, Sarah can manage her todos entirely through the browser with full keyboard and screen reader support.

---

## Epic 3: Quality Assurance and API Documentation

### Story 3.1: OpenAPI Specification and Swagger UI

As a **developer (Marcus)**,
I want a machine-readable API specification with interactive documentation,
So that I can explore the API without reading source code.

**FRs:** FR16, FR17

**Acceptance Criteria:**

**Given** the API specification
**When** inspecting `server/src/openapi.yaml`
**Then** it is a valid OpenAPI 3.0 specification
**And** it documents all endpoints: `GET /api/todos`, `POST /api/todos`, `PATCH /api/todos/:id`, `DELETE /api/todos/:id`, `GET /api/health`
**And** request/response schemas match the Zod validation schemas and DTO types

**Given** the Docker stack is running
**When** a user navigates to `/api/docs`
**Then** Swagger UI loads and displays the interactive API documentation
**And** all endpoints are explorable with "Try it out" functionality

**Given** the OpenAPI spec
**When** validated with an OpenAPI linter
**Then** zero warnings or errors are reported

**Technical Notes:**
- Spec-first approach: `openapi.yaml` is the source of truth
- `swagger-ui-express` middleware mounted at `/api/docs`
- Spec kept in sync with Zod schemas manually (documented in ADR)

---

### Story 3.2: Postman Collection and API Test Suite

As a **developer (Marcus)**,
I want an importable Postman collection covering all API scenarios,
So that I can quickly verify API behaviour without writing custom requests.

**FRs:** FR18

**Acceptance Criteria:**

**Given** the Postman collection file at `server/postman/bmad-todo-app.postman_collection.json`
**When** imported into Postman
**Then** it contains organised folders for each resource (Todos, Health)
**And** each endpoint has at least one success scenario and one error scenario
**And** collection variables are used for `baseUrl` (defaulting to `http://localhost:3000`)

**Given** the collection
**When** run against the live API via Newman
**Then** all requests execute successfully with appropriate status code assertions
**And** response body structure is validated against expected schemas

**Given** the collection's test scripts
**When** reviewing the assertions
**Then** they validate status codes, response body structure, and key field types
**And** they use collection variables for dynamic data (e.g., created todo ID reused in update/delete)

**Technical Notes:**
- Postman collection v2.1 format
- Newman (`newman` npm package) as a dev dependency in `server/` for CI execution
- Environment file for Newman: `server/postman/local.postman_environment.json`

---

### Story 3.3: Backend Unit and Integration Tests

As a **developer**,
I want comprehensive unit tests for business logic and integration tests for API endpoints,
So that backend behaviour is verified and regressions are caught.

**FRs:** FR27, FR28

**Acceptance Criteria:**

**Given** the service layer (`todoService`)
**When** unit tests run
**Then** all service methods are tested with mocked repository dependencies (`vi.mock()`)
**And** tests cover: create (valid input), create (invalid input), list (with results), list (empty), toggle (exists), toggle (not found), delete (exists), delete (not found)

**Given** the repository layer
**When** unit tests run
**Then** `toDto()` correctly maps snake_case columns to camelCase fields
**And** `toRow()` correctly maps camelCase fields to snake_case columns
**And** edge cases (null fields, missing optional fields) are handled

**Given** the API endpoints
**When** integration tests run against a real PostgreSQL database
**Then** each endpoint is tested for success and error scenarios
**And** tests use transaction rollback to isolate test data (BEGIN/ROLLBACK per test)
**And** no test data leaks between test runs

**Given** the test suite
**When** `npm test` runs in the `server/` directory
**Then** all unit and integration tests pass
**And** test files are co-located with source files (e.g., `todoService.test.ts` next to `todoService.ts`)

**Technical Notes:**
- Vitest as test runner
- `vi.mock()` for unit test dependency isolation
- Test database using same Docker PostgreSQL with separate test schema or transaction rollback
- Test factories in `server/src/test-utils.ts` for creating test data

---

### Story 3.4: Frontend Unit Tests with MSW

As a **developer**,
I want unit tests for the Zustand store, API client, and React components,
So that frontend behaviour is verified independently of the backend.

**Acceptance Criteria:**

**Given** the `useTodoStore`
**When** unit tests run with MSW intercepting API calls
**Then** store initialisation (fetch todos) is tested
**And** optimistic add, toggle, and delete are tested for both success and failure paths
**And** error state management is tested

**Given** the `todoApi` client
**When** unit tests run with MSW handlers
**Then** each API method is tested for success response parsing
**And** error responses (400, 404, 500) are tested for correct error propagation

**Given** React components (`TodoInput`, `TodoItem`, `TodoList`)
**When** rendered in test environment
**Then** `TodoInput` tests: submit with valid text, prevent empty submit, character limit
**And** `TodoItem` tests: display title, show completed styling, toggle click, delete click
**And** `TodoList` tests: render list of items, empty state, loading state

**Given** the test suite
**When** `npm test` runs in the `client/` directory
**Then** all frontend unit tests pass
**And** test files are co-located with source files

**Technical Notes:**
- Vitest + @testing-library/react
- MSW configured in `client/src/mocks/handlers.ts` and `client/src/mocks/server.ts`
- `vitest.setup.ts` starts MSW before all tests

---

### Story 3.5: End-to-End Tests with Playwright

As a **developer**,
I want E2E tests covering critical user journeys and automated accessibility checks,
So that the full application is verified from the user's perspective.

**FRs:** FR29, FR30

**Acceptance Criteria:**

**Given** the Docker stack is running
**When** Playwright E2E tests execute
**Then** the "Create Todo" journey passes: type title -> submit -> verify todo appears in list
**And** the "Complete Todo" journey passes: create todo -> toggle complete -> verify visual change -> toggle back
**And** the "Delete Todo" journey passes: create todo -> click delete -> confirm -> verify removal

**Given** each E2E test page
**When** `axe-core` accessibility checks run after each major interaction
**Then** zero critical or serious violations are reported
**And** violations are logged with element selector and rule ID for debugging

**Given** the Playwright configuration
**When** tests execute
**Then** they run against the Docker-hosted application (not a dev server)
**And** tests use a clean database state (seeded or reset before each test)

**Technical Notes:**
- Playwright configured in `e2e/playwright.config.ts`
- `@axe-core/playwright` for accessibility assertions
- Test isolation via API-driven database reset before each test
- Tests in `e2e/tests/` directory at project root

---

### Story 3.6: GitHub Actions CI Pipeline

As a **developer**,
I want a CI pipeline that runs all quality checks on every push,
So that code quality and test coverage are enforced automatically.

**FRs:** FR31

**Acceptance Criteria:**

**Given** a push to any branch
**When** the GitHub Actions workflow triggers
**Then** it runs ESLint and TypeScript type-checking in parallel for both `client/` and `server/`
**And** all linting and type checks must pass before test jobs start

**Given** lint and type checks pass
**When** test jobs execute
**Then** backend unit and integration tests run against a PostgreSQL service container
**And** frontend unit tests run with MSW
**And** Newman runs the Postman collection against a Docker Compose stack
**And** Playwright E2E tests run against a Docker Compose stack

**Given** all test jobs complete
**When** reviewing the workflow results
**Then** each job reports pass/fail independently
**And** the overall workflow fails if any single job fails
**And** test artifacts (Playwright reports, Newman output) are uploaded for debugging

**Given** the workflow file at `.github/workflows/ci.yml`
**When** inspected
**Then** it uses GitHub Actions service containers for PostgreSQL
**And** it caches `node_modules` for both `client/` and `server/`
**And** it defines clear job dependencies: lint -> test -> e2e

**Technical Notes:**
- Single workflow file: `.github/workflows/ci.yml`
- PostgreSQL service container for integration tests
- Docker Compose for E2E and Newman tests (full stack needed)
- Parallel lint jobs, sequential test stages
- Artifact uploads for Playwright HTML reports

---

**Epic 3 Summary:** 6 stories delivering complete API documentation, three test layers, and a CI pipeline. After completion, every push triggers automated quality checks and Marcus can explore the API through Swagger UI and Postman.

---

## Epic 4: Portfolio Readiness

### Story 4.1: Architecture Decision Records

As a **developer (Marcus)**,
I want clear documentation of every architectural decision and its rationale,
So that I can evaluate the engineering thinking behind the project.

**FRs:** FR33

**Acceptance Criteria:**

**Given** the `docs/adr/` directory
**When** reviewing the ADRs
**Then** the following ADRs exist:
  - `001-monorepo-structure.md`: Why client/ + server/ in one repo with independent package.json
  - `002-database-choice.md`: Why PostgreSQL with pg driver (not ORM), node-pg-migrate, Zod validation
  - `003-api-design.md`: Why spec-first OpenAPI, REST conventions, structured error format
  - `004-frontend-architecture.md`: Why Zustand (not Redux), native Fetch (not Axios), optimistic updates
  - `005-testing-strategy.md`: Why three test layers, co-located tests, MSW, transaction rollback
  - `006-auth-ready-without-auth.md`: How V1 architecture enables V2 auth without rewrites

**Given** any ADR
**When** reading its content
**Then** it follows the format: Title, Status, Context, Decision, Consequences
**And** it explains alternatives considered and why they were rejected
**And** it references specific NFRs or architectural principles where applicable

**Technical Notes:**
- ADR template based on Michael Nygard's lightweight format
- Cross-reference architecture.md decisions into ADR details
- Each ADR is self-contained and readable independently

---

### Story 4.2: README as Reviewer Landing Page

As a **developer (Marcus)**,
I want a README that serves as a portfolio landing page, guiding me from setup to architecture in under 5 minutes,
So that I can evaluate the project quickly and efficiently.

**Acceptance Criteria:**

**Given** a reviewer opens the repository
**When** reading the README
**Then** it includes:
  - A concise project description (what it is, what it demonstrates)
  - A technology stack summary with version numbers
  - A "Quick Start" section: clone, `docker compose up`, open browser (3 commands max)
  - A screenshot or GIF showing the running application
  - An architecture overview with a simple diagram (ASCII or Mermaid)
  - Links to: API docs (`/api/docs`), ADRs (`docs/adr/`), test commands
  - A "What I'd Do Differently" or "Future Improvements" section demonstrating self-awareness

**Given** the Quick Start instructions
**When** followed on a clean machine with Docker installed
**Then** the application is running within 2 minutes
**And** no additional tools or global installations are required beyond Docker

**Given** the README
**When** measuring its length
**Then** it is scannable in under 5 minutes
**And** it uses clear headings, bullet points, and visual hierarchy

**Technical Notes:**
- Mermaid diagram for architecture overview (renders natively on GitHub)
- Badge row at top: CI status, Node version, TypeScript, License
- Verified against a clean Docker environment before finalising

---

### Story 4.3: Auth-Ready Architecture and Migration Documentation

As a **developer**,
I want documentation explaining how to extend the system with authentication and run migrations,
So that I can confidently build V2 features without rewriting V1 code.

**FRs:** FR32, FR34

**Acceptance Criteria:**

**Given** the auth-ready ADR (`006-auth-ready-without-auth.md`) exists
**When** a developer reads it
**Then** it explains the specific middleware slot for auth insertion
**And** it describes how the repository layer supports user-scoping via parameter
**And** it documents that services are isolated from auth logic
**And** it provides a concrete outline of steps to add JWT auth in V2

**Given** the migration tooling is set up
**When** a developer reads the README or migration documentation
**Then** they can create a new migration via a documented npm script
**And** they can run and roll back migrations via documented commands
**And** the migration workflow is clear: create -> test -> apply -> verify

**Technical Notes:**
- Auth-ready patterns: middleware slot in Express chain, optional `userId` parameter in repository methods
- Migration commands documented in both README and `server/README.md`
- Example migration shown for adding a `user_id` column to demonstrate extensibility

---

**Epic 4 Summary:** 3 stories covering 6 ADRs, a reviewer-optimised README, and extensibility documentation. After completion, Marcus bookmarks the repo and sends it to his tech lead.

---

## Final Summary

| Epic | Stories | FRs |
|------|---------|-----|
| 1: Backend API and Data Persistence | 4 | FR12-15, FR24-26 |
| 2: Frontend Application and Accessible UI | 6 | FR1-11, FR19-23 |
| 3: Quality Assurance and API Documentation | 6 | FR16-18, FR27-31 |
| 4: Portfolio Readiness | 3 | FR32-34 |

**Total: 19 stories across 4 epics. All 34 FRs covered. Zero gaps.**

### Party Mode Refinements Applied

1. **Stories 1.1 + 1.2 merged** into Story 1.1 (Project Setup, Database, and Express Scaffold) - reduces context-switching between Docker infrastructure and Express scaffold since they share configuration
2. **Story 3.5 split** into Story 3.5 (E2E Tests) and Story 3.6 (CI Pipeline) - acknowledges CI pipeline complexity as a distinct deliverable
3. **Story 2.3** - Added explicit timestamp display format acceptance criteria (relative time with ISO hover)
4. **Story 3.2** - Added Newman as explicit dev dependency for CI execution
