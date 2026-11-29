# Design

## Context

See proposal.md for motivation. Published lessons today are Singleton and Decorator; Builder, Bridge, and this Iterator change are parallel planning work. Labs use `*Lab.tsx` + content modules wired from `App.tsx`. Practice lives in `Practice.tsx` and must gain an Iterator scenario by default. Simulations stay deterministic TypeScript with displayed equivalent Java.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for Iterator (tabs, lab chrome, concept + Java).
- Make unidirectional traversal tangible: Next while `hasNext`, disable Next at end, Reset to restart.
- Show that the client depends on iterator operations, not playlist storage details.
- Keep Practice in sync with an Iterator scenario and accurate question count.

**Non-Goals:**

- Bidirectional / reverse iterators.
- `remove()` during iteration or fail-fast concurrent modification demos.
- Tree traversals or multiple traversal strategies on one aggregate.
- Audio playback or media APIs.
- New npm dependencies or a shared simulation framework rewrite.

## Decisions

### 1. Domain: music playlist

- **Choice:** Fixed small playlist (about 4–5 named tracks) as the aggregate.
- **Why:** Visual cursor/current-track scene; no collision with coffee, computer, config, or remote/device domains.
- **Alternatives considered:** Bookshelf (more textbook, less lively); flat file folder (closer to collections, weaker scene).

### 2. Unidirectional Next + Reset only

- **Choice:** Next advances; at end Next is disabled and only Reset works; Reset returns to start.
- **Why:** Mirrors a finished `while (hasNext)` loop stopping cleanly; teaches terminal state without reverse-iteration complexity.
- **Alternatives considered:** Previous button (bidirectional scope creep); auto-loop to start (hides the terminal `hasNext == false` beat).

### 3. Module layout mirrors existing labs

- **Choice:** `IteratorLab.tsx` + `iteratorContent.ts` (names may follow repo conventions), registered like Singleton/Decorator.
- **Why:** Consistent maintenance; reuse lab CSS grid/scene/controls/code panels.
- **Alternatives considered:** Generic simulation framework (later).

### 4. Lean anatomy

- **Choice:** Playlist (aggregate / Iterable), Iterator, concrete iterator, client—skip exotic GoF naming beyond what the scene needs.
- **Why:** Matches project preference for lean pattern casts.

### 5. JDK recognition is first-class

- **Choice:** Concept highlights `java.util.Iterator`, `Iterable`, and enhanced for-loop as the primary “where you’ve seen this.”
- **Why:** Strongest real-world anchor in the catalog for this pattern.

### 6. Practice append + derived count

- **Choice:** Add Iterator scenario (distractors e.g. Visitor, Factory Method); derive header count from `questions.length`.
- **Why:** Default Practice sync rule; avoids stale hard-coded counts across parallel pattern changes.

## Risks / Trade-offs

- **[Risk] Playground feels like a mere slideshow** → Mitigation: Concept and takeaway stress “client never sees Song[]”; Java panel shows hasNext/next, not index arithmetic.
- **[Risk] Confusion with Visitor** → Mitigation: Short contrast—Iterator accesses elements; Visitor adds operations over a structure.
- **[Risk] Parallel Practice edits with other in-flight pattern changes** → Mitigation: Append Iterator question idempotently; prefer array-length for header copy.
- **[Trade-off] No reverse iteration** → Slightly less complete vs some textbooks; clearer terminal-state teaching for v1.

## Migration Plan

- Static frontend only: enable Iterator in `available`, add lab + content, extend Practice, update README.
- Rollback: remove Iterator from `available` and revert Practice/README; no data migration.

## Open Questions

- Exact track titles and playlist length (4 vs 5) can be chosen at implementation time.
- Whether the Java tab highlights the active hasNext/next lines during each Next click can follow Decorator’s stepper depth if time allows; specs require consistency with unidirectional style, not a mandatory stepper UI.
