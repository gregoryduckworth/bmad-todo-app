---
stepsCompleted: ['step-01-init', 'step-02-discovery', 'step-02b-vision', 'step-02c-executive-summary', 'step-03-success', 'step-04-journeys', 'step-05-domain-skipped', 'step-06-innovation-skipped', 'step-07-project-type', 'step-08-scoping', 'step-09-functional', 'step-10-nonfunctional', 'step-11-polish']
inputDocuments:
  - product-brief-bmad-todo-app.md
  - product-brief-bmad-todo-app-distillate.md
workflowType: 'prd'
documentCounts:
  briefs: 2
  research: 0
  brainstorming: 0
  projectDocs: 0
classification:
  projectType: 'web_app'
  domain: 'general'
  complexity: 'low'
  projectContext: 'greenfield'
---

# Product Requirements Document - bmad-todo-app

**Author:** Greg
**Date:** 2026-03-24

## Executive Summary

**bmad-todo-app** is a full-stack task management application designed as an engineering portfolio piece. The product scope is deliberately minimal -- create, view, complete, and delete personal tasks -- so that engineering quality becomes the primary deliverable. The target audience is not end users choosing a todo app; it is engineering hiring reviewers evaluating a candidate's ability to ship trustworthy software.

The core problem: portfolio projects either demonstrate tutorial completion (trivial scope, no tests, no persistence) or ambition without delivery (complex scope, half-finished, broken builds). Neither builds reviewer trust. This project occupies the rare middle ground -- a small, complete product where every layer is production-grade.

The technology stack is TypeScript end-to-end: React + Vite frontend with Tailwind CSS and handcrafted accessible components, Express backend with PostgreSQL persistence, REST API documented via OpenAPI, Zustand for client state, and Docker Compose for single-command deployment. Testing spans three layers: Vitest for unit/integration, Playwright for E2E, and Postman for API contract validation. Accessibility targets WCAG 2.1 AA, verified through automated axe checks and keyboard navigation testing. CI runs via GitHub Actions.

The architecture is designed for extensibility without over-engineering: repository/service layer separation, DTO boundaries, and middleware hooks that allow JWT authentication and multi-user support to be added in V2 without rewriting the application.

### What Makes This Special

The differentiator is cumulative trust, not any single feature. A reviewer who scans the README, runs Docker, skims the code, and reads an ADR encounters five consecutive signals of professional maturity: clear communication, respect for their time, real test coverage, deliberate technology choices with documented rationale, and clean architectural boundaries. Each signal alone is unremarkable. All five in a single small-scope project is rare, and it produces the reaction this project is optimized for: "I'd trust this person on my team."

Every technology choice is intentional and documented via Architecture Decision Records. Zustand over Redux (right-sized for scope). No component library (demonstrating fundamental UI engineering). OpenAPI over ad-hoc endpoints (professional API hygiene). These choices and their rationale are part of the deliverable, not hidden assumptions.

## Project Classification

- **Project Type:** Web Application (Full-stack SPA + REST API)
- **Domain:** General (personal productivity / engineering portfolio showcase)
- **Complexity:** Low -- deliberately minimal domain complexity to maximise engineering depth
- **Project Context:** Greenfield -- no existing codebase, clean-slate implementation

## Success Criteria

### User Success

- A first-time user can create, view, complete, and delete tasks without any guidance, documentation, or onboarding
- Completed tasks are immediately visually distinguishable from active tasks
- All actions feel instantaneous -- no perceived delay between user input and UI response
- The application is stable across page refreshes and browser sessions -- data is never lost
- The interface works naturally on both desktop and mobile without degraded functionality
- Empty, loading, and error states are handled gracefully -- the user always knows what is happening

### Business Success

- The project serves as a practical learning vehicle for the BMAD Method -- each workflow step (product brief, PRD, architecture, implementation) deepens understanding of structured product development
- The completed repository demonstrates professional engineering maturity when shared with reviewers
- The README communicates the project value within 30 seconds of a reviewer landing on the repo
- A reviewer can run the application with a single `docker compose up` command with zero additional configuration
- The codebase and its documentation stand as a reference implementation for future BMAD-driven projects

### Technical Success

- API response times under 200ms for all CRUD operations under normal conditions
- UI interaction perceived latency under 100ms (optimistic updates where appropriate)
- Zero critical axe accessibility violations in CI
- Keyboard-only navigation functional for all core user flows
- All three test layers pass: unit tests cover validation and persistence edge cases, E2E tests cover full CRUD flows and error UI, API tests cover all OpenAPI-documented routes with positive and negative cases
- GitHub Actions CI passes lint, typecheck, and all test layers on every push
- Docker Compose produces a working application on both ARM and x86 architectures

