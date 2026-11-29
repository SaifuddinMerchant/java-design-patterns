# Design

## Context

See proposal.md for motivation. The app already ships Singleton and Decorator as self-contained labs (`SingletonLab.tsx` / `singletonContent.ts`, `CoffeeLab.tsx` / `content.ts`) selected from `App.tsx` via an `available` set and a `lessons` metadata map. Practice questions live in `Practice.tsx`. Simulations are deterministic TypeScript; Java is displayed as an equivalent, not executed. Stack remains React, TypeScript, Vite, npm, and plain CSS with no new dependencies.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell (tabs, lab chrome, concept + Java panels) for Builder.
- Keep simulation state and Java string generation in a dedicated content module, parallel to Singleton/Decorator.
- Make `build()` always succeed with defaults so the lab stays friendly and focused on construction flow.
- Keep Practice in sync by adding one Builder scenario and updating the question count copy.

**Non-Goals:**

- Teaching or implementing a separate Director role (or multiple concrete builders); the lesson covers Builder, Product (`Computer`), and client fluent usage only.
- Failing validation when parts are missing.
- HttpRequest as the primary playground domain.
- Food/coffee analogies (reserved for Decorator).
- New UI libraries, routing, state libraries, or backend services.
- Publishing any pattern beyond Builder in this change.

## Decisions

### 1. Domain: computer configuration

- **Choice:** Primary playground is a custom PC (CPU, RAM, storage, optional GPU).
- **Why:** Matches the product doc, is visually assemblable, and avoids colliding with Decorator’s coffee wrapping metaphor.
- **Alternatives considered:** HttpRequest-first lab (stronger JDK fidelity, weaker visual scene); meal/pizza builder (textbook familiarity, high confusion with Decorator).

### 2. Defaults instead of validation errors

- **Choice:** Unset CPU/RAM/storage resolve to defaults on `build()`; unset GPU means no GPU.
- **Proposed defaults:** CPU `Intel i5`, RAM `16 GB`, Storage `512GB SSD`, GPU absent.
- **Why:** Emphasizes “product appears at build” without error-handling UX in v1.
- **Alternatives considered:** Block `build()` until required parts are set (stronger invariants, more friction for a first lesson).

### 3. Module layout mirrors existing labs

- **Choice:** `BuilderLab.tsx` + `builderContent.ts` (names can follow repo conventions), registered in `App.tsx` like Singleton/Decorator.
- **Why:** Lowest cognitive load for maintainers; reuse CSS patterns (`lab`, `coffee-grid`, scene/controls columns, code panel).
- **Alternatives considered:** Shared generic simulation framework (valuable later, out of scope for this change).

### 4. Practice question as a third scenario in the existing list

- **Choice:** Append a Builder scenario to `Practice.tsx` with distractors such as Factory Method and Decorator; keep randomized order; update header copy from “2 questions” to “3 questions”.
- **Why:** Practice already randomizes and gives per-choice feedback; no new practice infrastructure needed.
- **Alternatives considered:** Separate Builder-only quiz page (unnecessary split).

### 5. Recognition example

- **Choice:** Concept tab uses `HttpRequest.newBuilder()...build()` as the primary “where you’ve seen this” example; mention Lombok `@Builder` only briefly if at all.
- **Why:** Authentic JDK API; playground stays visual while recognition stays real-world Java.

## Risks / Trade-offs

- **[Risk] Learners confuse Builder “assembly” with Decorator “layering”** → Mitigation: Explicit concept contrast; never use food domain; takeaway that the product is incomplete until `build()`.
- **[Risk] Defaults hide the idea of required fields** → Mitigation: Concept copy states which parts are conceptually required and that defaults stand in for omitted choices; optional GPU stays visibly optional.
- **[Risk] CSS/lab layout drift from Singleton/Decorator** → Mitigation: Reuse existing lab class names and grid structure; prefer copy/adapt over new visual system.

## Migration Plan

- Ship as a static frontend change only: enable Builder in `available`, add lab + content, extend Practice, update README.
- Rollback: remove Builder from `available` and revert Practice/README if needed; no data migration.

## Open Questions

- Exact default label strings and GPU option list can be finalized during implementation without changing requirements.
- Whether Java-tab highlighting should step through builder method calls (like Decorator’s `cost()` trace) can follow Decorator’s depth if time allows; specs only require configuration-mirrored Java, not a stepped execution trace.
