# Proposal

## Why

Flyweight is listed in the structural catalog and featured in the product doc (forest with shared tree resources + `Integer.valueOf()` / `String.intern()`), but the site has no interactive lesson yet. Learners need to see **many contexts share few intrinsic objects**—distinct from Singleton’s single instance and from Prototype’s per-object copies.

## What Changes

- Add a Flyweight pattern lesson using a **lean forest** domain: two tree types (Oak, Pine) planted on a fixed grid, matching the Playground / The concept / Java implementation tab structure.
- Provide a playground where learners choose a type, plant on empty grid cells, observe that planted-tree count grows while shared TreeType count stays at two, and reset the lab.
- Add concept content: duplicated heavy state without sharing, lean Flyweight / Factory / context anatomy, when to use / not use, contrasts with Singleton and Prototype, and JDK recognition via `Integer.valueOf()` caching and `String.intern()`.
- Show equivalent Java that mirrors the current grid plantings and factory cache.
- Enable Flyweight in the pattern catalog.
- Add a Practice scenario whose correct answer is Flyweight, and keep the Practice question count aligned with the published set.
- Update README to list Flyweight among available lessons.

## Capabilities

### New Capabilities

- `flyweight-pattern`: Interactive Flyweight lesson—forest grid playground, concept content, equivalent Java—plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add a Flyweight scenario question and keep Practice summary count aligned with the published-pattern set.

## Impact

- Frontend: Flyweight lab/content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope: three or more species, procedural terrain, per-tree mutable health as a primary feature, real memory profiling, object-pool “reuse dead trees,” publishing patterns other than Flyweight, Singleton or Prototype lesson rewrites beyond short concept contrasts.
