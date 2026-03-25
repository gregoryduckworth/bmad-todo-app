# ADR-004: pg Driver over ORM

## Status

Accepted

## Context

The backend needs to persist a single entity (todos) in PostgreSQL with five operations (list, get, create, update, delete). We need to choose between a raw driver, a query builder, or an ORM.

## Options Considered

1. **Prisma** — Type-safe ORM, schema-driven, auto-generated client.
2. **Drizzle** — Lightweight TypeScript ORM, SQL-like syntax.
3. **Knex** — SQL query builder, flexible, migration support.
4. **pg (node-postgres)** — Raw PostgreSQL driver, parameterized queries, connection pool.

## Decision

Use the `pg` driver directly with `node-pg-migrate` for schema migrations.

## Rationale

1. **Transparent SQL.** Every query is visible, reviewable, and debuggable. A reviewer can read the repository layer and understand exactly what the database does.
2. **Minimal abstraction.** With one entity and five queries, an ORM's abstraction layer adds complexity without reducing code. The repository pattern provides our own clean abstraction.
3. **Parameterized queries by default.** The `pg` driver's parameterized query API (`$1, $2`) prevents SQL injection structurally, satisfying NFR9.
4. **Migration control.** `node-pg-migrate` provides TypeScript migration files with explicit up/down functions. No magic schema introspection or diffing.
5. **Portfolio value.** Demonstrates comfort with SQL and database fundamentals rather than ORM configuration.

## Consequences

- Manual `toDto()` / `toRow()` mapping at the repository boundary. This is intentional — explicit mapping is a portfolio signal, not overhead.
- No auto-generated types from schema. Types are maintained manually in `server/src/types/todo.ts`.
- Adding complex queries (joins, aggregations) requires SQL knowledge rather than ORM API knowledge.
