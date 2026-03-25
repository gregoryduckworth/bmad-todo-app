---
title: "Product Brief: bmad-todo-app"
status: "complete"
created: "2026-03-24"
updated: "2026-03-24"
inputs:
  - user-brain-dump
  - web-research
  - guided-elicitation
  - skeptic-review
  - opportunity-review
  - portfolio-reviewer-review
---

# Product Brief: bmad-todo-app

## Executive Summary

The todo app has become the "Hello World" of full-stack development — and that’s exactly the problem. Hundreds of portfolio repositories show the same localStorage-backed, unstyled, untested checklist. They demonstrate that the developer can follow a tutorial, not that they can build software.

**bmad-todo-app** is a deliberately minimal full-stack task management application built to showcase engineering craftsmanship. The product scope is intentionally small — create, view, complete, and delete personal tasks — so that every architectural decision, every test, and every line of code can demonstrate professional-grade software development. TypeScript end-to-end, a real PostgreSQL database, OpenAPI-documented REST endpoints, three layers of automated testing, WCAG 2.1 AA accessibility, and a single `docker compose up` to run it all.

This is not a todo app that happens to have good code. It is good code that happens to be a todo app.

To be clear: this project does not claim to be a novel product. It claims to be demonstrable engineering discipline applied to a minimal surface — where every choice is deliberate and every layer is complete.

## The Problem

Engineering portfolios face a credibility gap. Recruiters and hiring managers review dozens of GitHub profiles where projects are either trivially simple (no persistence, no tests, no error handling) or ambitiously incomplete (half-built features, broken builds, no documentation). The signal-to-noise ratio is terrible.

For the developer, the challenge is demonstrating depth without scope creep. Complex projects take months and often ship incomplete. Simple projects look like tutorials. The sweet spot — a small, complete product built with production-level discipline — is surprisingly rare.

## The Solution

A full-stack todo application where the engineering is the product. Every layer is built with intention:

- **Frontend:** React + Vite + TypeScript with Tailwind CSS for a polished, handcrafted interface. Custom accessible components built on semantic HTML — no component library, demonstrating fundamental UI engineering. Zustand for lightweight, right-sized state management. Responsive across desktop and mobile with proper empty, loading, and error states.
- **Backend:** Express + TypeScript with PostgreSQL for real data persistence. A clean REST API documented with OpenAPI, structured for extensibility — a dedicated repository/service layer, DTO boundaries, and route organization designed so JWT authentication and multi-user support can be layered in by adding middleware and extending the user model, not rewriting the application.
- **Testing:** Vitest for unit and integration tests (validation logic, service layer, persistence edge cases). Playwright for end-to-end browser testing (full CRUD flows, error states, responsive breakpoints). Postman collections for API contract validation and interactive API exploration (all OpenAPI-documented routes with negative cases). Each layer prevents a specific class of failure: regression, integration drift, and UX breakage respectively.
- **Security & Data Safety:** Input validation and sanitization on all API endpoints. SQL injection prevention via parameterized queries. CORS configuration. Environment-based secrets management. XSS prevention in rendered content. Security posture appropriate for a single-user application with a clear upgrade path when auth is introduced.
- **Infrastructure:** Docker-containerized for reproducible builds. A reviewer clones the repo, runs one command, and has a working application. CI pipeline via GitHub Actions running lint, typecheck, and all three test layers on every push.

The user experience is immediate: open the app, see your tasks, manage them. No onboarding, no signup walls, no cognitive overhead. Completed tasks are visually distinct. Actions feel instantaneous.

## What Makes This Different

This project is positioned against other portfolio todo apps, and the differentiation is deliberate:

- **Complete, not complex.** Every feature that exists is fully implemented — persistence, error handling, accessibility, testing, OpenAPI documentation, Docker deployment, CI pipeline, and a README designed for reviewer experience. Nothing is half-done.
- **Deliberate technology choices with documented rationale.** Zustand over Redux (right tool for the scope). No component library (fundamental UI skills over package dependency). OpenAPI over ad-hoc endpoints (professional API hygiene). Every choice is documented with reasoning via architecture decision records.
- **WCAG 2.1 AA accessibility from scratch.** Most portfolio projects ignore accessibility entirely. This one treats it as a first-class requirement — handcrafted accessible components verified through automated axe checks in CI, keyboard-only navigation testing, and semantic HTML structure. Inclusive design thinking, not compliance theater, and not inherited from a library.
- **Auth-ready architecture without auth.** The codebase is structured for future JWT authentication and multi-user support. Concretely: a repository layer abstracting data access, a service layer for business logic, middleware hooks for authentication, and a data model with a user-scoping path. This shows architectural foresight — the discipline to design for extensibility without over-engineering the delivery.
- **Reviewable by design.** Docker Compose, OpenAPI docs (viewable in Swagger), Postman collections, GitHub Actions CI, and a README structured as a landing page — hero statement, screenshot, run command, proof of depth. A reviewer can understand, run, and evaluate the project in minutes.

## Who This Serves

**Primary: Engineering hiring reviewers** — technical recruiters, engineering managers, and senior developers evaluating candidates. They have limited time, have seen hundreds of repos, and are looking for signals of professional maturity: clean code, tested code, documented code, code that runs. They evaluate in a predictable pattern: README scan (30 seconds), try to run it (2 minutes), skim code structure (5 minutes). This project is optimized for that flow.

**Secondary: The developer (Greg)** — a working demonstration of full-stack TypeScript proficiency, modern tooling fluency, and architectural thinking. A living reference implementation for future projects.

## Success Criteria

- A user (reviewer or otherwise) can create, view, complete, and delete tasks without any guidance or documentation
- The application is stable across page refreshes and browser sessions — data persists reliably
- `docker compose up` produces a fully working application with no additional setup (documented prerequisites: Docker version, ports, `.env.example` provided)
- All three test layers pass in CI: unit tests cover validation and persistence edge cases, E2E tests cover full CRUD flows and error UI, API tests cover all OpenAPI-documented routes with negative cases
- Accessibility verified: zero critical axe violations in CI, keyboard-only navigation functional for all core flows, semantic HTML structure validated
- The UI is responsive, accessible (WCAG 2.1 AA), and handles empty/loading/error states gracefully
- The codebase follows consistent patterns with enforced lint/format rules, clear architectural boundaries, and no dead code or half-finished features
- The README communicates value within 30 seconds: one-line differentiator, screenshot/GIF, run command, links to OpenAPI and test results
- Architecture decisions are documented with rationale via ADRs

## Non-Goals

This is a quality showcase, not a feature showcase. The following are explicitly rejected in favour of depth over breadth:

- Feature count beyond core CRUD — the product is deliberately minimal
- Novel product innovation — this is proven engineering applied to a known domain
- Production-scale infrastructure (load balancing, caching, monitoring) — appropriate for scope
- Hosted live demo — Docker Compose is the delivery mechanism; reviewers run it locally
- Component library dependency — accessibility and UI are built from fundamentals

## Scope

**V1 (this delivery):**

- Todo CRUD: create, read, update (toggle complete), delete
- Single-user (no authentication)
- PostgreSQL persistence via REST API (OpenAPI documented)
- Responsive UI with React + Tailwind CSS (custom accessible components, no component library)
- Zustand for client state management
- Input validation, sanitization, and security hygiene
- Vitest + Playwright + Postman test coverage
- GitHub Actions CI pipeline (lint, typecheck, tests)
- Docker Compose deployment
- WCAG 2.1 AA accessibility compliance (automated + manual verification)
- Architecture Decision Records documenting technology choices and rationale
- README optimized for reviewer experience (screenshot/GIF, run instructions, architecture overview)

**Explicitly out of V1:**

- User authentication and accounts (architecture is auth-ready)
- Task prioritization, deadlines, or due dates
- Categories, tags, or labels
- Collaboration or sharing
- Notifications or reminders
- Search or filtering
- Drag-and-drop reordering
- Hosted live demo

## Vision

If this project succeeds as a portfolio piece, it becomes a reference architecture — a template for how to build small, complete, production-shaped applications. V2 could layer in JWT authentication and user accounts via the existing middleware and data model seams. V3 could add task organization (categories, priorities). But the real value isn't in what features get added — it's in proving that a deliberately small scope, executed with discipline, communicates more about engineering capability than any feature-stuffed, half-finished alternative.