### Measurable Outcomes

- 100% of CRUD operations (create, read, update, delete) functional and tested
- WCAG 2.1 AA compliance verified via automated tooling and manual keyboard testing
- OpenAPI spec covers all API routes with request/response schemas
- Postman collection provides runnable tests for every documented endpoint
- Architecture Decision Records document rationale for all major technology choices
- README follows landing-page structure: differentiator, screenshot/GIF, run command, proof of depth

## Product Scope

### MVP Strategy and Philosophy

**MVP Approach:** Quality-showcase MVP -- minimise product surface area to maximise engineering depth per feature. Every capability in MVP must be fully implemented, tested, documented, and accessible. No partial implementations.

**Resource Requirements:** Solo developer. The project is scoped for one person to complete end-to-end, which is itself a portfolio signal -- demonstrating the ability to ship a complete product independently.

**Scope Discipline:** If a feature cannot be fully implemented with tests, error handling, accessibility, and documentation, it does not belong in MVP. The "done" bar is high; the feature count is deliberately low.

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- Journey 1 (Task Manager): Full CRUD flow with persistence, error states, and responsive design
- Journey 2 (Engineering Reviewer): README, Docker, tests, ADRs, OpenAPI, Postman -- complete reviewer experience
- Journey 3 (Developer): Clean architecture, migration tooling, auth-ready seams -- extensibility proven

**Must-Have Capabilities:**
- Create todo with text description and automatic timestamp
- View all todos on page load (persisted from previous sessions)
- Toggle todo completion with immediate visual feedback
- Delete todo with confirmation safeguard
- PostgreSQL persistence via documented REST API
- OpenAPI spec with Swagger UI
- Postman collection for all endpoints
- Vitest unit/integration + Playwright E2E + Postman API tests
- GitHub Actions CI (lint, typecheck, all test layers)
- Docker Compose single-command deployment
- WCAG 2.1 AA accessibility (axe CI checks, keyboard nav, semantic HTML)
- Architecture Decision Records with documented rationale
- README structured as reviewer landing page with screenshot/GIF

**Explicitly Excluded from MVP (with rationale):**
- Authentication -- architecture supports it, V2 delivers it, V1 stays simple
- Task editing (inline text edit) -- toggle complete and delete are sufficient for V1; editing adds UI complexity without proportional showcase value
- Sorting or filtering -- single flat list is sufficient for the task count V1 supports
- Drag-and-drop -- significant accessibility and testing complexity for minimal showcase gain
- Search -- irrelevant at V1 scale

### Phase 2: Growth -- Authentication and Multi-User

- JWT authentication with registration and login flows
- User-scoped todo data via existing repository layer seams
- Protected API routes via existing middleware hooks
- Session management and token refresh
- Updated E2E and API tests covering auth flows

### Phase 3: Expansion -- Task Organisation

- Task categories, labels, or tags
- Task prioritisation and due dates
- Search and filtering across tasks
- Drag-and-drop reordering with accessibility support
- Collaboration and sharing (multi-user foundation from Phase 2)
- Notifications and reminders

### Risk Mitigation Strategy

**Technical Risks:**
- *Accessibility scope expansion:* WCAG 2.1 AA can uncover issues late. **Mitigation:** Build accessibility in from the start, not as a polish pass. Run axe checks from first component.
- *Docker cross-platform brittleness:* `docker compose up` must work on macOS, Linux, and Windows across ARM and x86. **Mitigation:** Test on multiple environments. Use standard base images. Document prerequisites explicitly.
- *Three test layers maintenance burden:* Flaky E2E tests or drifting Postman collections against OpenAPI spec. **Mitigation:** CI runs all layers on every push. Postman collection generated or validated against OpenAPI spec.

**Market Risks (Portfolio Context):**
- *"Another todo app" dismissal:* Reviewers may bounce before seeing the depth. **Mitigation:** README landing-page structure puts proof above the fold. GitHub description sets expectation immediately.
- *Technology choices questioned:* Zustand, no component library, etc. may not match reviewer preferences. **Mitigation:** ADRs explain every choice with rationale. The reasoning is the signal, not the choice itself.

**Resource Risks:**
- *Solo developer scope creep:* Temptation to add "one more feature" instead of polishing existing ones. **Mitigation:** Non-Goals section explicitly rejects feature expansion. Quality bar is the constraint, not feature count.
- *Perfectionism paralysis:* Pursuing perfect accessibility, test coverage, or documentation at the expense of shipping. **Mitigation:** Define "done" criteria upfront (zero critical axe violations, not zero violations). Ship complete, not perfect.

