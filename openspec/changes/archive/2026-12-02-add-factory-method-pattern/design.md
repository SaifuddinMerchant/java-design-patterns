# Design

## Context

See proposal.md for motivation. Labs use `*Lab.tsx` plus content modules wired from `App.tsx`; Practice lives in `Practice.tsx` with `practiceQuestionCount` derived from `questions.length`. Simulations stay deterministic TypeScript with displayed equivalent Java. Factory Method is already named in the catalog groups but is not in `available`. Builder, Singleton, and the Practice distractors already reference Factory Method as a contrast, so the lesson should answer those claims from its own side.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for Factory Method (tabs, lab chrome, concept, Java).
- Make the Creator/ConcreteCreator split visible: one shared `planDelivery()`, one overridable creation step, and a trace that shows the subclass choosing the product.
- Show extension by adding a creator (Rail) without touching the shared creator code.
- Keep Practice in sync with a Factory Method scenario and an accurate question count.

**Non-Goals:**

- A before/after if/else toggle.
- Abstract Factory product families, parameterized or registry-based factories.
- A comparison lab or Spring `FactoryBean` coverage.
- Optional GoF naming beyond lean Product, Creator, and Client (no separate walkthrough of every ConcreteProduct/ConcreteCreator label).
- New npm dependencies, backends, or a shared simulation framework rewrite.

## Decisions

### 1. Domain: logistics transport

- **Choice:** `Logistics` creator with a shared `planDelivery()` that calls an abstract `createTransport()`; Road creates `Truck`, Sea creates `Ship`, and the extension adds Rail creating `Train`. All products implement `Transport.deliver()`.
- **Why:** Matches the product doc; shows the template-like creator that makes Factory Method more than "a method that returns an object"; does not overlap with other labs' domains.
- **Alternatives considered:** Notification channels (close to Strategy's choose-a-method feel); document editors (close to the GoF text but weaker visual scene); UI dialogs or buttons (reserved for Abstract Factory).

### 2. Extension toggle adds Rail

- **Choice:** A single "Add Rail logistics" control that makes `RailLogistics` / `Train` selectable and shows a message that `Logistics.planDelivery()` was not edited. Reset removes Rail.
- **Why:** Makes "open for extension" observable instead of only stated, at small UI cost.
- **Alternatives considered:** Air (echoes the Mediator air-traffic lesson); Drone (less recognizable); no extension (loses the main benefit).

### 3. Trace and diagram

- **Choice:** Trace steps run in order: `planDelivery()` (shared) → `createTransport()` (creator-specific) → `new Truck()` / `new Ship()` / `new Train()` → `deliver()`. The object diagram highlights the active creator and product, and gray-marks unselected creators. Shared steps are labelled as shared so learners see what does not change.
- **Why:** Matches the doc's execution visualization and object-relationship diagram guidance, and keeps the state model a small deterministic function of the selection and the Rail flag.

### 4. Module layout mirrors existing labs

- **Choice:** `FactoryMethodLab.tsx` plus `factoryMethodContent.ts` exporting participants, trace generation, live client Java, and complete Java source, registered like Flyweight and State in `App.tsx` as number `02`, `Creational`.
- **Why:** Consistent maintenance; reuses lab grid, scene, controls, and code-trace panels with minimal new CSS.
- **Alternatives considered:** Generic simulation framework (later phase).

### 5. Concept contrasts and recognition

- **Choice:** Contrast with Builder (one-call subclass-chosen type vs incremental assembly), Abstract Factory (one product vs related families), and static factory methods. Recognition uses `Collection.iterator()` / `Iterable.iterator()` and `URL.openConnection()` as Factory Method-style, and `Calendar.getInstance()` as a static factory contrast only. "When not to use" calls out that a plain `switch` or enum factory is often enough.
- **Why:** Honest about the common confusion between GoF Factory Method and static factories, and ties back to the Iterator lesson.
- **Risk of overclaiming:** Describe `URL.openConnection()` as handler-driven product creation, and note differences from the canonical GoF shape.

### 6. Practice scenario

- **Choice:** Add one scenario in a different domain from the lab (for example, a document application whose base class runs open/save steps while each application subclass decides which document type to create), with Builder and Abstract Factory as distractors and corrective feedback for each.
- **Why:** Tests recognition rather than recall of the lab; Builder already points at Factory Method, so this mirrors the distinction from the other side. Abstract Factory is an unpublished name, as Visitor, Prototype, and Proxy already are in existing distractors.
- **Count:** Keep the header derived from `questions.length`.

## Risks / Trade-offs

- **[Risk] Learners think Factory Method is just a static `create()` method** → Mitigation: Concept tab states the static-factory distinction, and the playground shows an overridden creation step inside a shared workflow.
- **[Risk] Trace feels like Template Method** → Mitigation: Acknowledge the relationship in the concept text (Factory Method is often a step in a template method) while keeping the focus on which product gets created.
- **[Risk] Rail toggle adds UI state complexity** → Mitigation: One boolean, cleared by reset; Java and trace derive from it.
- **[Trade-off] Textbook logistics domain** → Acceptable; it is the domain the product doc already specifies.

## Migration Plan

- Static frontend only: enable Factory Method in `available`, add lab and content, extend Practice, update README.
- Rollback: remove Factory Method from `available` and revert Practice and README; no data migration.

## Open Questions

- Exact UI treatment of the object diagram (static boxes vs animated highlight) can be chosen at implementation, reusing existing lab styling.
