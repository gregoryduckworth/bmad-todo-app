# ADR-005: Spec-First OpenAPI

## Status

Accepted

## Context

The API serves both the frontend application and external consumers (Postman collection, CI validation). We need to decide how the API is documented and whether the spec or the code is the source of truth.

## Options Considered

1. **Code-first (generate spec from code annotations)** — Decorators or JSDoc comments generate OpenAPI spec.
2. **Spec-first (write spec, implement to match)** — OpenAPI YAML is written first, code implements it.

## Decision

Spec-first. The `server/src/openapi.yaml` file is the authoritative API contract.

## Rationale

1. **Single source of truth.** The spec defines what the API *should* do. Implementation matches the spec, not the other way around.
2. **Swagger UI for free.** `swagger-ui-express` mounts the spec as interactive documentation at `/api/docs` with zero additional code.
3. **Postman collection derivation.** The Postman collection can be generated from or validated against the spec, ensuring test-spec-code alignment.
4. **Contract clarity.** A reviewer can read the OpenAPI spec to understand the entire API surface without reading Express route handlers.
5. **Ecosystem compatibility.** OpenAPI 3.0 is a widely supported standard. The spec can generate client SDKs, mock servers, or API gateways if needed in the future.

## Consequences

- Spec and implementation can drift. Mitigation: CI validates that Newman tests (derived from spec) pass against the running server.
- Manual spec maintenance when endpoints change. Acceptable at five endpoints.
- No compile-time guarantee of spec-code alignment (unlike code-first with decorators). Trade-off accepted for spec readability.
