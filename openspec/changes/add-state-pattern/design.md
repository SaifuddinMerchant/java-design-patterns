# Design

## Context

See proposal.md for motivation. Labs use `*Lab.tsx` + content modules wired from `App.tsx`; Practice lives in `Practice.tsx` with `practiceQuestionCount` derived from `questions.length`. Simulations stay deterministic TypeScript with displayed equivalent Java. Reuse existing lab layout/CSS (Strategy/Mediator scene + controls pattern); no new npm dependencies. Catalog already lists State as a behavioral name but it is not in `available`.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for State (tabs, lab chrome, concept + Java).
- Make same-action / different-behavior visible via Idle → HasCoin → Sold → Idle/SoldOut.
- Keep Practice in sync with a State scenario and an accurate question count.

**Non-Goals:**

- Multi-coin change-making, multiple SKUs, or payment-method strategies inside the machine.
- Nested/hierarchical state machines or real workflow-engine integration.
- Optional GoF naming beyond lean Context and State (no separate curriculum track for every ConcreteState label).
- Implementing Strategy or Command lesson changes (only short concept contrasts).
- New npm dependencies, backends, or a shared simulation framework rewrite.

## Decisions

### 1. Domain: lean coin-slot vending machine

- **Choice:** One product, one coin equals one item; states Idle, HasCoin, Sold, SoldOut; actions insert, eject, select, reset.
- **Why:** Matches the product doc; strongest teaching of “same method, different outcome”; distinct from Strategy’s payment-method lab; Bridge/Mediator-sized control surface.
- **Alternatives considered:** Media player (too thin); document workflow (weaker same-action drama); TCP connection (too abstract).

### 2. Stock and SoldOut

- **Choice:** Small fixed initial stock (e.g. 1 or a few units chosen at implementation); successful select decrements; zero stock → SoldOut; Sold is a brief post-select state before returning Idle or SoldOut.
- **Why:** SoldOut proves rejected actions without adding refill UI complexity. Optional refill can stay out of v1 if reset restores stock.
- **Alternatives considered:** Infinite stock (loses SoldOut teaching beat); explicit refill button (nice polish, not required).

### 3. Module layout mirrors existing labs

- **Choice:** `StateLab.tsx` + `stateContent.ts`, registered like Strategy/Mediator in `App.tsx`.
- **Why:** Consistent maintenance; reuse lab CSS grid/scene/controls/code-trace panels.
- **Alternatives considered:** Generic simulation framework (later).

### 4. Concept contrasts and recognition

- **Choice:** Primary contrast with Strategy (client-chosen algorithm vs internal transitions); recognition via workflow / enum state-machine style APIs with honesty that many Java systems use enums + switches rather than State objects.
- **Why:** Strategy lesson already names State as the neighbor; honesty prevents overselling the pattern in every enum FSM.

### 5. Practice append + count

- **Choice:** Add one State scenario (distractors e.g. Strategy, Command); keep header count from `questions.length`.
- **Why:** Project rule that publishing a pattern keeps Practice in sync; Strategy practice already uses State as a distractor—State scenario should mirror that distinction from the other side.

## Risks / Trade-offs

- **[Risk] Confusion with Strategy** → Mitigation: Emphasize transitions after insert/select; learner does not “install HasCoin” the way they pick Credit Card.
- **[Risk] Overcomplicated machine** → Mitigation: Fixed one-coin/one-item rules; no change; no multi-product picker.
- **[Risk] Sold flicker too fast to notice** → Mitigation: Show Sold in outcome/trace and Java mirror even if UI returns quickly to Idle/SoldOut; keep last-message visible.
- **[Trade-off] Textbook vending domain** → Acceptable; familiarity beats novelty for State’s first lab.

## Migration Plan

- Static frontend only: enable State in `available`, add lab + content, extend Practice, update README.
- Rollback: remove State from `available` and revert Practice/README; no data migration.

## Open Questions

- Exact initial stock count (1 vs small N) can be chosen at implementation without changing specs.
- Whether Sold is shown as a transient highlight vs a clickable wait state is presentation-only.
