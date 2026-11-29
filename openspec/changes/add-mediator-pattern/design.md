# Design

## Context

See proposal.md for motivation. Published lessons follow `*Lab.tsx` + content modules wired from `App.tsx`, with Practice in `Practice.tsx`. Simulations stay deterministic TypeScript with displayed equivalent Java. Reuse existing lab layout/CSS; no new npm dependencies.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for Mediator (tabs, lab chrome, concept + Java).
- Make star-topology coordination visible: three planes talk only to the tower; grant / short-queue / deny / promote on one runway.
- Keep Practice in sync with a Mediator scenario and an accurate question count.

**Non-Goals:**

- Separate takeoff action set, multi-runway scheduling, or a full ATC simulator.
- Chat-room or form-dialog as the primary playground domain.
- Optional GoF naming beyond lean Mediator and Colleague (no ConcreteMediator curriculum track).
- Implementing Observer or Facade lessons (only short concept contrasts).
- New npm dependencies, backends, or a shared simulation framework rewrite.

## Decisions

### 1. Domain: air traffic control tower

- **Choice:** Three fixed planes, one runway, short FIFO landing queue; actions `requestLanding` and `clearRunway`.
- **Why:** Explored and confirmed with the product owner; star topology sells Mediator at a glance; queue makes the tower decide, not just forward; avoids Facade’s home-theater and Observer’s notify stories.
- **Alternatives considered:** Chat room (familiar, easy Observer confusion); booking/settings dialog (canonical GoF, quieter visually); grant/deny only without queue (simpler, less coordination drama).

### 2. Short queue rules

- **Choice:** Runway holds at most one plane. Queue is a short FIFO (implementation may use capacity 1 or 2). `requestLanding`: free → grant; busy with queue room → enqueue; busy and full → deny. `clearRunway`: release occupant; if queue nonempty → grant next; else runway free.
- **Why:** Rich enough to show coordination; small enough for Bridge-sized playground complexity.
- **Alternatives considered:** Unlimited queue (hides deny); no queue (weaker “rules live in mediator” beat).

### 3. Module layout mirrors existing labs

- **Choice:** `MediatorLab.tsx` + `mediatorContent.ts` (names may follow repo conventions), registered like Bridge/Builder.
- **Why:** Consistent maintenance; reuse lab CSS grid/scene/controls/code-trace panels.
- **Alternatives considered:** Generic simulation framework (later).

### 4. Concept contrasts in copy

- **Choice:** Concept tab contrasts Observer (broadcast notify vs coordinated decisions) and Facade (external simplify vs peer coordination); call out god-object risk under when-not-to-use.
- **Why:** Highest confusion neighbors for Mediator; keeps scope to copy, not new lessons.

### 5. Practice append + count

- **Choice:** Add one Mediator scenario (distractors e.g. Observer, Facade); derive header count from the questions array length.
- **Why:** Project rule that publishing a pattern keeps Practice in sync.

### 6. Recognition guidance

- **Choice:** Teach the coordinator shape honestly; note that Spring events / EventBus-style APIs are often closer to Observer than classic Mediator; avoid inventing a weak JDK one-to-one.
- **Why:** Mediator is thinner in the JDK than Decorator or Iterator; honesty beats a forced library example.

## Risks / Trade-offs

- **[Risk] Confusion with Observer** → Mitigation: Trace shows directed grant/queue/promote decisions, not fan-out notify; concept contrast.
- **[Risk] Confusion with Facade via “central object”** → Mitigation: Emphasize peers registering with the tower, not an outside client hiding a subsystem.
- **[Risk] Learners think Mediator “is about queues”** → Mitigation: Concept states the queue is ATC domain logic living in the mediator, not part of the pattern definition.
- **[Trade-off] Weaker JDK recognition than Iterator/Builder** → Acceptable; prioritize correct intent.
- **[Trade-off] Short queue capacity chosen at implementation** → Specs require short queue with deny-when-full; exact capacity 1 vs 2 is an implementation detail.

## Migration Plan

- Static frontend only: enable Mediator in `available`, add lab + content, extend Practice, update README.
- Rollback: remove Mediator from `available` and revert Practice/README; no data migration.

## Open Questions

- Exact short-queue capacity (1 vs 2) and initial default state (all airborne / runway free) can be chosen at implementation time without changing specs.
- Visual density of the tower scene can follow Bridge’s lab chrome; a full radar animation is not required.
