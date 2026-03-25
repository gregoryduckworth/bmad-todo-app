---
title: "Product Brief Distillate: bmad-todo-app"
type: llm-distillate
source: "product-brief-bmad-todo-app.md"
created: "2026-03-24"
purpose: "Token-efficient context for downstream PRD creation and architecture work"
---

# Product Brief Distillate: bmad-todo-app

## Rejected Ideas

- **Redux for state management** -- Rejected in favour of Zustand. Redux is oversized for a single-entity CRUD app. Lighter state managers preferred for small apps. Would read as ceremony without payoff.
- **Quantum by NearForm** -- Initially selected, then removed. Niche library created maintenance risk and reviewer unfamiliarity. Building accessible components from scratch with React + Tailwind is a stronger portfolio signal.
- **JWT authentication in V1** -- Considered after research showed auth is a strong portfolio signal. Rejected to keep V1 minimal. Architecture must be auth-ready for V2.
- **Hosted live demo** -- Rejected. Docker Compose is the delivery mechanism. README includes screenshot or GIF.
- **Dropping Postman** -- Considered but kept for API testing fluency and interactive exploration.

## Requirements Hints

- Todo items: short text description, completion status, creation timestamp
- Users see list immediately on load -- no onboarding, no signup
- Completed tasks visually distinguishable from active
- All actions feel instantaneous -- consider optimistic UI updates
- Responsive across desktop and mobile
- Empty, loading, and error state UI required
- Graceful error handling client and server
- Data persists reliably across refreshes and sessions
- README structured as landing page: differentiator, screenshot, run command, proof of depth
- .env.example provided for Docker setup
- CI runs same commands as README

## Technical Context

- **Full stack:** TypeScript end-to-end
- **Frontend:** React + Vite + Tailwind CSS, no component library
- **State:** Zustand
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **API:** REST + OpenAPI spec with Swagger UI
- **Testing:** Vitest, Playwright, Postman
- **Accessibility:** WCAG 2.1 AA -- axe checks in CI, keyboard nav, semantic HTML
- **CI/CD:** GitHub Actions
- **Deployment:** Docker Compose
- **Security:** Input validation, parameterized queries, CORS, XSS prevention, env-based secrets
- **Architecture:** Repository and service layer, DTO boundaries, middleware hooks for auth, user-scoping data model
- **ADRs:** Via bmad-create-architecture workflow

## Competitive Intelligence

- **Forgettable:** static list plus localStorage, no tests, no README, happy-path only
- **Memorable:** real persistence, typed APIs, optimistic updates, accessibility, automated tests, Docker, clean README
- **This project differentiators:** three-layer testing, WCAG AA from scratch, OpenAPI docs, arch-ready, ADRs
- **Reviewer pattern:** README scan 30s, try to run 2m, skim code 5m
- **Shareability:** OpenAPI plus Postman out of box, CI green, ADRs explaining why

## Scope Signals

- **V1 in:** CRUD, PostgreSQL, OpenAPI, Tailwind UI, Zustand, Vitest plus Playwright plus Postman, GitHub Actions, Docker, WCAG AA, ADRs
- **V1 out:** Auth, priorities, deadlines, categories, collaboration, notifications, search, drag-drop, hosted demo
- **V2:** JWT auth plus user accounts
- **V3:** Task organization

## Open Questions

- ORM or raw SQL? Prisma, Knex, or raw pg -- architect will resolve
- Validation library? Zod, Joi, or class-validator -- not yet decided
- Database migration strategy -- needs architecture phase
- Structured API error model -- needs definition
- Test coverage thresholds -- not yet defined
- Lighthouse accessibility score target -- beyond zero critical axe violations

## Reviewer Insights

- Accessibility work can expand scope -- sequence early not as late checkbox
- Auth-ready without auth needs concrete seams visible in code
- Docker compose up promises are brittle across platforms -- test multi-env
- Position as anti-tutorial portfolio -- signal quality over feature count
- OpenAPI plus Postman as mini API-as-interface product -- senior backend signal
- ADRs are strong shareability signal -- senior reviewers forward repos with good ADRs
- README must be landing page not manifesto -- proof before philosophy
- One high-signal artifact like openapi.yaml plus Swagger link makes it undeniable in 10 seconds
