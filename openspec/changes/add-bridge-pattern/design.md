# Design

## Context

See proposal.md for motivation. Published lessons today are Singleton and Decorator (`*Lab.tsx` + content modules, wired from `App.tsx`). Practice lives in `Practice.tsx`. `add-builder-pattern` is a parallel in-flight change that also extends Practice; this Bridge change should append a Bridge scenario without assuming Builder is already archived. Simulations stay deterministic TypeScript with displayed equivalent Java.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for Bridge (tabs, lab chrome, concept + Java).
- Make independent variation visible: swap remote or device without rewriting the other side’s types.
- Teach mute as a refined remote feature built on the existing device volume API.
- Keep Practice in sync with a Bridge scenario and an accurate question count.

**Non-Goals:**

- Shape/renderer or JDBC-driver as the primary playground domain.
- Expanding the Device API mid-lab (e.g. device-native `mute()`).
- Optional GoF naming beyond lean Remote (abstraction) and Device (implementor) roles—no separate “RefinedAbstraction” curriculum track.
- Implementing the Facade lesson (only a short concept contrast about the universal-remote metaphor).
- New npm dependencies, backends, or a shared simulation framework rewrite.

## Decisions

### 1. Domain: remote + TV/Radio

- **Choice:** Basic and Advanced remotes; TV and Radio devices.
- **Why:** Matches the product doc, supports a clear interactive scene, and demonstrates “new remote without touching device classes” via mute → `setVolume(0)`.
- **Alternatives considered:** Shape + renderer (cleaner vs Facade metaphor, less visceral); notification channels (modern, weaker physical scene).

### 2. Mute demonstrates stable implementor API

- **Choice:** Advanced remote mute delegates to volume zero on the Device API.
- **Why:** Answers the learner question “won’t a new remote force device changes?” with a concrete counterexample.
- **Alternatives considered:** Add `mute()` to Device (teaches API growth, muddies the “devices untouched” beat).

### 3. Module layout mirrors existing labs

- **Choice:** `BridgeLab.tsx` + `bridgeContent.ts` (names may follow repo conventions), registered like Singleton/Decorator.
- **Why:** Consistent maintenance; reuse lab CSS grid/scene/controls/code panels.
- **Alternatives considered:** Generic simulation framework (later).

### 4. Facade metaphor handled in copy only

- **Choice:** Concept tab notes that Facade’s “universal remote” analogy means subsystem simplification, not Bridge’s dual hierarchy.
- **Why:** Same household metaphor appears in the product doc for Facade; a sentence prevents pattern blending without building Facade now.

### 5. Practice append + count

- **Choice:** Add one Bridge scenario (distractors e.g. Adapter, Decorator); update header count to the full published scenario list size at implementation time.
- **Why:** Matches project rule that publishing a pattern keeps Practice in sync; works whether Builder has shipped yet or not if count is derived from the question array length.

### 6. Recognition guidance

- **Choice:** Concept explains the idea of independently extensible abstraction/implementor pairs; avoid forcing a weak JDK one-to-one if none is crisp—prefer honest “design principle you’ve seen in drivers/UI toolkits” over a fake canonical API.
- **Why:** Product doc lists principle-level Java examples for Bridge, not a single flagship class like `HttpRequest.Builder`.

## Risks / Trade-offs

- **[Risk] Confusion with Adapter** → Mitigation: Concept contrast—Adapter repairs incompatible APIs; Bridge is designed dual hierarchy.
- **[Risk] Confusion with Decorator** → Mitigation: Diagram shows Remote → Device link, not a wrapper chain; takeaway is independent hierarchies, not stacked responsibilities.
- **[Risk] Confusion with Facade via “remote” metaphor** → Mitigation: Explicit one-paragraph distinction; keep Bridge UI labeled as remote–device pairing, not “universal remote.”
- **[Risk] Parallel Practice edits with `add-builder-pattern`** → Mitigation: Append Bridge question idempotently; prefer `questions.length` for header copy to avoid hard-coded stale counts.
- **[Trade-off] Weaker JDK recognition than Decorator/Builder** → Acceptable; prioritize correct intent over a forced library example.

## Migration Plan

- Static frontend only: enable Bridge in `available`, add lab + content, extend Practice, update README.
- Rollback: remove Bridge from `available` and revert Practice/README; no data migration.

## Open Questions

- Exact default pairing on first load (e.g. Basic + TV) can be chosen at implementation time.
- Whether the playground includes a stepped execution trace for `power()` / `setVolume()` can follow Decorator’s depth if time allows; specs require visible delegation and state updates, not a mandatory stepper.