## User Journeys

### Journey 1: The Task Manager -- "Sarah's Morning Reset"

**Who:** Sarah, a freelance designer who keeps a running list of daily tasks. She has tried heavyweight project management tools but found them distracting -- she just wants a clean place to brain-dump what needs doing and tick things off.

**Opening Scene:** Sarah opens her laptop with coffee in hand. She has six things rattling around in her head from last night: email the client, revise the homepage mockup, invoice for the branding project, buy groceries, call the dentist, submit the tax form. She opens the app.

**Rising Action:** The app loads instantly -- her three tasks from yesterday are already there. Two are completed (struck through, visually muted), one is still active. She does not think about loading times or databases; it just works. She starts typing her first new task: "Email client re: homepage feedback." She hits enter. It appears immediately at the top of her list. She adds four more tasks in rapid succession, barely pausing between them. The input field clears each time, ready for the next thought.

**Climax:** Mid-morning, Sarah finishes the homepage revision and taps the checkbox. The task fades to the completed style instantly -- no spinner, no delay. She feels a small hit of satisfaction. She checks off "Email client" too. Her active list is getting shorter. She accidentally hits delete on the wrong task, but the confirmation catches her before it is gone. She cancels. Relief.

**Resolution:** By evening, Sarah has completed five of her eight tasks. She closes the laptop. Tomorrow morning, she will open the app and her three remaining tasks will be exactly where she left them. She does not think about the app at all -- which is exactly the point.

**Requirements revealed:**
- Instant page load with persisted data from previous sessions
- Fast, frictionless task creation (keyboard-optimised input)
- Immediate visual feedback on completion toggle
- Clear visual distinction between active and completed tasks
- Delete confirmation to prevent accidental data loss
- Responsive layout that works on laptop and mobile
- Empty, loading, and error states that never confuse the user

---

### Journey 2: The Engineering Reviewer -- "Marcus Evaluates a Candidate"

**Who:** Marcus, a senior engineering manager at a mid-size SaaS company. He is reviewing GitHub profiles for a full-stack TypeScript role. He has already looked at seven repos today. Most were either tutorial clones or ambitious projects with broken builds. He is tired and his pattern is ruthless: 30 seconds on the README, 2 minutes trying to run it, 5 minutes skimming code. If any step fails, he moves on.

**Opening Scene:** Marcus clicks the repo link from a CV. He sees the repo name -- a todo app. His internal reaction: "Another one." But the GitHub description catches his eye: "A deliberately minimal full-stack todo app built to demonstrate production-grade engineering discipline, not feature count." That is different. He clicks through.

**Rising Action:** The README is not a wall of text. It is structured like a landing page: a one-sentence differentiator, a screenshot showing a clean UI, and immediately below that, a `docker compose up` command. Below the fold: badges for CI status, links to OpenAPI docs and Postman collection, and a section called "Why These Choices?" linking to ADRs. Marcus copies the Docker command.

He runs it. It works first time. No missing env vars, no port conflicts, no cryptic errors. The app opens in his browser. He creates a task, completes it, deletes another. It is fast. It works. Nothing is broken. He is now 3 minutes in and he has not bounced -- that is unusual.

**Climax:** Marcus opens the codebase. He sees clean folder structure: clear separation between routes, services, and repositories. He opens a test file -- real test scenarios, not just "it renders." He clicks into an ADR -- "Why Zustand over Redux" -- and reads a concise, reasoned argument. He opens the OpenAPI spec and sees every endpoint documented with schemas. He checks the CI config -- it runs the same commands the README describes.

Marcus leans back. This is not like the others.

**Resolution:** Marcus bookmarks the repo. He sends it to his tech lead with a note: "Worth a call." He does not bookmark most repos. What made the difference was not the todo app -- it was the five consecutive signals of trust: clear README, Docker that worked, real tests, documented decisions, and clean architecture. None of them were flashy. All of them were complete.

**Requirements revealed:**
- README structured as a landing page (differentiator, screenshot, run command, depth proof)
- Docker Compose that works on first run with zero configuration
- `.env.example` with sensible defaults
- OpenAPI spec viewable via Swagger UI
- Postman collection that runs against the live API
- ADRs explaining technology choices with rationale
- CI configuration visible and aligned with README instructions
- Clean, scannable code structure (routes/services/repositories separation)
- Tests that cover meaningful scenarios, not just smoke tests

---

