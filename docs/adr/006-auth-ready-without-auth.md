# ADR-006: Auth-Ready Architecture Without Auth

## Status

Accepted

## Context

The PRD explicitly excludes authentication from V1 but requires (FR32) that authentication can be added in V2 without modifying existing business logic. We need architectural seams that support auth without implementing it.

## Decision

Implement three auth-ready seams in V1:

### 1. Middleware Slot

Express middleware chain has a clear insertion point for auth middleware:

```
helmet -> cors -> rate-limit -> [AUTH MIDDLEWARE SLOT] -> routes
```

In `app.ts`, the middleware ordering is explicit. Adding `authMiddleware` requires a single `app.use()` call between rate limiting and route mounting.

### 2. Request Context Pattern

Route handlers receive user context from middleware. In V1, this is undefined. In V2:

```typescript
// V2: Auth middleware populates req.user
app.use(authMiddleware); // Decodes JWT, sets req.user
```

### 3. Repository Scoping Parameter

Repository methods accept an optional `userId` parameter:

```typescript
// V1: Called without userId
todoRepository.findAll();

// V2: Called with userId from auth middleware
todoRepository.findAll(req.user.id);
```

The `WHERE user_id = $1` clause is added to queries only when `userId` is provided. V1 queries return all rows. V2 queries return user-scoped rows.

### 4. Migration Path

Adding auth in V2 requires:

1. Add `users` table migration
2. Add `user_id` column to `todos` table (nullable initially for backward compatibility)
3. Implement `authMiddleware` that validates JWT and populates `req.user`
4. Add `app.use(authMiddleware)` to the middleware chain
5. Pass `req.user.id` to repository methods
6. Backfill `user_id` for existing todos, then make column NOT NULL

No service logic changes. No repository interface changes. No route handler rewrites.

## Rationale

1. **Proves architectural foresight.** The seams demonstrate that V1's simplicity is deliberate, not accidental.
2. **Zero V1 overhead.** The seams are design patterns, not code. No auth library is installed, no JWT dependency exists, no token handling runs in V1.
3. **Portfolio differentiator.** Most portfolio todo apps can't add auth without rewriting the backend. This one can, and the ADR proves it.

## Consequences

- Repository methods have an unused parameter pathway that adds minor complexity.
- Reviewers must read this ADR to understand the auth-ready claim — the code alone doesn't tell the full story.
- The actual V2 implementation may reveal edge cases not anticipated in this design.
