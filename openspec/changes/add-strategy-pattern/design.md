# Design

## Context

See proposal.md for motivation. Labs use `*Lab.tsx` + content modules wired from `App.tsx`; Practice lives in `Practice.tsx`. `add-mediator-pattern` may be in flight in parallel—append Strategy to Practice without assuming Mediator is archived. Simulations stay deterministic TypeScript with displayed equivalent Java. Reuse existing lab layout/CSS; no new npm dependencies.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for Strategy (tabs, lab chrome, concept + Java).
- Make algorithm swap visible: same checkout context, different payment strategy on Pay.
- Keep Practice in sync with a Strategy scenario and an accurate question count.

**Non-Goals:**

- Real payment gateways, refunds, multi-currency, or editable cart totals as primary features.
- Additional strategy families (shipping, tax) in the same lab.
- Optional GoF naming beyond lean Context and Strategy (no separate “ConcreteStrategy” curriculum track).
- Implementing State or Command lessons (only short concept contrasts).
- New npm dependencies, backends, or a shared simulation framework rewrite.

## Decisions

### 1. Domain: checkout payment methods

- **Choice:** Credit Card, PayPal, and Wallet as three concrete strategies; checkout as context; fixed pay amount.
- **Why:** Matches the product doc; instantly familiar; Bridge-sized controls (pick + pay + reset); no collision with coffee, computer, remotes, playlist, or ATC domains.
- **Alternatives considered:** Sorting comparators as the playground (excellent JDK tie-in, weaker physical scene); shipping calculators (similar, less iconic than payments).

### 2. Fixed amount, select + pay

- **Choice:** One fixed amount (chosen at implementation); learner selects strategy then pays; outcome and trace show which strategy ran.
- **Why:** Keeps the lesson on interchangeability, not on form input. Amount editing was floated as optional and is out of scope for v1.
- **Alternatives considered:** Amount slider (nice polish, not required to teach Strategy).

### 3. Module layout mirrors existing labs

- **Choice:** `StrategyLab.tsx` + `strategyContent.ts` (names may follow repo conventions), registered like Bridge/Builder.
- **Why:** Consistent maintenance; reuse lab CSS grid/scene/controls/code-trace panels.
- **Alternatives considered:** Generic simulation framework (later).

### 4. Concept contrasts and JDK recognition

- **Choice:** Concept contrasts State (internal-state-driven behavior vs client-chosen algorithm) and Command (request object vs interchangeable algorithm); recognition via `Comparator` / `Collections.sort` (or equivalent sorting API).
- **Why:** Product doc already pairs Strategy with payment simulation and Comparator recognition; those are the highest-value teaching neighbors.

### 5. Practice append + count

- **Choice:** Add one Strategy scenario (distractors e.g. State, Command); derive header count from the questions array length.
- **Why:** Project rule that publishing a pattern keeps Practice in sync; works alongside parallel Mediator Practice edits if count is derived from array length.

## Risks / Trade-offs

- **[Risk] Confusion with State** → Mitigation: Emphasize that the learner/client chooses the strategy; checkout does not flip strategies because of internal state transitions.
- **[Risk] Confusion with Command** → Mitigation: Pay has no undo stack; strategies are “how to pay,” not queued requests.
- **[Risk] Parallel Practice edits with `add-mediator-pattern`** → Mitigation: Append Strategy idempotently; prefer `questions.length` for header copy.
- **[Trade-off] Payment scene over Comparator playground** → Acceptable; Comparator stays first-class in concept/recognition while the playground stays visceral.

## Migration Plan

- Static frontend only: enable Strategy in `available`, add lab + content, extend Practice, update README.
- Rollback: remove Strategy from `available` and revert Practice/README; no data migration.

## Open Questions

- Exact fixed amount and default selected strategy on first load can be chosen at implementation time.
- Whether Wallet is labeled “Wallet” or “Apple Pay” is copy-only and does not change specs.