### Journey 3: The Developer -- "Greg Adds Authentication in V2"

**Who:** Greg, the original developer, returning to the project three months later to add JWT authentication as a V2 feature.

**Opening Scene:** Greg opens the repo after not touching it for months. He runs `docker compose up` to verify everything still works. It does. He reads his own README to re-orient. He opens the ADR for "Auth-ready architecture without auth" to remind himself what seams he left for this exact moment.

**Rising Action:** Greg looks at the backend structure. The repository layer already abstracts data access -- he does not need to change how data is fetched, just scope it. The service layer has clear boundaries -- authentication logic goes in a new service, not tangled into existing ones. The middleware chain has a clear place for an auth middleware to slot in before route handlers.

He adds a users table migration alongside the existing todos table. The migration tooling he set up in V1 handles it cleanly. He creates the auth service, adds the JWT middleware, and updates the route handlers to pass user context through. The existing tests still pass because the data layer abstraction means he has not broken existing contracts.

**Climax:** Greg writes new tests for the auth flow -- registration, login, token refresh, protected routes. He runs the full test suite. V1 tests pass. V2 tests pass. Nothing broke. The architecture he designed months ago held up exactly as intended. The seams he left were not speculative -- they were precise.

**Resolution:** Greg updates the ADR to reflect the V2 decision. He updates the README. He pushes. CI passes. The auth-ready architecture was not just a claim in a product brief -- it was a working contract that saved him from a rewrite.

**Requirements revealed:**
- Repository/service/middleware layer separation that supports future extension
- Database migration tooling that handles schema evolution
- Data model with user-scoping path (even if unused in V1)
- Middleware chain designed for auth insertion without route rewrites
- Test isolation that prevents V1 tests from breaking when V2 features are added
- ADRs that serve as living documentation for future development decisions
- Docker setup that remains stable across time

---

### Journey Requirements Summary

| Capability | Journey 1 (Task Manager) | Journey 2 (Reviewer) | Journey 3 (Developer) |
|---|---|---|---|
| Instant data persistence | Required | Demonstrated | Maintained |
| Frictionless CRUD UX | Required | Tested by reviewer | -- |
| Visual task state distinction | Required | Observed by reviewer | -- |
| Error/empty/loading states | Required | Observed by reviewer | -- |
| Responsive design | Required | -- | -- |
| Delete confirmation | Required | -- | -- |
| Docker single-command setup | -- | Required | Required |
| README as landing page | -- | Required | Reference doc |
| OpenAPI + Swagger | -- | Required | API reference |
| Postman collection | -- | Required | Testing tool |
| ADRs with rationale | -- | Required | Decision reference |
| CI pipeline | -- | Required | Quality gate |
| Clean architecture layers | -- | Observed | Required |
| Migration tooling | -- | -- | Required |
| Auth-ready seams | -- | Noted | Required |
| Test isolation | -- | -- | Required |

## Web Application Specific Requirements

### Project-Type Overview

Single-page application (SPA) with a REST API backend. The frontend is a React + Vite application communicating with an Express API over HTTP. No server-side rendering, no static site generation, no SEO requirements. The application is designed for authenticated use behind Docker, not public web indexing.

### Browser Support Matrix

| Browser | Minimum Version | Priority |
|---------|----------------|----------|
| Chrome | Last 2 versions | Primary |
| Firefox | Last 2 versions | Primary |
| Safari | Last 2 versions | Primary |
| Edge | Last 2 versions | Primary |
| IE11 | Not supported | -- |
| Mobile Safari (iOS) | Last 2 versions | Secondary |
| Chrome Mobile (Android) | Last 2 versions | Secondary |

No polyfills for legacy browsers. Modern JavaScript and CSS features can be used freely.

### Responsive Design

- **Desktop:** Primary layout, full-width task list with comfortable spacing
- **Tablet:** Adapts gracefully, single-column layout maintained
- **Mobile:** Fully functional touch-friendly interface, minimum tap target 44x44px per WCAG 2.1 AA
- **Breakpoint strategy:** Mobile-first CSS with Tailwind responsive utilities
- **No separate mobile app** -- responsive web covers all device needs

### Implementation Considerations

- **Routing:** Minimal -- single view application, no client-side routing needed for V1
- **State management:** Zustand for todo state, no need for complex routing state
- **API communication:** Fetch API or lightweight HTTP client, centralised error handling
- **Environment configuration:** Runtime config via environment variables, `.env.example` provided
- **Build tooling:** Vite for development and production builds, TypeScript strict mode enabled
- **Code splitting:** Not required for V1 scope (single view, small bundle)

