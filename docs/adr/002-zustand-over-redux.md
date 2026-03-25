# ADR-002: Zustand over Redux

## Status

Accepted

## Context

The frontend needs state management for a single entity (todos) with approximately five actions (fetch, create, toggle, delete, clear error). We need a state management solution that handles async actions and optimistic updates.

## Options Considered

1. **Redux Toolkit** — Industry standard, large ecosystem, extensive middleware.
2. **Zustand** — Minimal API, hooks-first, no boilerplate.
3. **React Context + useReducer** — Built-in, no dependency.

## Decision

Use Zustand.

## Rationale

1. **Right-sized for scope.** One store, one entity, five actions. Redux's boilerplate (slices, actions, reducers, selectors) adds ceremony without benefit at this scale.
2. **No provider required.** Zustand stores are consumed via hooks with no `<Provider>` wrapper, simplifying the component tree.
3. **Built-in async support.** Actions can be async functions directly — no middleware (thunks, sagas) needed.
4. **Optimistic updates are natural.** The `set()` / `get()` API makes it straightforward to snapshot state, apply optimistic changes, and revert on failure.
5. **Tiny bundle.** ~1KB gzipped vs Redux Toolkit's ~12KB. Contributes to the NFR6 bundle target of <150KB.

## Consequences

- Less familiar to teams using Redux. The mental model is simpler but different.
- No Redux DevTools integration (Zustand has its own devtools middleware if needed).
- If the app grows to multiple entities with complex relationships, migration to Redux may be warranted.
