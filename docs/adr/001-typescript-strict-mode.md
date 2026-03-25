# ADR-001: TypeScript Strict Mode

## Status

Accepted

## Context

The project requires TypeScript for both frontend and backend. We need to decide on the strictness level of the TypeScript compiler configuration.

## Decision

Enable `strict: true` in both `client/tsconfig.app.json` and `server/tsconfig.json`. This enables all strict type-checking options:

- `strictNullChecks`
- `strictFunctionTypes`
- `strictBindCallApply`
- `strictPropertyInitialization`
- `noImplicitAny`
- `noImplicitThis`
- `alwaysStrict`

Additionally, `noUnusedLocals`, `noUnusedParameters`, and `noUncheckedIndexedAccess` are enabled in the client config.

## Rationale

1. **Catches bugs at compile time.** Strict null checks alone prevent the most common category of runtime errors in JavaScript applications.
2. **Portfolio signal.** Strict mode demonstrates the developer is comfortable with TypeScript's full type system, not using it as a syntax highlighter.
3. **Enables confident refactoring.** With strict types, changes in one module surface compile errors in dependents, making the codebase safer to modify.
4. **Zero runtime cost.** All checks are removed at compilation. No performance impact.

## Consequences

- Slightly more verbose code in some areas (explicit null handling, type assertions for third-party libraries with incomplete types).
- New developers must understand TypeScript's strict semantics to contribute.
- CI enforces `tsc --noEmit` as a quality gate; type errors block merges.
