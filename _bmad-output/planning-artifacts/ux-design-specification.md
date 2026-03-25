---
stepsCompleted: ['step-01-init', 'step-02-discovery', 'step-03-core-experience', 'step-04-emotional-response', 'step-05-inspiration', 'step-06-design-system', 'step-07-defining-experience', 'step-08-visual-foundation', 'step-09-design-directions', 'step-10-user-journeys', 'step-11-component-strategy', 'step-12-ux-patterns', 'step-13-responsive-accessibility']
inputDocuments:
  - product-brief-bmad-todo-app.md
  - product-brief-bmad-todo-app-distillate.md
  - prd.md
  - architecture.md
  - epics.md
partyModeReviews: ['step-02-discovery', 'step-06-design-system']
lastStep: 14
---

# UX Design Specification bmad-todo-app

**Author:** Greg
**Date:** 2026-03-24

---

## Executive Summary

### Project Vision

bmad-todo-app is a deliberately minimal full-stack task management application where the user experience is inseparable from the engineering craft it showcases. The product scope — create, view, complete, and delete personal tasks — is intentionally small so that every interaction, state, and visual detail demonstrates professional-grade design thinking. The UX must serve two audiences simultaneously: Sarah, who needs a frictionless tool for daily task management, and Marcus, who needs to see evidence of taste and discipline within 60 seconds of opening the app.

**Design priority:** Marcus (the engineering reviewer) is the primary design audience. Sarah's user journey provides the vehicle for demonstrating craft, but when a design decision could go either way, the tiebreaker is always "does this make Marcus lean in?" Every UX choice is filtered through reviewer impression first, user convenience second — though in practice, the two rarely conflict because polished UX serves both.

### Target Users

**Sarah (The Task Manager)** — Freelance designer who keeps a running list of daily tasks. She has tried heavyweight project management tools but found them distracting. She wants a clean, fast place to brain-dump what needs doing and tick things off. She opens the app with coffee in hand, adds tasks in rapid succession, checks them off throughout the day, and never thinks about the tool itself. Success for Sarah means the app disappears into her workflow.

**Marcus (The Engineering Reviewer)** — Senior engineering manager evaluating candidates for a full-stack TypeScript role. He reviews dozens of GitHub profiles with a ruthless pattern: README scan (30 seconds), try to run it (2 minutes), skim code (5 minutes). When he opens the running app, the UI is his first impression of engineering taste. A polished, considered interface makes him lean in; a clunky, unstyled one makes him close the tab. Marcus evaluates craft, not features.

**Greg (The Developer)** — The builder. The UX must be implementable with React, Tailwind CSS v4 utility classes, and handcrafted accessible components (no component library). Every design decision must be achievable within the technology constraints while showcasing fundamental UI engineering skill.

### Key Design Challenges

1. **"Finished" feeling at minimal scope.** With only four core actions (create, complete, uncomplete, delete), the application must feel complete, not skeletal. Empty state, loading state, error state, and transitions are not edge cases — they are the majority of the experience and must be designed with the same care as the happy path.

2. **Single-view spatial hierarchy.** The entire experience lives on one screen with no routing (~8-10 components coexisting in `client/src/components/`). There are no navigation decisions, no page transitions, no "where did that go?" moments. This is both a constraint and an advantage: the spatial layout of the input area, todo list, and state indicators must do all the work of the experience. Visual hierarchy within this single view is the entire architecture of the UX.

3. **Accessibility as visible quality, not compliance checkbox.** WCAG 2.1 AA compliance verified through concrete metrics: zero critical or serious axe-core violations in CI, all core tasks completable via keyboard alone, screen reader announcing all state changes via ARIA live regions, 4.5:1 contrast for normal text, 3:1 for large text. The design must make these requirements feel natural and integrated, not bolted on. No component library is doing the heavy lifting — every interactive element is handcrafted.

4. **Optimistic updates with graceful failure.** The Zustand store applies mutations instantly for a responsive feel. The UX must communicate immediate success while being prepared to gracefully communicate and recover from API failures without feeling broken or unreliable.

5. **Dual-audience design tension.** Sarah needs invisible simplicity. Marcus needs visible craft. The design must satisfy both — an interface so well-executed that Sarah never notices it, while Marcus immediately recognises the deliberateness behind it. When in doubt, optimise for the reviewer's impression: the empty state, the transitions, the error handling — these are Marcus's evaluation criteria.

### Design Opportunities

1. **Minimalism as the hero.** A four-action app with beautiful execution stands out more than a feature-stuffed alternative. Generous whitespace, deliberate typography, and satisfying micro-interactions on complete and delete. The restraint is the design.

2. **Empty state as the critical first impression.** Marcus runs `docker compose up`, opens the browser, and the empty state is his very first interaction with the app. This is the single most important UX moment — it must immediately communicate "this developer designed for edge cases." A thoughtfully designed empty state with clear guidance ("No tasks yet — add one above") signals professional thinking before a single todo is created. Most portfolio apps show a blank screen. This one makes the quiet moment count.

3. **Choreographed 60-second reviewer showcase.** Marcus interacts with the app for roughly one minute. The natural discovery path should be designed: empty state (first impression) → add a todo (input responsiveness, timestamp) → add a few more (list layout, ordering) → complete one (visual transition, strikethrough) → delete one (confirmation dialog, graceful removal). Each step in this sequence reveals another layer of depth. The UX should make this natural exploration feel rewarding.

4. **Timestamps as trust signals.** Human-readable relative time ("2 hours ago") next to each task tells Sarah her data is alive and persistent. The full ISO date on hover gives Marcus the technical detail. A small touch that separates a real application from a demo.

5. **Dual-designed motion.** Every animation and transition is designed with two first-class variants: the full motion experience and the `prefers-reduced-motion` experience. Reduced motion is not "no animation" — it's an intentional alternative (e.g., instant state change with subtle opacity shift instead of a slide). Both variants are designed upfront, not one as an afterthought of the other.

## Core User Experience

### Defining Experience

The core experience of bmad-todo-app is **rapid task capture with immediate visual feedback**. The primary interaction loop for Sarah is type → enter → see it appear → repeat. The entire app is optimised around making this loop feel effortless and instantaneous, with optimistic updates providing sub-100ms visual feedback on every action.

For Marcus (the reviewer), the core experience is a **60-second lifecycle walkthrough**: empty state → add → complete → delete. Each step in this sequence must reveal another layer of craft. The app earns trust incrementally — not through feature count, but through the consistency and polish of each interaction.

The product's defining UX characteristic is **confident simplicity**. Four actions, zero confusion, every state accounted for. The design communicates competence through what it doesn't need — no onboarding, no tutorial, no settings, no navigation. The interface is self-evident.

### Platform Strategy

- **Primary platform:** Web application (SPA), served via Docker, accessed in desktop browser
- **Primary input:** Keyboard and mouse (Marcus reviewing, Sarah at her laptop)
- **Secondary input:** Touch on mobile (Sarah on her phone)
- **Architecture constraint:** Single-view application, no client-side routing. ~8-10 React components coexisting on one screen. Flat component structure in `client/src/components/`.
- **Styling constraint:** Tailwind CSS v4 utility classes only. No component library. All interactive elements handcrafted with accessibility built in.
- **Offline:** Not supported in V1. All operations require API connectivity.
- **Responsive:** Mobile-first CSS with Tailwind responsive utilities. Minimum tap target 44x44px per WCAG 2.1 AA. Full functionality on all devices — no degraded mobile experience.

### Effortless Interactions

**Task creation (the primary loop):**
- Type task description, press Enter. Task appears instantly at top of list (optimistic update).
- Input clears and retains focus automatically for rapid sequential entry.
- Submit button exists for discoverability but Enter key is the power-user path.
- Empty/whitespace submissions are silently prevented. Character limit (255) is indicated but non-intrusive.

**Task completion:**
- Single click/tap on checkbox toggles between active and completed. No confirmation needed.
- Visual transition is immediate (optimistic). Completed tasks show strikethrough with muted styling.
- Toggle is fully reversible — uncompleting is the same single interaction.

**Task deletion:**
- Delete button triggers inline confirmation (not a modal). One extra click to confirm, one to cancel.
- Confirmation is lightweight — appears adjacent to the task, not as a screen overlay.
- On confirm, task is removed with smooth transition (optimistic). On cancel, task remains unchanged and focus returns to it.

**Automatic behaviours (zero user effort):**
- Todos load on app open with persisted data from previous sessions.
- Creation timestamps are recorded and displayed automatically.
- Error recovery attempts happen silently; only persistent failures surface to the user.

### Critical Success Moments

