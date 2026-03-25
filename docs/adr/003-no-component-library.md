# ADR-003: No Component Library

## Status

Accepted

## Context

The frontend needs approximately 10 UI components. We need to decide whether to use a component library (Material UI, Chakra, shadcn/ui, Radix) or build components from scratch.

## Options Considered

1. **Material UI / Chakra UI** — Full-featured, accessible, large bundle.
2. **shadcn/ui + Radix** — Copy-paste components, accessible primitives, Tailwind-based.
3. **No library — handcrafted components** — Full control, minimal bundle.

## Decision

Build all components from scratch using Tailwind CSS utility classes and semantic HTML.

## Rationale

1. **Portfolio demonstration.** The purpose of this project is to demonstrate engineering competence. Using a component library hides the UI engineering skill the project is designed to showcase.
2. **Accessibility ownership.** Building accessible components from semantic HTML teaches and demonstrates a deeper understanding of WCAG compliance than wrapping pre-built accessible primitives.
3. **Bundle efficiency.** ~10 simple components do not justify a library dependency. The entire UI will be a fraction of any library's base CSS/JS.
4. **Tailwind v4 compatibility.** Tailwind v4's new CSS-first configuration is still new. Component libraries may have incomplete Tailwind v4 support. Building from scratch avoids compatibility risk.
5. **Design flexibility.** The UX design spec defines a custom minimal aesthetic. A component library's default styling would need extensive overriding.

## Consequences

- More implementation time for components that a library would provide for free (delete confirmation, toast notifications).
- Accessibility must be manually verified — no library guarantee of accessible primitives.
- The developer owns all component maintenance and cross-browser testing.