Performance targets and accessibility standards are specified in the Non-Functional Requirements section below.

## Functional Requirements

The following capability contract defines every user-facing and system capability for the product. Capabilities not listed here will not be designed, architected, or built. Each requirement is testable, implementation-agnostic, and traceable to the user journeys and success criteria above.

### Task Management

- **FR1:** User can create a new todo by providing a text description
- **FR2:** User can view all existing todos upon opening the application
- **FR3:** User can mark a todo as complete
- **FR4:** User can mark a completed todo as incomplete (toggle)
- **FR5:** User can delete a todo
- **FR6:** User can confirm or cancel a delete action before it executes

### Task Presentation

- **FR7:** User can distinguish completed todos from active todos at a glance
- **FR8:** User can see when each todo was created
- **FR9:** User can see an informative empty state when no todos exist
- **FR10:** User can see loading feedback while data is being retrieved
- **FR11:** User can see meaningful error feedback when an operation fails

### Data Persistence

- **FR12:** System persists all todo data across browser sessions
- **FR13:** System assigns a unique identifier to each todo upon creation
- **FR14:** System records creation timestamp automatically for each todo

### API Interface

- **FR15:** System exposes REST API endpoints for all todo CRUD operations
- **FR16:** System provides machine-readable API specification (OpenAPI)
- **FR17:** System provides interactive API documentation (Swagger UI)
- **FR18:** System provides importable API test collection (Postman)

### Accessibility

- **FR19:** User can perform all core actions (create, complete, delete) using only a keyboard
- **FR20:** User can navigate the application with a screen reader
- **FR21:** System provides visible focus indicators during keyboard navigation
- **FR22:** System announces dynamic content changes to assistive technology
- **FR23:** System respects user motion preferences for animations

### Deployment and Operations

- **FR24:** Operator can start the entire application stack with a single command
- **FR25:** Operator can configure application settings via environment variables
- **FR26:** System validates data integrity across all API requests

### Quality Assurance

- **FR27:** System includes unit tests for business logic
- **FR28:** System includes integration tests for API endpoints
- **FR29:** System includes end-to-end tests for critical user flows
- **FR30:** System includes automated accessibility checks in CI pipeline
- **FR31:** System runs all quality checks on every code push via CI

### Developer Extensibility

- **FR32:** Developer can add authentication without modifying existing business logic
- **FR33:** Developer can understand architectural decisions via documented ADRs
- **FR34:** Developer can run database migrations via documented tooling

## Non-Functional Requirements

### Performance

- **NFR1:** API CRUD endpoints respond within 200ms at p95 under normal load
- **NFR2:** UI provides visual feedback within 100ms of user action via optimistic updates
- **NFR3:** First Contentful Paint under 1.5 seconds on local Docker deployment
- **NFR4:** Time to Interactive under 2.0 seconds on local Docker deployment
- **NFR5:** Largest Contentful Paint under 2.5 seconds on local Docker deployment
- **NFR6:** Production JavaScript bundle size under 150KB gzipped

### Security

- **NFR7:** All API inputs validated and sanitised before processing
- **NFR8:** API returns appropriate HTTP status codes without leaking internal implementation details
- **NFR9:** Database queries use parameterised statements exclusively (no string concatenation)
- **NFR10:** Architecture supports addition of authentication middleware without structural changes

### Accessibility

- **NFR11:** Zero critical or serious axe-core violations in automated CI checks
- **NFR12:** All interactive elements reachable and operable via keyboard alone
- **NFR13:** Minimum 4.5:1 colour contrast ratio for normal text, 3:1 for large text
- **NFR14:** All animations respect `prefers-reduced-motion` media query
- **NFR15:** Screen reader can announce all status changes via ARIA live regions

### Reliability

- **NFR16:** Application recovers gracefully from API failures without data loss
- **NFR17:** Todo data persists across browser refreshes and application restarts
- **NFR18:** Application handles network interruptions with user-visible error messaging

### Maintainability

- **NFR19:** TypeScript strict mode enabled with zero type errors across entire codebase
- **NFR20:** ESLint and Prettier enforced in CI with zero violations on every push
- **NFR21:** All architectural decisions documented in ADRs with rationale
- **NFR22:** README provides complete setup-to-running instructions verified against a clean environment

### Testability

- **NFR23:** Unit test coverage for all service and repository business logic
- **NFR24:** Integration tests cover all API endpoints including success and error scenarios
- **NFR25:** E2E tests cover all critical user journeys (create, complete, delete)
- **NFR26:** All test layers execute in CI on every push with pass/fail gating