1. **The empty state (Marcus's first impression):** The app loads with no data. Instead of a blank void, a thoughtfully designed empty state communicates personality, guides attention to the input, and signals "this developer designs for edge cases." This is the most important 3 seconds of the entire reviewer experience.

2. **First task appears instantly (Sarah's trust moment):** Sarah types "Email client" and presses Enter. The task appears at the top of the list in under 100ms. The input clears. She's already typing her next task. In that split second, the app earns the label "fast." Optimistic updates make this possible.

3. **Completion toggle satisfaction:** Sarah taps the checkbox. The task text gains a strikethrough, colours mute, the visual weight shifts. It's a small hit of satisfaction — the physical equivalent of crossing something off a paper list. The transition is smooth with motion, instant without.

4. **Delete protection saves data:** Sarah's finger slips and hits delete on the wrong task. The inline confirmation catches her. She taps cancel. The task is still there. Relief. The app protected her data without being annoying about it.

5. **Return visit persistence:** Sarah closes her laptop. Tomorrow morning she opens the app and her three remaining tasks are exactly where she left them. No login, no sync indicator, no loading spinner (data loads fast enough to feel instant). Trust is established: this app remembers.

### Experience Principles

1. **Instant over animated.** Every user action produces visible feedback within 100ms. Optimistic updates are the default pattern. Animations enhance but never delay — if `prefers-reduced-motion` is set, state changes are instant with no loss of clarity.

2. **Quiet confidence.** The interface never explains itself. No tooltips on obvious actions, no onboarding flow, no "getting started" guide. The design is self-evident. If a user needs instructions, the design has failed.

3. **Every state is designed.** Empty, loading, error, single item, many items, all completed, mix of active and completed — each state is a deliberate design decision, not a fallback. Edge cases are first-class experiences.

4. **Protect, don't annoy.** Destructive actions (delete) require confirmation. Non-destructive actions (complete, uncomplete, create) do not. Confirmation is inline and lightweight, never modal. The app is a safety net, not a gatekeeper.

5. **Reviewer-aware craft.** Every visual decision considers how it reads to someone evaluating the codebase. Accessibility, error handling, responsive design, and state management are not invisible plumbing — they are visible signals of engineering maturity. The design makes quality obvious.

## Desired Emotional Response

### Primary Emotional Goals

**For Sarah (Task Manager): Calm control.** The dominant feeling is quiet mastery — she's in charge, the app responds instantly, and nothing demands unnecessary attention. It's the emotional equivalent of a well-organised desk. Not excitement, not delight — calm productivity.

**For Marcus (Engineering Reviewer): Quiet respect.** The feeling of opening someone's work and thinking "this person cares." Professional competence communicated through considered details, not flashy features. The workshop is clean, the tools are sharp, everything has a reason.

### Emotional Journey Mapping

| Moment | Sarah Feels | Marcus Feels |
|--------|------------|--------------|
| App loads (empty state) | Welcomed, gently guided | Impressed — "they designed this state" |
| First task added | Productive momentum begins | Satisfied — "fast, clean interaction" |
| Rapid sequential entry | Flow state, unburdened mind | N/A (evaluates single lifecycle) |
| Task completed | Small satisfaction, visible progress | Appreciative — "nice transition, considered" |
| Delete confirmation appears | Protected, not interrupted | Approving — "they thought about edge cases" |
| Error occurs and recovers | Reassured, not alarmed | Nodding — "graceful error handling" |
| Return visit, data persisted | Trusted continuity established | N/A (one-time evaluation session) |

### Micro-Emotions

**Confidence over confusion.** Every action has immediate, unambiguous visual confirmation. Sarah never wonders "did that work?" The interface state is always self-evident — active tasks look active, completed tasks look completed, deleted tasks are gone.

**Trust over scepticism.** Data persists reliably across sessions and restarts. The app doesn't lose tasks, doesn't show stale state, doesn't require manual refreshes. Sarah trusts it with her day because it has never given her a reason not to.

**Satisfaction over mere completion.** Checking off a task is a tiny moment of reward, not just a state change. The visual transition from active to completed communicates progress — the strikethrough, the muted colours, the shift in visual weight. It's the digital equivalent of crossing something off a paper list.

**Relief over anxiety.** Accidental delete is caught by the confirmation. API failures surface as friendly messages, not broken UI. Network issues are communicated without panic. The app is a safety net that never makes Sarah feel she's done something wrong.

### Design Implications

| Emotional Goal | UX Design Approach |
|---------------|-------------------|
| Calm control | Generous whitespace, muted colour palette, no visual noise. Information hierarchy guides the eye without demanding attention. |
| Quiet respect | Every element has visible intentionality — consistent spacing, aligned elements, purposeful typography. No "default" styling anywhere. |
| Confidence | Optimistic updates with instant visual feedback. State transitions are unambiguous. No ambiguous intermediate states. |
| Trust | Persistent data, consistent behaviour, graceful error recovery. The app works the same way every time. |
| Satisfaction | Completion toggle has a considered visual transition. Completed vs. active distinction is satisfying, not just functional. |
| Relief | Delete confirmation is protective but lightweight. Error messages are human, not technical. Recovery is always possible. |

**Emotions to actively prevent:**
- **Anxiety** from unclear states (loading without indication, saves without confirmation)
- **Frustration** from lost data or unexpected behaviour changes
- **Embarrassment** (for Marcus) from seeing clunky, unstyled, or broken interface states
- **Condescension** from over-explaining obvious interactions or unnecessary onboarding

### Emotional Design Principles

1. **Emotion follows function.** Don't add emotional design elements that conflict with usability. The calm feeling comes from things working correctly, not from decorative flourishes.

2. **Silence communicates competence.** The app's restraint — what it doesn't say, doesn't show, doesn't ask — is itself an emotional signal. Confidence is quiet.

3. **Micro-transitions carry macro-emotion.** The 200ms checkbox animation carries more emotional weight than any illustration. Small, consistent interactions build the cumulative feeling of quality.

4. **Error empathy without patronising.** When things go wrong, the app communicates like a calm colleague: "That didn't work, here's what you can do." Not a robot ("Error 500"), not a parent ("Oops! Something went wrong!").

5. **Design for the exhale.** The best moments in the app are when Sarah finishes adding her tasks and looks at a clean list. Or when she opens it the next day and everything is there. These are exhale moments — the app delivers quiet reliability, and the user relaxes into trust.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**Apple Reminders** — Spiritual reference for scope and simplicity. Single-purpose task management with system-native light/dark mode. The interface is reduced to essentials: text input and a checkbox list. No sidebar, no toolbar clutter. The reduction of interface elements is itself a design statement. Lesson: get out of the way entirely.

**Things 3** — Gold standard for task app UX craft. Proves that a task management interface can feel premium through typography, whitespace, and spacing alone — almost no borders or dividers. The completion animation (checkbox fills with a satisfying circle) is a signature micro-interaction. Both light and dark modes are equally considered first-class designs. Lesson: typography and spacing do the heavy lifting; dark mode is a parallel design, not an inversion.

**Linear** — Developer-facing tool that Marcus would recognise as well-crafted. Clean, keyboard-first, system-aware theming, famously fast. Demonstrates that "developer tool" and "beautiful" are not mutually exclusive. Monochrome palette with minimal accent colour. Empty states are designed. Speed itself feels like a design feature. Lesson: keyboard-first patterns, monochrome confidence, and velocity as UX.

### Transferable UX Patterns

**System theme detection (prefers-color-scheme):** Automatically match the user's OS light/dark preference. No manual toggle in V1 — this is the simplistic choice that respects user preference without adding UI complexity. Both themes are designed as first-class experiences.

**Hierarchy through typography and space:** Visual structure created through font size, weight, and generous spacing rather than borders, dividers, or background colour blocks. Tailwind CSS v4 spacing and typography utilities make this achievable without custom CSS.

**Monochrome palette with single accent:** Neutral greys for both light and dark themes, with one accent colour for interactive elements (primary actions, focus rings, active states). This approach is simple to implement with Tailwind, inherently accessible when contrast ratios are verified, and communicates intentionality.

**Completion animation as signature moment:** The checkbox toggle is the most-repeated interaction. A subtle, satisfying visual transition (opacity shift, strikethrough slide, colour mute) creates the micro-satisfaction that makes the app feel crafted. Both motion and reduced-motion variants designed.

**Keyboard-first with mouse discoverability:** All actions accessible via keyboard (Enter to submit, Tab to navigate, Space/Enter to toggle). Mouse and touch users discover the same actions through visible affordances. Focus indicators are prominent and considered, not browser defaults.

### Anti-Patterns to Avoid

- **Forced theme toggle** — Adding a light/dark switch to a minimal app is unnecessary complexity. System detection is sufficient for V1 and respects user autonomy.
- **Dark mode as inverted light mode** — Inverting colours creates poor contrast and feels lazy. Each theme needs independent colour selection with verified contrast ratios.
- **Over-animated transitions** — Web app transitions should stay under 200ms. Always respect `prefers-reduced-motion`. Animation enhances, never delays.
- **Grey-on-grey accessibility trap** — Simplistic palettes risk failing WCAG contrast. Every text/background combination must hit 4.5:1 (normal text) and 3:1 (large text) in both themes.
- **Decorative or cute empty states** — Illustrated empty states feel infantile in a professional context. The empty state should be typographic and confident — a clear message with purposeful whitespace, not a cartoon.

### Design Inspiration Strategy

**Adopt:**
- System-aware `prefers-color-scheme` theming with no manual toggle
- Typography-and-space hierarchy (Things 3 approach)
- Monochrome + single accent colour palette
- Keyboard-first interaction model (Linear approach)

**Adapt:**
- Things 3's completion animation → simplified for web (CSS transition, 150-200ms, with instant reduced-motion variant)
- Linear's empty state confidence → adapted to a task management context with clear call-to-action toward the input
- Apple Reminders' extreme reduction → balanced with enough visual cues for accessibility (focus rings, state indicators)

**Avoid:**
- Manual theme toggles, sidebar navigation, toolbar chrome
- Inverted dark mode, decorative illustrations, animated onboarding
- Browser-default focus styles, grey-on-grey text, animations over 200ms

## Design System Foundation

### Design System Choice

**Custom minimal design system built on Tailwind CSS v4 with CSS custom properties for semantic theming.** No external component library. All interactive components handcrafted with accessibility built in from first principles.

This is a deliberate architectural choice, not a constraint: building accessible components from scratch is a core portfolio differentiator (documented in the product brief and architecture ADRs). The design system is intentionally small (~8-10 components) and optimised for a single-view application.

### Rationale for Selection

1. **Portfolio signal over development speed.** Using a component library like Radix or MUI would be faster, but it would obscure fundamental UI engineering skill. Handcrafted components demonstrate understanding of accessibility APIs, keyboard interaction patterns, and focus management.

2. **Right-sized for scope.** A full design system (Storybook, design tokens package, component library) is overkill for ~10 components. CSS custom properties in a single `index.css` file plus Tailwind utility classes provide sufficient consistency without infrastructure overhead.

3. **Tailwind v4 CSS-first configuration.** Tailwind v4 eliminates `tailwind.config.js` in favour of CSS `@theme` directives. Design tokens are defined directly in CSS, making them naturally accessible to `prefers-color-scheme` media queries. No JavaScript theme provider needed.

4. **System-aware theming without complexity.** Light and dark modes are handled entirely in CSS via `prefers-color-scheme` media query and CSS custom properties. No React context, no theme toggle component, no localStorage persistence. The app respects the user's OS choice automatically.

### Implementation Approach

**Design Token Layer (`client/src/index.css`):**

Single-layer semantic tokens — each token name is defined once and given two values (light and dark) via media query. No indirection, no double-mapping. Tailwind v4's `@theme` directive registers these for utility class generation.

```css
@import "tailwindcss";

@theme {
  --color-surface: var(--color-surface);
  --color-surface-raised: var(--color-surface-raised);
  --color-text-primary: var(--color-text-primary);
  --color-text-secondary: var(--color-text-secondary);
  --color-text-muted: var(--color-text-muted);
  --color-accent: var(--color-accent);
  --color-accent-hover: var(--color-accent-hover);
  --color-border: var(--color-border);
  --color-danger: var(--color-danger);
  --color-success: var(--color-success);
}

:root {
  --color-surface: #ffffff;
  --color-surface-raised: #f9fafb;
  --color-text-primary: #111827;
  --color-text-secondary: #4b5563;
  --color-text-muted: #6b7280;
  --color-accent: #2563eb;
  --color-accent-hover: #1d4ed8;
  --color-border: #e5e7eb;
  --color-danger: #dc2626;
  --color-success: #16a34a;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-surface: #0f172a;
    --color-surface-raised: #1e293b;
    --color-text-primary: #f1f5f9;
    --color-text-secondary: #cbd5e1;
    --color-text-muted: #94a3b8;
    --color-accent: #3b82f6;
    --color-accent-hover: #60a5fa;
    --color-border: #334155;
    --color-danger: #ef4444;
    --color-success: #22c55e;
  }
}
```

**Contrast compliance rule:** No colour token in the system is permitted to fail WCAG 2.1 AA contrast against its expected background. All token/background combinations verified:

| Token | Light BG | Light Ratio | Dark BG | Dark Ratio | Pass |
|-------|----------|-------------|---------|------------|------|
| text-primary | #ffffff | 15.4:1 | #0f172a | 13.5:1 | AA |
| text-secondary | #ffffff | 5.9:1 | #0f172a | 9.1:1 | AA |
| text-muted | #ffffff | 4.6:1 | #0f172a | 5.5:1 | AA |
| accent | #ffffff | 4.6:1 | #0f172a | 5.1:1 | AA |
| danger | #ffffff | 4.5:1 | #0f172a | 4.6:1 | AA |

**Component usage pattern:**
Components use Tailwind utility classes referencing semantic tokens: `bg-surface`, `text-text-primary`, `border-border`, `text-accent`. Theming is automatic — no conditional classes, no `dark:` prefix proliferation. Markup stays clean: `<div className="bg-surface text-text-primary">` works in both themes.

**Component inventory (~10 components):**
- `AppHeader.tsx` — app title, task count summary
- `TodoInput.tsx` — task creation form (input + submit button)
- `TodoList.tsx` — list container with ordering
- `TodoItem.tsx` — individual task with checkbox, text, timestamp, delete button
- `DeleteConfirmation.tsx` — inline delete confirmation (expand/collapse)
- `EmptyState.tsx` — first-visit / cleared-list state
- `LoadingSpinner.tsx` — initial data load indicator (skeleton or spinner)
- `ErrorMessage.tsx` — persistent error display with retry action
- `Toast.tsx` — transient operation feedback (optimistic update failures, auto-dismiss)

**Note on Toast.tsx:** This component serves a different purpose from `ErrorMessage`. `ErrorMessage` handles persistent error states (e.g., initial load failure with retry). `Toast` handles transient feedback when an optimistic update is reverted (e.g., "Couldn't delete todo — restored"). It auto-dismisses after 5 seconds and uses `aria-live="polite"` for screen reader announcements.

### Customization Strategy

**Typography scale:** System font stack (`font-sans` in Tailwind — no custom web fonts). App title: `text-2xl font-semibold`. Body text: `text-base`. Completed task text: `text-text-muted line-through`. Timestamps: `text-sm text-text-muted`. No custom font sizes beyond Tailwind's default scale.

**Spacing system:** Tailwind's default spacing scale (4px base unit). List item gap: `space-y-3`. Container padding: `p-4` / `px-4 py-3`. Inline element gap: `gap-2`. Maximum content width: `max-w-2xl mx-auto` for comfortable reading width on wide screens. No custom spacing values.

**Border radius:** Minimal — `rounded-lg` for the main container and input, `rounded` for buttons. No heavy rounding or pill shapes. Consistent throughout.

**Shadows:** Light mode: subtle `shadow-sm` on raised surfaces (input area, todo list container). Dark mode: no shadows (invisible on dark backgrounds); use `border-border` for elevation distinction instead.

**Focus indicators:** Custom focus ring: `ring-2 ring-accent ring-offset-2 ring-offset-surface`. Provides visible, high-contrast focus indication in both themes. Verified against both `surface` and `surface-raised` backgrounds in both themes (4 combinations, all meeting 3:1 minimum contrast for UI components). Replaces browser default outline.

### Theme Testing Strategy

**Automated accessibility verification in both themes:**
- Playwright E2E tests run `axe-core` checks in both light mode (`page.emulateMedia({ colorScheme: 'light' })`) and dark mode (`page.emulateMedia({ colorScheme: 'dark' })`)
- At minimum, one critical-path E2E test (add → complete → delete) executes in dark mode
- Contrast ratio compliance is verified by axe-core against rendered styles, not just design token values

**Focus ring verification:**
- `ring-offset-surface` contrast verified against `surface` and `surface-raised` backgrounds in both themes
- 4 combinations checked: light/surface, light/surface-raised, dark/surface, dark/surface-raised
- All must meet 3:1 minimum contrast for non-text UI components per WCAG 2.1 AA

## Defining Interaction

### The Defining Experience

**"Type it, press Enter, it's there."**

The defining interaction of bmad-todo-app is rapid task capture. Sarah opens the app with six things in her head and empties them in 15 seconds: type, Enter, type, Enter, type, Enter. Each task appears instantly at the top of the list. The input clears and retains focus. No friction, no thought, no ceremony. When she's done, she looks at her list and exhales.

This is the interaction that, if nailed, makes everything else follow. The completion toggle, delete confirmation, timestamps, theming — these are supporting cast. The rapid-fire capture loop is the star of the experience.

### User Mental Model

**Sarah's model: The paper notepad.** She writes things down, crosses them off, tears out the page. The app must feel that immediate. There's no "save" button on a notepad. There's no confirmation when writing something down. You write it and it's there. This is the standard.

**Marcus's model: The code review.** He's not using the app — he's evaluating it. His mental model is systematic: "Let me try the obvious things and see if they work well." Input → response. Toggle → visual change. Delete → confirmation → removal. Each step is a pass/fail evaluation. Clunkiness at any point ends the review.

**Shared expectations:**
- Text input behaves like every text input they've ever used
- Checkboxes toggle on click
- Delete asks "are you sure?" before removing
- Data is there when they come back
- The app doesn't need explaining

### Success Criteria for Core Experience

| Criterion | Metric | Why It Matters |
|-----------|--------|----------------|
| Capture speed | Input → visible task in < 100ms | Sarah's flow state depends on zero perceived delay |
| Input readiness | Focus returns to input after submission | Enables rapid sequential entry without clicking |
| Visual confirmation | New task animates into list position | Confirms the action happened without requiring cognitive processing |
| Error prevention | Empty/whitespace submissions silently blocked | No error modal interrupts the capture flow |
| Character boundary | 255-char limit indicated but non-blocking | User knows the limit exists without being stopped mid-thought |
| Cross-session trust | All tasks present on next visit | Single failure to persist breaks trust permanently |

### Novel vs. Established Patterns

**This product uses 100% established UX patterns.** Checkbox lists, text inputs, inline confirmations, loading skeletons, error messages, toast notifications — users know exactly how all of these work. No learning curve, no onboarding, no novel gestures.

**The innovation is in execution quality, not pattern novelty.** Familiar patterns become impressive through:
- **Optimistic updates** that make standard CRUD feel instant
- **Accessibility depth** that makes a checkbox list navigable by keyboard and screen reader
- **State completeness** that handles every edge case (empty, loading, error, mixed active/completed)
- **Visual craft** that makes a simple list feel premium through typography, spacing, and considered transitions

This is the portfolio thesis in UX form: known patterns, exceptional execution.

### Experience Mechanics

**1. Initiation — The Input Invites**
- The input field is always visible at the top of the view, above the todo list
- Placeholder text: "Add a task..." (not "What do you need to do?" — keep it simple)
- On first visit (empty state), the empty state message directs attention upward to the input
- The input has visible focus styling but is not auto-focused on page load (auto-focus is an accessibility anti-pattern for screen readers)

**2. Interaction — Type and Submit**
- User types task description in the input field
- Submit via Enter key (primary path) or click/tap the submit button (discovery path)
- Empty or whitespace-only input: submission is silently prevented (button disabled, Enter does nothing)
- Character count appears near the limit (e.g., after 230 characters) — subtle, not alarming
- During typing, no other UI elements compete for attention

**3. Feedback — Instant Appearance**
- New task appears at the top of the list within 100ms (optimistic update)
- Subtle entrance animation: opacity 0→1 + slight vertical slide (150ms). Reduced-motion: instant opacity change only
- Input clears immediately after submission
- Focus remains in the input field for next entry
- Timestamp shows "just now" on the new task

**4. Completion — The Exhale**
- After adding all tasks, Sarah sees her complete list
- The input is empty and ready but not demanding attention
- The list is ordered newest-first, giving a sense of recency
- The task count in the header updates to reflect the new total
- Sarah's brain is empty, her list is full — the defining moment of value delivery

## Visual Design Foundation

### Color System

**Philosophy: Semantic tokens with swappable palettes.** Every colour in the application is referenced by purpose (surface, text-primary, accent), never by value (blue-600, gray-900). Changing the entire colour personality of the app requires updating ~10 CSS custom property values in a single file (`client/src/index.css`). No component code changes needed.

**Palette strategy: Monochrome + single accent.**
- **Greys:** Slate scale (cool-toned, professional, pairs well with blue accent). Easily swappable to Gray (neutral), Zinc (slightly warm), or Stone (warm) for a different personality.
- **Accent:** Blue (trustworthy, calm, universally readable). Easily swappable to Indigo (deeper), Emerald (fresh), or Violet (modern) without breaking contrast compliance.
- **Semantic colours:** Danger (red) and Success (green) are functional only — used for delete confirmations and potential success feedback. Not part of the brand personality.

**Light Theme Palette:**

| Token | Value | Tailwind Equivalent | Purpose |
|-------|-------|-------------------|---------|
| `--color-surface` | `#ffffff` | white | Page background |
| `--color-surface-raised` | `#f8fafc` | slate-50 | Input area, card backgrounds |
| `--color-text-primary` | `#0f172a` | slate-900 | Headings, active task text |
| `--color-text-secondary` | `#475569` | slate-600 | Supporting text, labels |
| `--color-text-muted` | `#64748b` | slate-500 | Timestamps, completed task text |
| `--color-accent` | `#2563eb` | blue-600 | Submit button, focus rings, links |
| `--color-accent-hover` | `#1d4ed8` | blue-700 | Button hover state |
| `--color-border` | `#e2e8f0` | slate-200 | Dividers, input borders |
| `--color-danger` | `#dc2626` | red-600 | Delete button, error accents |
| `--color-success` | `#16a34a` | green-600 | Success feedback |

**Dark Theme Palette:**

| Token | Value | Tailwind Equivalent | Purpose |
|-------|-------|-------------------|---------|
| `--color-surface` | `#0f172a` | slate-900 | Page background |
| `--color-surface-raised` | `#1e293b` | slate-800 | Input area, card backgrounds |
| `--color-text-primary` | `#f1f5f9` | slate-100 | Headings, active task text |
| `--color-text-secondary` | `#cbd5e1` | slate-300 | Supporting text, labels |
| `--color-text-muted` | `#94a3b8` | slate-400 | Timestamps, completed task text |
| `--color-accent` | `#3b82f6` | blue-500 | Submit button, focus rings, links |
| `--color-accent-hover` | `#60a5fa` | blue-400 | Button hover state (lightens in dark mode) |
| `--color-border` | `#334155` | slate-700 | Dividers, input borders |
| `--color-danger` | `#ef4444` | red-500 | Delete button, error accents |
| `--color-success` | `#22c55e` | green-500 | Success feedback |

**Palette swapping guide (for future updates):**
To change the app's colour personality, update only the CSS custom properties in `index.css`:
- Swap grey scale: replace all slate values with another Tailwind grey scale (gray, zinc, neutral, stone)
- Swap accent: replace blue values with another Tailwind colour (indigo, violet, emerald, amber)
- Verify contrast: run axe-core checks in both themes after any palette change

### Typography System

**Font family: System font stack.** No custom web fonts. Tailwind's default `font-sans` resolves to the user's OS system font: San Francisco on macOS/iOS, Segoe UI on Windows, Roboto on Android. This provides:
- Zero font loading delay (no FOUT/FOIT)
- Native platform feel
- Optimal rendering at all sizes
- No external font dependency

**Type scale (using Tailwind defaults):**

| Element | Class | Size | Weight | Colour Token |
|---------|-------|------|--------|-------------|
| App title | `text-2xl font-semibold` | 24px | 600 | text-primary |
| Task count (header) | `text-sm font-medium` | 14px | 500 | text-secondary |
| Todo input placeholder | `text-base` | 16px | 400 | text-muted |
| Todo input text | `text-base` | 16px | 400 | text-primary |
| Active todo text | `text-base` | 16px | 400 | text-primary |
| Completed todo text | `text-base line-through` | 16px | 400 | text-muted |
| Timestamp | `text-sm` | 14px | 400 | text-muted |
| Empty state heading | `text-lg font-medium` | 18px | 500 | text-secondary |
| Empty state body | `text-sm` | 14px | 400 | text-muted |
| Error message | `text-sm font-medium` | 14px | 500 | danger |
| Toast notification | `text-sm` | 14px | 400 | text-primary |
| Button text | `text-sm font-medium` | 14px | 500 | (white on accent bg) |

**Typography principles:**
- No more than 3 font sizes on screen at once (base, sm, 2xl for header)
- Weight carries hierarchy: semibold for the title, medium for actions and labels, regular for content
- Line height: Tailwind defaults (1.5 for body, 1.25 for headings) — comfortable and accessible
- No custom font sizes, no letter-spacing adjustments, no italic usage

### Spacing & Layout Foundation

**Base unit: 4px (Tailwind default).** All spacing uses Tailwind's spacing scale, which is based on a 4px grid. This ensures consistent rhythm throughout the interface.

**Layout structure (single-view, vertical stack):**

```
+-------------------------------------------+
|              max-w-2xl mx-auto            |
|  +-------------------------------------+ |
|  |  AppHeader                           | |
|  |  "bmad-todo" + task count       p-4  | |
|  +-------------------------------------+ |
|  +-------------------------------------+ |
|  |  TodoInput                           | |
|  |  [input field] [+]              p-4  | |
|  |  bg-surface-raised rounded-lg        | |
|  +-------------------------------------+ |
|                  gap-6                    |
|  +-------------------------------------+ |
|  |  TodoList / EmptyState               | |
|  |  +-------------------------------+  | |
|  |  | TodoItem            space-y-1 |  | |
|  |  | [ ] Task text    2h ago   [x] |  | |
|  |  |-------------------------------|  | |
|  |  | TodoItem                      |  | |
|  |  | [v] Done task    1d ago   [x] |  | |
|  |  +-------------------------------+  | |
|  +-------------------------------------+ |
|                                           |
|  +-------------------------------------+ |
|  |  Toast (fixed bottom, centered)      | |
|  +-------------------------------------+ |
+-------------------------------------------+
```

**Spacing tokens (Tailwind classes):**

| Context | Class | Value | Rationale |
|---------|-------|-------|-----------|
| Content max width | `max-w-2xl` | 672px | Comfortable reading width, centred |
| Page horizontal padding | `px-4` | 16px | Breathable on mobile, absorbed on desktop |
| Section vertical gap | `gap-6` | 24px | Clear separation between header, input, list |
| Container padding | `p-4` | 16px | Consistent internal padding |
| List item gap | `space-y-1` | 4px | Tight spacing — list feels cohesive |
| Todo item internal padding | `py-3 px-4` | 12px / 16px | Comfortable touch target, generous feel |
| Inline element gap | `gap-2` | 8px | Between checkbox, text, timestamp, delete |
| Input + button gap | `gap-2` | 8px | Input and submit button spacing |

**Layout principles:**
- **Vertical rhythm:** Consistent use of 4px grid. No arbitrary spacing.
- **Breathing room:** `max-w-2xl` prevents the list from stretching uncomfortably on wide screens. Content never feels cramped.
- **Mobile-first:** Base layout works at 320px width. Wider screens get more whitespace, not more content.
- **No horizontal scrolling:** All content fits within viewport width at all breakpoints.
- **Touch targets:** All interactive elements minimum 44x44px per WCAG 2.1 AA (achieved via padding, not element sizing).

### Accessibility Considerations

**Colour accessibility:**
- All text/background combinations verified at AA level (4.5:1 normal text, 3:1 large text) in both themes
- Interactive element boundaries meet 3:1 against adjacent colours in both themes
- Completed vs. active distinction does not rely on colour alone — strikethrough text provides a non-colour indicator
- Danger (delete) and accent (primary action) are visually distinct from each other in both themes

**Typography accessibility:**
- Base font size 16px — browser default, no scaling issues
- System font stack ensures optimal rendering on user's platform
- Line height 1.5 for body text provides comfortable reading
- No text smaller than 14px (`text-sm`) anywhere in the interface

**Spacing accessibility:**
- All touch targets meet 44x44px minimum (WCAG 2.5.5)
- Sufficient spacing between interactive elements prevents accidental taps
- Content width (`max-w-2xl`) keeps line length under 80 characters for readability

**Motion accessibility:**
- All transitions respect `prefers-reduced-motion` media query
- Reduced-motion variant: instant state changes (opacity 0->1 without duration)
- Full-motion variant: transitions capped at 200ms maximum
- No looping animations, no auto-playing motion

## Design Direction Decision

### Design Directions Explored

Four design directions were generated and presented as an interactive HTML showcase (`ux-design-directions.html`) with dark mode toggle for both-theme evaluation:

- **Direction A: Clean Minimal** — Flat list with subtle dividers, Things 3 inspired. Typography and space create hierarchy. Always-visible delete button.
- **Direction B: Card-Based** — Each todo as a discrete card with rounded corners, circular checkboxes, two-line layout (text + timestamp). Delete hidden until hover. More visual weight and clear separation.
- **Direction C: Ultra-Minimal** — Apple Reminders inspired. Borderless underline input, tiny checkboxes, no visible submit button. Maximum reduction but accessibility concerns.
- **Direction D: Empty State** — Direction A layout showcasing the empty state design for Marcus's first impression.

### Chosen Direction

**Direction B: Card-Based** — selected as the primary design direction.

### Design Rationale

1. **Visual distinctiveness.** Each todo as a card creates clear visual separation between items without relying on subtle dividers. This makes the list feel structured and intentional, not just "unstyled HTML."

2. **Reviewer signal.** Card-based layouts communicate design thinking more effectively than flat lists. Marcus sees rounded corners, consistent spacing, hover interactions — each detail signals deliberateness.

3. **Two-line layout supports timestamps.** The stacked text + timestamp layout gives FR8 (creation time visibility) proper visual hierarchy without crowding the primary text. Timestamps sit naturally below the task title.

4. **Circular checkboxes feel satisfying.** The round checkbox with a filled-circle completion state creates a more satisfying toggle interaction than a square checkbox. It's a small detail that elevates perceived quality.

5. **Hover-reveal delete reduces visual noise.** The delete button only appears on hover/focus, keeping the default view clean. Sarah sees her tasks and checkboxes without clutter. The delete action is available but not visually competing.

6. **Card opacity for completed items.** Completed cards use reduced opacity (0.6) in addition to strikethrough, creating a clear visual hierarchy between active and completed tasks without relying on colour alone — an accessibility advantage.

### Implementation Approach

**Card component structure (`TodoItem.tsx`):**
- Outer container: `bg-surface-raised rounded-lg` with `py-3 px-4`
- Flex layout: checkbox (left) -> content block (centre, flex-1) -> delete button (right)
- Content block: task text (line 1) + timestamp (line 2, `text-sm text-text-muted`)
- Hover state: slightly lighter/darker background shift
- Completed state: container gets `opacity-60`, text gets `line-through text-text-muted`
- Delete button: `opacity-0` by default, `group-hover:opacity-100` on card hover, `focus:opacity-100` for keyboard users

**Card list spacing:**
- Cards separated with `gap-2` (8px) for a tight but breathable rhythm
- No borders between cards — the gap and background distinction provide separation

**Checkbox implementation:**
- Circular: `rounded-full` with `w-5 h-5` (20px)
- Unchecked: `border-2 border-border`
- Checked: `bg-accent border-accent` with a white checkmark
- Transition: smooth fill animation (150ms), instant in reduced-motion

**Hover interaction (touch fallback):**
- Desktop: delete button appears on card hover via `group-hover:opacity-100`
- Mobile/touch: delete button is always visible (no hover state on touch devices) — detected via `@media (hover: hover)` for hover-capable devices only
- Keyboard: delete button visible on focus within the card via `group-focus-within:opacity-100`

**Dark mode card distinction:**
- Light mode: cards use `bg-surface-raised` (#f8fafc) on `bg-surface` (#ffffff) — subtle elevation via colour
- Dark mode: cards use `bg-surface-raised` (#1e293b) on `bg-surface` (#0f172a) — same token, different values
- No shadows needed in either theme — background distinction is sufficient

## User Journey Flows

### Journey 1: Task Capture (Sarah's Brain Dump)

**Entry point:** Sarah opens the app. Todos from previous session are loaded and displayed.

**Flow:**

```mermaid
flowchart TD
    A[App loads] --> B{Todos exist?}
    B -->|Yes| C[Display todo list with persisted data]
    B -->|No| D[Display empty state]
    C --> E[Input field visible above list]
    D --> E
    E --> F[Sarah types task description]
    F --> G{Submit action}
    G -->|Enter key| H[Validate input]
    G -->|Click Add button| H
    H --> I{Input valid?}
    I -->|Empty/whitespace| J[Silently prevent - no action]
    I -->|Valid text| K[Optimistic: add card to top of list]
    J --> F
    K --> L[Clear input, retain focus]
    L --> M[POST /api/todos fires in background]
    M --> N{API response}
    N -->|201 Created| O[Replace temp ID with server UUID]
    N -->|Error| P[Remove optimistic card]
    P --> Q[Show toast: Could not add task]
    O --> F
    Q --> F
```

**Interaction details:**
- **Input field** is always visible at top, placeholder "Add a task..."
- **Enter key** is the primary submit path; Add button exists for discoverability
- **Optimistic card** appears at list top within 100ms with "just now" timestamp
- **Input clears** immediately and retains focus for rapid sequential entry
- **On API failure:** optimistic card is removed, toast notification appears for 5 seconds
- **Character limit:** subtle count appears after 230 characters, hard limit at 255

### Journey 2: Task Lifecycle (Complete, Uncomplete, Delete)

**Entry point:** Sarah's todo list is populated with active and completed tasks.

**Flow:**

```mermaid
flowchart TD
    A[Sarah views todo list] --> B{Action?}
    B -->|Toggle complete| C[Tap/click circular checkbox]
    B -->|Delete task| D[Hover/focus reveals delete button]

    C --> E[Optimistic: toggle card visual state]
    E --> F{Was active?}
    F -->|Yes| G[Card: opacity-60, strikethrough, muted text]
    F -->|No| H[Card: full opacity, normal text restored]
    G --> I[PATCH /api/todos/:id in background]
    H --> I
    I --> J{API response}
    J -->|200 OK| K[State confirmed - no visible change]
    J -->|Error| L[Revert visual state]
    L --> M[Toast: Could not update task]
    K --> A
    M --> A

    D --> N[Sarah clicks delete button]
    N --> O[Inline confirmation expands on card]
    O --> P{Confirm or cancel?}
    P -->|Confirm| Q[Optimistic: card fades out and collapses]
    P -->|Cancel| R[Confirmation collapses, focus returns to card]
    P -->|Escape key| R
    Q --> S[DELETE /api/todos/:id in background]
    S --> T{API response}
    T -->|204 No Content| U[Card removed permanently]
    T -->|Error| V[Restore card to list]
    V --> W[Toast: Could not delete task]
    R --> A
    U --> A
    W --> A
```

**Interaction details:**
- **Completion toggle:** single tap/click on circular checkbox. Immediate visual transition (150ms animation, instant in reduced-motion). No confirmation needed — toggle is reversible.
- **Completed card appearance:** `opacity-60` on entire card, `line-through` on task text, text colour shifts to `text-muted`. Checkbox fills with accent colour and checkmark.
- **Delete flow:** hover reveals delete button on card -> click opens inline confirmation within the card -> "Delete" and "Cancel" buttons appear -> Confirm removes with fade-out animation -> Cancel collapses confirmation and returns focus.
- **Inline confirmation text:** "Delete this task?" with "Delete" (danger colour) and "Cancel" (text-secondary) buttons.
- **Keyboard support:** Tab to delete button -> Enter opens confirmation -> Tab between Delete/Cancel -> Enter to confirm or Escape to cancel.

### Journey 3: Reviewer Evaluation (Marcus's 60 Seconds)

**Entry point:** Marcus runs `docker compose up`, opens browser to the app URL.

**Flow:**

```mermaid
flowchart TD
    A[Marcus opens app in browser] --> B[App loads - empty state shown]
    B --> C[Marcus sees: header, input, empty state message]
    C --> D["Impression: 'they designed the empty state'"]
    D --> E[Marcus types a test task]
    E --> F[Task card appears instantly at top]
    F --> G["Impression: 'fast, clean interaction'"]
    G --> H[Marcus clicks the circular checkbox]
    H --> I[Card transitions to completed state]
    I --> J["Impression: 'nice animation, considered'"]
    J --> K[Marcus clicks delete on the completed task]
    K --> L[Inline confirmation appears]
    L --> M["Impression: 'they handle edge cases'"]
    M --> N[Marcus confirms deletion]
    N --> O[Card fades out smoothly]
    O --> P[Empty state returns]
    P --> Q["Impression: 'polished, complete product'"]
    Q --> R[Marcus resizes browser window]
    R --> S[Layout adapts responsively]
    S --> T["Impression: 'responsive too, thorough'"]
    T --> U[Marcus opens DevTools, checks accessibility]
    U --> V[Semantic HTML, ARIA attributes visible]
    V --> W["Impression: 'this developer cares about quality'"]
```

**Critical moments for reviewer impression:**
1. **Empty state (0-3 seconds):** The first visual. Must immediately communicate design intentionality.
2. **Add task (3-8 seconds):** Speed of optimistic update. Card layout quality. Timestamp appearance.
3. **Complete task (8-15 seconds):** Toggle animation smoothness. Visual hierarchy shift.
4. **Delete task (15-30 seconds):** Inline confirmation. Graceful removal animation.
5. **Responsive check (30-45 seconds):** Layout adaptation. No horizontal scroll. Touch targets.
6. **DevTools glance (45-60 seconds):** Semantic HTML. ARIA roles. Structured markup.

### Journey 4: Error Recovery

**Entry point:** API becomes unreachable or returns errors during normal operation.

**Flow:**

```mermaid
flowchart TD
    A[User performs action] --> B{API reachable?}
    B -->|Yes| C{API returns success?}
    B -->|No| D[Network error detected]

    C -->|Yes| E[Action confirmed - normal flow]
    C -->|No| F{Error type?}

    F -->|400 Validation| G[Toast: specific validation message]
    F -->|404 Not Found| H[Toast: task may have been deleted]
    F -->|500 Server Error| I[Toast: Something went wrong]

    D --> J{Which operation?}
    J -->|Initial load| K[Full-screen error state with Retry button]
    J -->|Create| L[Remove optimistic card + toast]
    J -->|Toggle| M[Revert toggle state + toast]
    J -->|Delete| N[Restore deleted card + toast]

    G --> O[Revert optimistic change if applicable]
    H --> O
    I --> O

    K --> P{User clicks Retry?}
    P -->|Yes| Q[Re-fetch todos from API]
    Q --> R{Success?}
    R -->|Yes| S[Display todo list]
    R -->|No| K
```

**Error UX principles:**
- **Initial load failure:** Full error message component with Retry button. This is the only error that blocks the UI — all others are handled with toasts.
- **Operation failures:** Optimistic changes are reverted silently, then a toast notification explains what happened. The user is never left in an inconsistent state.
- **Toast behaviour:** Appears at bottom-centre, auto-dismisses after 5 seconds, announced via `aria-live="polite"`. Human language: "Couldn't add task — please try again" not "Error 500: Internal Server Error."
- **No retry for operations:** Individual create/toggle/delete failures show a toast. The user can simply try the action again manually. No automatic retry to avoid confusion.

### Journey Patterns

**Optimistic Update Pattern (used in create, toggle, delete):**
1. Apply visual change immediately (< 100ms)
2. Fire API request in background
3. On success: confirm state silently (no additional UI)
4. On failure: revert visual change + show toast notification

**Confirmation Pattern (used in delete only):**
1. Trigger action (click delete)
2. Show inline confirmation within the component (not a modal)
3. Provide Confirm and Cancel actions
4. Escape key dismisses (same as Cancel)
5. Focus trapped within confirmation while open
6. On confirm: proceed with optimistic update pattern
7. On cancel: collapse confirmation, return focus to trigger

**Toast Notification Pattern (used for all operation errors):**
1. Toast appears at bottom-centre of viewport
2. Positioned with `fixed bottom-4 left-1/2 -translate-x-1/2`
3. Auto-dismiss after 5 seconds
4. Accessible: `role="status"` and `aria-live="polite"`
5. Human-readable message, no error codes
6. Subtle entrance/exit animation (reduced-motion: instant)

### Flow Optimization Principles

1. **Zero-click success path.** The happy path for every journey requires the minimum possible interactions: type + Enter to create, single click to toggle, click + confirm to delete. No unnecessary steps.

2. **Silent success, visible failure.** Successful API confirmations produce no additional UI. Only failures surface notifications. The default assumption is success — the app only speaks up when something goes wrong.

3. **Instant revert over retry.** When an operation fails, the UI reverts to the pre-action state immediately. The user can try again manually. No "Retrying..." spinners or automatic retry loops that create uncertainty.

4. **Containment over disruption.** Errors are contained to their scope: a failed delete only affects that card, a failed toggle only affects that checkbox. No operation failure cascades to affect other UI elements. The only exception is initial load failure, which blocks the entire list.

## Component Strategy

### Design System Components

Since bmad-todo-app uses no external component library, every component is custom-built using Tailwind CSS v4 utility classes and semantic HTML. The design system is the CSS token layer defined in `index.css` — components consume these tokens for consistent theming.

**Available from design token system:**
- Colour tokens (surface, text, accent, danger, success) — automatic light/dark theming
- Typography scale (text-sm, text-base, text-lg, text-2xl) — system font stack
- Spacing scale (4px grid via Tailwind) — consistent rhythm
- Border radius (rounded, rounded-lg, rounded-full) — consistent rounding
- Focus ring (ring-2 ring-accent ring-offset-2 ring-offset-surface) — accessible focus

**Components needed (from journey analysis):** 10 components, all custom.

### Custom Components

#### AppHeader

**Purpose:** Visual anchor providing app identity and task progress at a glance.
**Anatomy:** App title (left) + task count summary (right).
**Content:** Title: "bmad-todo". Count: "{n} of {total} remaining" or "0 tasks" when empty.
**States:**
- Default: title + count displayed
- Zero tasks: count shows "0 tasks"
- All completed: count shows "0 of {total} remaining"
**Accessibility:** `<header>` element. Title is `<h1>`. Count uses `aria-live="polite"` to announce changes.
**Implementation:** `flex justify-between items-baseline p-4`. Title: `text-2xl font-semibold text-text-primary`. Count: `text-sm font-medium text-text-secondary`.

#### TodoInput

**Purpose:** Primary interaction point for rapid task capture — the defining experience.
**Anatomy:** Text input field (flex-1) + Add submit button (right).
**Content:** Placeholder: "Add a task...". Button: "Add".
**States:**
- Default: empty input with placeholder, button at default accent
- Typing: placeholder hidden, text appears, character count hidden
- Near limit (>230 chars): subtle character count appears below input
- At limit (255 chars): input stops accepting characters, count shows "255/255"
- Submitting: brief button disable during optimistic add (< 100ms, usually invisible)
- Invalid (empty/whitespace): button visually disabled, Enter does nothing
**Actions:** Enter key submits. Button click submits. Input clears on success. Focus retained.
**Accessibility:** Input has `aria-label="Add a new task"`. Button has `type="submit"`. Character count is `aria-live="polite"`. Wrapped in `<form>` with `onSubmit`.
**Implementation:** Container: `bg-surface-raised rounded-lg p-4 flex gap-2`. Input: `flex-1 bg-transparent border border-border rounded-lg px-3 py-2 text-base text-text-primary placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/20`. Button: `px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover disabled:opacity-50`.

#### TodoList

**Purpose:** Container rendering the ordered list of todo cards.
**Anatomy:** Vertical stack of TodoItem components.
**Content:** Todo items ordered newest-first by creation date.
**States:**
- Populated: list of TodoItem cards
- Empty: renders EmptyState component instead
- Loading: renders LoadingSpinner component instead
**Accessibility:** `<ul role="list">` with `aria-label="Todo list"`. Each TodoItem is an `<li>`.
**Implementation:** `flex flex-col gap-2`. Conditional rendering: loading ? LoadingSpinner : todos.length === 0 ? EmptyState : list.

#### TodoItem

**Purpose:** Individual task card — the primary visual unit of the application.
**Anatomy:** Circular checkbox (left) + content block [title + timestamp] (centre) + delete button (right).
**Content:** Task title text. Relative timestamp ("just now", "2h ago", "yesterday"). Delete icon (x).
**States:**
- Active: full opacity, normal text, unchecked circle
- Completed: `opacity-60`, strikethrough text in text-muted, filled accent checkbox with checkmark
- Hover: subtle background shift, delete button fades in
- Focus-within: delete button visible (keyboard accessibility)
- Delete confirmation open: inline confirmation expands below task content
**Actions:** Checkbox click toggles completion. Delete button opens inline confirmation.
**Accessibility:** `<li>` element. Checkbox is `<button role="checkbox" aria-checked="true|false" aria-label="Mark [task] as complete">`. Delete button: `aria-label="Delete [task]"`. Timestamp: `<time datetime="ISO">` with `title` attribute showing full date.
**Implementation:** Container: `group bg-surface-raised rounded-lg py-3 px-4 flex items-center gap-3 transition-opacity`. Checkbox: `w-5 h-5 rounded-full border-2 border-border flex items-center justify-center`. Completed: `bg-accent border-accent` + checkmark SVG. Delete: `opacity-0 group-hover:opacity-100 focus:opacity-100`.

#### DeleteConfirmation

**Purpose:** Inline safeguard preventing accidental task deletion.
**Anatomy:** Question text + Delete button (danger) + Cancel button (neutral).
**Content:** "Delete this task?" + "Delete" + "Cancel".
**States:**
- Hidden: not rendered (default)
- Visible: expanded below task content within the TodoItem card
**Actions:** Delete confirms and triggers optimistic deletion. Cancel collapses. Escape key collapses.
**Accessibility:** When open, focus moves to the Delete button. Tab cycles between Delete and Cancel. Escape dismisses. `aria-live="assertive"` announces "Confirm deletion" when opened. On cancel, focus returns to the delete trigger button.
**Implementation:** Collapsible `div` within TodoItem. Buttons: Delete is `text-sm font-medium text-danger hover:bg-danger/10 px-3 py-1 rounded`. Cancel is `text-sm font-medium text-text-secondary hover:bg-surface px-3 py-1 rounded`.

#### EmptyState

**Purpose:** First impression for Marcus; guidance for Sarah on first visit or cleared list.
**Anatomy:** Muted icon + heading + body text.
**Content:** Icon: muted checkbox outline at large size. Heading: "No tasks yet". Body: "Add your first task above to get started."
**States:** Single state — displayed when todo list is empty and not loading.
**Accessibility:** Contained in a `<section aria-label="Empty state">`. Text is readable, not decorative.
**Implementation:** `text-center py-16 px-4`. Icon: `text-5xl opacity-20 mb-4`. Heading: `text-lg font-medium text-text-secondary mb-1`. Body: `text-sm text-text-muted`.

#### LoadingSpinner

**Purpose:** Indicates initial data fetch is in progress.
**Anatomy:** Loading skeleton mimicking TodoItem card shapes.
**Content:** 3-4 skeleton card shapes with placeholder bars for checkbox, title, and timestamp.
**States:** Single state — displayed during initial fetch only (not during mutations).
**Accessibility:** Container has `aria-busy="true"` and `aria-label="Loading tasks"`. Skeleton animation respects `prefers-reduced-motion` (static grey bars instead of shimmer).
**Implementation:** 3 skeleton cards: `bg-surface-raised rounded-lg py-3 px-4 animate-pulse` with grey placeholder bars.

#### ErrorMessage

**Purpose:** Persistent error display when initial data load fails.
**Anatomy:** Error icon + message text + Retry button.
**Content:** Message: "Unable to load your tasks. Please try again." Button: "Retry".
**States:**
- Visible: displayed when initial fetch fails
- Retrying: button shows loading state, message unchanged
**Accessibility:** `role="alert"` for immediate announcement. Retry button is focusable and labelled.
**Implementation:** `text-center py-16 px-4`. Message: `text-sm font-medium text-danger mb-4`. Retry: `px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium`.

#### Toast

**Purpose:** Transient notification for operation failures (optimistic update reverts).
**Anatomy:** Message text.
**Content:** Human-readable error messages: "Couldn't add task — please try again", "Couldn't update task", "Couldn't delete task — restored".
**States:**
- Hidden: not rendered
- Entering: fade-in + slide-up animation (150ms). Reduced-motion: instant appear.
- Visible: displayed for 5 seconds
- Exiting: fade-out animation (150ms). Reduced-motion: instant disappear.
**Accessibility:** `role="status"` with `aria-live="polite"`. Screen reader announces message on appear.
**Implementation:** `fixed bottom-4 left-1/2 -translate-x-1/2 bg-surface-raised border border-border rounded-lg shadow-lg px-4 py-3 text-sm text-text-primary z-50`.

### Component Implementation Strategy

**Build order (aligned with epic sequence):**

| Phase | Components | Depends On |
|-------|-----------|------------|
| Epic 1 (Backend) | None — backend only | — |
| Epic 2, Story 2.1 | AppHeader (shell only) | Design tokens in index.css |
| Epic 2, Story 2.3 | TodoInput, TodoList, TodoItem, EmptyState | Zustand store, API client |
| Epic 2, Story 2.4 | DeleteConfirmation (added to TodoItem) | TodoItem exists |
| Epic 2, Story 2.5 | LoadingSpinner, ErrorMessage, Toast | Zustand error state |
| Epic 2, Story 2.6 | Accessibility refinement pass on all | All components exist |

**Shared patterns across components:**
- All use semantic colour tokens (`text-text-primary`, `bg-surface-raised`, etc.)
- All interactive elements have custom focus rings (`ring-2 ring-accent ring-offset-2`)
- All transitions respect `prefers-reduced-motion`
- All text content uses Tailwind typography classes only (no custom CSS)
- All components are co-located with test files (e.g., `TodoItem.tsx` + `TodoItem.test.tsx`)

## UX Consistency Patterns

### Button Hierarchy

**Primary action (accent):** Used for the single most important action on screen. Only one primary button visible at a time.
- Appearance: `bg-accent text-white rounded-lg text-sm font-medium`
- Hover: `bg-accent-hover`
- Disabled: `opacity-50 cursor-not-allowed`
- Usage: `Add` button on `TodoInput`

**Danger action (destructive):** Used for irreversible or destructive actions. Always paired with a cancel option.
- Appearance: `text-danger text-sm font-medium`
- Hover: `bg-danger/10 rounded`
- Usage: `Delete` in `DeleteConfirmation`

**Neutral action (secondary):** Used for dismissive or cancel actions. Lower visual weight than primary.
- Appearance: `text-text-secondary text-sm font-medium`
- Hover: `bg-surface rounded`
- Usage: `Cancel` in `DeleteConfirmation`

**Ghost action (icon-only):** Used for inline actions that should not dominate the interface.
- Appearance: `text-text-muted opacity-0 group-hover:opacity-100 focus:opacity-100`
- Hover: `text-danger` (for delete) or `text-accent` (for other actions)
- Usage: delete icon (x) on `TodoItem`

**Rule:** No outlined buttons, no gradient buttons, no button variants beyond these four. Consistency over variety.

### Feedback Patterns

**Optimistic success (silent):**
- When: Any CRUD operation succeeds after optimistic update
- Feedback: None — the visual change already happened
- Duration: Instant (no success toast, no confirmation message)

**Operation failure (toast):**
- When: An optimistic update is reverted due to API failure
- Feedback: Toast notification at bottom-centre with human-readable message
- Duration: 5 seconds, auto-dismiss
- Tone: Calm colleague — "Couldn't add task — please try again"
- Not: Robot — "Error 500: POST /api/todos failed"
- Not: Patronising — "Oops! Something went wrong!"

**Initial load failure (blocking):**
- When: First fetch of todos fails
- Feedback: `ErrorMessage` component replaces the todo list area
- Duration: Persistent until user clicks Retry or refresh
- Content: "Unable to load your tasks. Please try again." + `Retry` button

**Validation prevention (silent):**
- When: User attempts to submit empty/whitespace input
- Feedback: Nothing happens — button is disabled, Enter does nothing
- No error message, no red border, no shake animation. Empty input is a non-event.

**Character limit (subtle):**
- When: User types beyond 230 characters
- Feedback: Small counter appears below input showing "235/255"
- At 255: input stops accepting characters
- Tone: Informative, not alarming. No red text until at limit.

### Form Patterns

**Single input form (`TodoInput`):**
- Submit via Enter key (primary) or click/tap the submit button (secondary)
- Input clears on successful submission
- Focus retained in input after submission
- No multi-field forms in V1

**Validation approach:**
- Client-side: prevent submission of empty/whitespace input (UX convenience only)
- Server-side: Zod validates all data (source of truth)
- No real-time validation (no "checking" states)
- No field-level error messages displayed to the user (server validation errors surface via toast)

**Input styling states:**
- Default: `border-border bg-transparent`
- Focused: `border-accent ring-2 ring-accent/20`
- Error state: not used visually; validation is prevention and toasts for failures

### State Patterns

**Loading state:**
- Trigger: Initial data fetch on app load
- Display: 3-4 skeleton cards mimicking `TodoItem` shape
- Duration: Until fetch completes
- Transition: Skeleton replaced by actual list or `ErrorMessage`
- Not used for: Individual mutations (create/toggle/delete use optimistic updates)

**Empty state:**
- Trigger: Todo list has zero items after a successful load
- Display: `EmptyState` component with icon, heading, and guidance
- Content: "No tasks yet" + "Add your first task above to get started."
- Returns when: Last todo is deleted
- Transition: Immediate swap when last item removed or first item added

**Error state:**
- Trigger: Initial fetch fails
- Display: `ErrorMessage` component with Retry button
- Scope: Replaces entire list area (blocking)
- Resolution: User clicks Retry, triggers re-fetch

**Populated state:**
- Trigger: Todo list has one or more items
- Display: `TodoList` with `TodoItem` cards
- Ordering: Newest first
- Mixed state: Active and completed items coexist in the same list

### Transition Patterns

**Card enter (new todo added):**
- Full motion: opacity 0→1 + translateY(-8px→0) over 150ms ease-out
- Reduced motion: instant opacity change only (no translate)

**Card exit (todo deleted):**
- Full motion: opacity 1→0 over 150ms ease-in, then remove from DOM
- Reduced motion: instant opacity 1→0 (no exit animation)

**Completion toggle:**
- Full motion: checkbox fill + text opacity shift over 150ms ease-in-out
- Reduced motion: instant state change

**Toast enter/exit:**
- Full motion: translateY(8px→0) + opacity 0→1 (enter), reverse for exit
- Reduced motion: instant appear/disappear

**Delete confirmation expand/collapse:**
- Full motion: opacity + height transition over 150ms ease-out
- Reduced motion: instant appear/disappear

**Universal animation rules:**
- Max duration: 200ms
- Easing: ease-out for enters, ease-in for exits, ease-in-out for state changes
- All transitions respect `prefers-reduced-motion: reduce`
- No looping animations anywhere
- No animation delays — start immediately

## Responsive Design & Accessibility

### Responsive Strategy

**Single-view, vertical-first layout.** The experience is one screen (no routing). All responsive work is about adapting spacing, density, and interaction affordances within that same single view.

**Desktop (1024px+):**
- Use the centered content container (`max-w-2xl`) to keep reading comfortable.
- Keep card spacing airy enough to feel premium (use the established list spacing and padding tokens from the design foundation).
- Prefer always-visible structure: header → input → list. No sidebars, no extra navigation chrome.

**Tablet (768px–1023px):**
- Maintain the single-column layout.
- Slightly reduce horizontal padding if needed to prevent cards from feeling overly wide.
- Keep touch targets large enough for direct tapping, even if the device has a keyboard/mouse.

**Mobile (320px–767px):**
- Keep single-column layout; cards should stack naturally with no horizontal scrolling.
- Ensure all interactive elements meet the minimum 44x44px touch target via padding and sizing (checkbox, delete, confirm buttons).
- Avoid hover-only affordances. On touch/pen devices, the delete trigger must be discoverable without relying on hover.

**Interaction affordance rule across devices:**
- Hover-capable devices: delete button can remain visually de-emphasized (e.g., show on hover/focus).
- Touch devices: delete button must be visible (or revealed by an explicit focus/press interaction) so users are not blocked by lack of hover.

### Breakpoint Strategy

Use the following breakpoint bands to drive layout decisions (aligned to typical device widths and the PRD matrix):
- Mobile: `320px–767px`
- Tablet: `768px–1023px`
- Desktop: `1024px+`

Implementation guidance:
- Use a **mobile-first** approach in CSS/media queries.
- Apply breakpoint changes only for layout affordances (padding/gaps, delete visibility behaviour) — not for core component structure (to avoid divergent UX).

### Accessibility Strategy

**WCAG target: WCAG 2.1 AA.** Accessibility is treated as a product quality signal, not a post-hoc audit.

Key accessibility requirements:
- **Semantic HTML first:** use `header`, `main`, `form`, `ul/li`, and `button` elements for native behaviour.
- **Keyboard navigation:** all core actions (create, toggle complete, delete + confirm/cancel) must be fully operable via `Tab`, `Enter`, and `Escape`.
- **Visible focus indicators:** consistent focus ring (accent-based) on every interactive element in both light and dark themes.
- **Screen reader compatibility:**
  - Todo checkbox exposes correct state via `role="checkbox"` and `aria-checked`.
  - Delete button has an explicit label (`aria-label="Delete <task title>"`).
  - Delete confirmation behaves as an expanded region (`aria-expanded`, focus moved into confirmation controls).
  - Dynamic messages (toasts and state changes) are announced using ARIA live regions (`role="status"` + `aria-live="polite"`, and assertive where appropriate).
- **Motion accessibility:** respect `prefers-reduced-motion`. Reduced motion must keep all meaning and state changes visible without animation delays.
- **Contrast compliance:** token-based colours are verified to meet AA contrast requirements in both themes. Completed vs active distinction must not rely on colour alone (strikethrough + muted typography).
- **Touch target sizes:** ensure minimum 44x44px hit areas and spacing for safe tapping.

### Testing Strategy

**Responsive testing:**
- Browser/device emulation at mobile/tablet/desktop bands.
- Verify: no horizontal scrolling, cards fit, buttons remain reachable, and spacing remains consistent.

**Accessibility testing (automated):**
- Run `axe-core` checks in CI via Playwright against key UI states in both light and dark modes.
- Required states for automated checks:
  - Initial empty state
  - Populated list (active + completed mix)
  - Delete confirmation open
  - Loading state (skeleton)
  - Initial load error state

**Accessibility testing (manual/assisted):**
- Keyboard-only walkthrough of the full lifecycle: add → complete → delete (confirm, then cancel) with focus correctly returned.
- Quick screen reader validation:
  - Checkbox announces completed state changes
  - Confirmation prompt announces when opened
  - Toast messages are read (polite live region)

**Reduced motion testing:**
- Emulate `prefers-reduced-motion: reduce` and confirm transitions become instant while retaining state clarity.

### Implementation Guidelines

**Responsive development:**
- Use relative units and Tailwind responsive utilities; avoid fixed heights that could clip content.
- Use mobile-first CSS. Only apply breakpoint overrides when they materially affect layout or affordances.
- Do not rely on hover for critical actions on touch devices.

**Accessibility development:**
- Ensure focus management for the delete confirmation:
  - Move focus into confirmation controls when opened
  - Return focus to the delete trigger when dismissed (cancel / Escape)
  - Support keyboard dismissal via `Escape`
- Ensure all state changes are announced where needed:
  - Toasts (`role="status"`, `aria-live="polite"`)
  - Confirmation open announcement (as appropriate for urgency)
- Maintain consistent focus ring styling across all tokens/themes.
