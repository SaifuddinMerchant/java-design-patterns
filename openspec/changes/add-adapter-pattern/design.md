# Design

## Context

See proposal.md for motivation. Labs use `*Lab.tsx` + content modules wired from `App.tsx`; Practice lives in `Practice.tsx` with `practiceQuestionCount` from `questions.length`. Simulations stay deterministic TypeScript with displayed equivalent Java. Reuse existing lab layout/CSS; no new npm dependencies. Catalog already lists Adapter as a structural name but it is not in `available`. Bridge already contrasts Adapter in concept and Practice distractors. `add-state-pattern` may be in flight in parallel—append Adapter to Practice without assuming State is archived.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for Adapter (tabs, lab chrome, concept + Java).
- Make mismatch → reject and adapter → translate → success visible in one lean scene.
- Keep Practice in sync with an Adapter scenario and an accurate question count.

**Non-Goals:**

- Multi-region plug catalogs, two-way adapters, USB/data adapters, or real voltage math.
- Class Adapter via inheritance (object Adapter / composition only).
- Optional GoF naming beyond lean Target, Adaptee, and Adapter.
- Implementing Bridge, Facade, or State lessons (only short concept contrasts here; State is a separate change).
- New npm dependencies, backends, or a shared simulation framework rewrite.

## Decisions

### 1. Domain: travel power plug

- **Choice:** European socket as Target (`providePower` or equivalent), American plug as Adaptee (mismatched method), TravelAdapter implements Target and wraps the plug.
- **Why:** Confirmed with product owner; matches product-doc analogy; easiest visual “won't fit → adapter fits”; distinct from Bridge remotes, Strategy payments, and State vending.
- **Alternatives considered:** Legacy analytics SDK (more “enterprise,” weaker scene); media formats (blurs toward Strategy); Celsius/Fahrenheit (too thin).

### 2. Playground actions: try / attach / detach / reset

- **Choice:** Attempt power without adapter (reject); attach adapter; attempt power (success via translation); detach; reset. No multi-plug picker.
- **Why:** Minimal controls still prove Target vs Adaptee vs Adapter. Attach/detach is the structural counterpart to Strategy’s select/pay.
- **Alternatives considered:** Auto-attach only (weaker contrast); country dropdown (scope creep).

### 3. Module layout mirrors existing labs

- **Choice:** `AdapterLab.tsx` + `adapterContent.ts`, registered like Bridge/Strategy in `App.tsx`.
- **Why:** Consistent maintenance; reuse lab CSS grid/scene/controls/code-trace panels.
- **Alternatives considered:** Generic simulation framework (later).

### 4. Concept contrasts and JDK recognition

- **Choice:** Contrast Bridge (designed dual hierarchy vs after-the-fact patch) and Facade (simplify subsystem vs translate one interface); recognition via `InputStreamReader` and `Arrays.asList()`.
- **Why:** Product doc and Bridge lesson already set these neighbors; JDK examples are the strongest recognition hooks.

### 5. Practice append + count

- **Choice:** Add one Adapter scenario (distractors e.g. Bridge, Facade); keep header count from `questions.length`.
- **Why:** Publishing rule; Bridge Practice already uses Adapter as a distractor—Adapter scenario mirrors that distinction from the other side. Works alongside parallel State Practice edits if count is derived from array length.

## Risks / Trade-offs

- **[Risk] Confusion with Bridge** → Mitigation: Emphasize existing mismatched APIs; no dual hierarchy growth story in the playground.
- **[Risk] Confusion with Facade** → Mitigation: One plug, one socket, one translator—not “hide a home theater.”
- **[Risk] Metaphor without clear APIs** → Mitigation: Always show Target method vs adaptee method and the adapter’s forwarding call in live Java / trace.
- **[Risk] Parallel Practice edits with `add-state-pattern`** → Mitigation: Append Adapter idempotently; prefer `questions.length` for header copy.
- **[Trade-off] Toy travel metaphor vs legacy-SDK realism** → Acceptable; recognition section carries the Java realism.

## Migration Plan

- Static frontend only: enable Adapter in `available`, add lab + content, extend Practice, update README.
- Rollback: remove Adapter from `available` and revert Practice/README; no data migration.

## Open Questions

- Exact Target/Adaptee method names (`providePower` vs `supply` / `get120V`) are copy-level and can be chosen at implementation.
- Whether the hotel client is labeled “Hotel outlet” or “Appliance” is presentation-only.
