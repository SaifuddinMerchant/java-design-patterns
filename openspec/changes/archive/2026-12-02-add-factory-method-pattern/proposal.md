# Proposal

## Why

Factory Method is listed as the second creational pattern and the product doc names "Logistics transport creation" for it, but the site has no lesson yet. Singleton and Builder are already published, and Builder's concept content points readers at Factory Method for contrast. Learners need an interactive way to see a creator subclass decide which product to create while the shared workflow stays untouched.

## What Changes

- Add a Factory Method lesson using a **logistics transport** domain: a `Logistics` creator with a shared `planDelivery()` and an abstract `createTransport()`, with Road (Truck) and Sea (Ship) as the starting creators. The lesson uses the same Playground / The concept / Java implementation tabs as other published lessons.
- Provide a playground where the learner picks Road or Sea logistics, runs Plan delivery, and sees an execution trace (`planDelivery()` → `createTransport()` in the chosen subclass → `new Truck()` or `new Ship()` → `deliver()`), an object diagram with the active path highlighted, and live client Java. The learner can also reset.
- Add an extension toggle that introduces Rail (`RailLogistics` / `Train`) as a new creator subclass, showing the shared `Logistics.planDelivery()` is not edited.
- Add concept content:
  - the problem of branching on transport type in client code;
  - a non-UI real-world analogy;
  - lean anatomy of Product, ConcreteProduct, Creator, ConcreteCreator, and Client;
  - when to use and when not to use, including that a plain `switch` or enum factory is often enough;
  - contrasts with Builder, Abstract Factory, and static factory methods (not GoF Factory Method);
  - Java recognition via `Collection.iterator()` / `Iterable.iterator()` and `URL.openConnection()`, with `Calendar.getInstance()` shown only as a static-factory contrast.
- Show equivalent Java that mirrors the current logistics choice and whether Rail has been added.
- Enable Factory Method in the pattern catalog (creational, number `02`).
- Add a Practice scenario whose correct answer is Factory Method, and keep the Practice question count aligned with the published set.
- Update the README to list Factory Method among available lessons.

## Capabilities

### New Capabilities

- `factory-method-pattern`: Interactive Factory Method lesson (logistics transport playground with extension toggle, concept content, equivalent Java) plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add a Factory Method scenario question and keep the Practice summary count aligned with the published-pattern set.

## Impact

- Frontend: Factory Method lab and content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README, plus any small CSS additions that reuse the existing lab layout.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope:
  - a before/after if/else comparison toggle;
  - a Factory Method versus Abstract Factory comparison lab (Pattern Comparison Lab is a later phase);
  - multiple products per creator or product families (Abstract Factory territory);
  - parameterized or registry-based factories;
  - real shipping data, pricing, or routing;
  - Spring `FactoryBean` or other framework-specific coverage;
  - publishing patterns other than Factory Method;
  - changes to other lessons beyond updating the Factory Method contrasts they already mention.
