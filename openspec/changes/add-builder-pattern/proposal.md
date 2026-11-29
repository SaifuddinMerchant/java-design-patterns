# Proposal

## Why

Singleton and Decorator are published lessons, but Builder—called out in the product catalog and Phase 3—has no interactive page yet. Learners need a creational counterpart that shows incremental construction of a complex object, distinct from Decorator wrapping and Singleton instance control.

## What Changes

- Add a Builder pattern lesson using a **computer configuration** domain, matching the existing Playground / The concept / Java implementation tab structure.
- Provide an interactive playground where users choose CPU, RAM, storage, and optional GPU; fluent Java updates live; `build()` always produces a valid `Computer` with defaults for unset parts.
- Add concept content: telescoping-constructor problem, PC-shop analogy, pattern anatomy (Builder + Product + client; no Director in v1), when to use / not use, Builder vs Factory Method, and JDK recognition via `HttpRequest.Builder`.
- Generate a minimal equivalent Java implementation that mirrors the current playground configuration.
- Enable Builder in the sidebar catalog alongside Singleton and Decorator.
- Add a third Practice scenario question whose correct answer is Builder.
- Update README to list Builder among available lessons.

## Capabilities

### New Capabilities

- `builder-pattern`: Interactive Builder lesson—computer-configuration playground, concept content, and equivalent Java—plus catalog availability for the pattern.
- `scenario-practice`: Scenario-based Practice page behavior, including a Builder question alongside the existing Decorator and Singleton scenarios.

### Modified Capabilities

- (none — no existing specs)

## Impact

- Frontend: new Builder lab/content modules, wire-up in `App.tsx` (catalog + lesson routing), `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, routing libraries, or backend changes.
- Out of scope: Director / multiple concrete builders, build-time validation failures, food-domain analogies, HttpRequest as the primary playground scene, other unpublished patterns.
