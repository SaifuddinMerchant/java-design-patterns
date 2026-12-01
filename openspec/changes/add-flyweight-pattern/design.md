# Design

## Context

See proposal.md for motivation. Labs use `*Lab.tsx` + content modules wired from `App.tsx`; Practice lives in `Practice.tsx` with `practiceQuestionCount` from `questions.length`. Simulations stay deterministic TypeScript with displayed equivalent Java. Reuse existing lab layout/CSS; no new npm dependencies. Catalog already lists Flyweight as a structural name but it is not in `available`.

## Goals / Non-Goals

**Goals:**

- Mirror the published lesson shell for Flyweight (tabs, lab chrome, concept + Java).
- Make sharing visible: planted count grows; shared TreeType count caps at two (Oak, Pine) on a fixed grid.
- Keep Practice in sync with a Flyweight scenario and an accurate question count.

**Non-Goals:**

- Three or more species, procedural terrain, or per-tree mutable health as primary features.
- Real heap/memory profiling or object-pool “reuse dead trees.”
- Optional GoF naming beyond lean Flyweight, Factory, and context.
- Implementing Singleton or Prototype lessons (only short concept contrasts).
- New npm dependencies, backends, or a shared simulation framework rewrite.

## Decisions

### 1. Domain: lean forest on a fixed grid

- **Choice:** Two types only (Oak, Pine); plant on empty cells of a fixed grid; extrinsic state is cell position; intrinsic state lives on shared TreeTypes.
- **Why:** Confirmed with product owner; matches product doc; grid makes “many positions, few types” obvious at a glance.
- **Alternatives considered:** Text glyphs (stronger editor story, weaker scene); particle pool (blurs into pooling); Integer-cache-only playground (too abstract as the main lab).

### 2. Factory create vs cache hit is first-class UI

- **Choice:** Live counters for planted trees and shared types; last-action message shows create vs cache hit when planting.
- **Why:** Without that signal, the lab looks like a tree painter, not Flyweight.
- **Alternatives considered:** Counts only (weaker); animated memory bars (overbuilt).

### 3. Module layout mirrors existing labs

- **Choice:** `FlyweightLab.tsx` + `flyweightContent.ts`, registered like Bridge/Strategy in `App.tsx`.
- **Why:** Consistent maintenance; reuse lab CSS grid/scene/controls/code-trace panels (CSS grid already fits a forest grid scene).
- **Alternatives considered:** Generic simulation framework (later).

### 4. Concept contrasts and JDK recognition

- **Choice:** Contrast Singleton (one instance of a type vs many contexts sharing intrinsic data) and Prototype (copy vs reuse); recognition via `Integer.valueOf()` / boxed-integer cache and `String.intern()`, with honesty that those are flyweight-like sharing.
- **Why:** Highest-confusion neighbors; product doc already names those JDK examples.

### 5. Practice append + count

- **Choice:** Add one Flyweight scenario (distractors e.g. Singleton, Prototype); keep header count from `questions.length`.
- **Why:** Publishing rule; tasks for this change stay self-contained.

## Risks / Trade-offs

- **[Risk] Looks like a painting toy** → Mitigation: Emphasize counters and create vs cache-hit in the trace and live Java.
- **[Risk] Confusion with Singleton** → Mitigation: Many planted trees; only types are shared—not “one tree.”
- **[Risk] Confusion with Prototype** → Mitigation: Planting reuses the type reference; no clone of intrinsic data.
- **[Trade-off] Fixed small grid vs large forest** → Acceptable; readability beats scale for teaching.

## Migration Plan

- Static frontend only: enable Flyweight in `available`, add lab + content, extend Practice, update README.
- Rollback: remove Flyweight from `available` and revert Practice/README; no data migration.

## Open Questions

- Exact grid size (e.g. 5×5 vs 6×6) can be chosen at implementation without changing specs.

## Resolved defaults

- **Reset:** Clears plantings and empties the factory cache so create vs cache-hit can be re-demoed after reset.
