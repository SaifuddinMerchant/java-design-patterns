# Proposal

## Why

Iterator is listed in the behavioral catalog and is one of the patterns learners already use daily in Java, but the site has no interactive lesson yet. Learners need a playground that shows sequential access without exposing collection internals—distinct from visiting/operating on a structure and from creation-focused patterns.

## What Changes

- Add an Iterator pattern lesson using a **music playlist** domain, matching the Playground / The concept / Java implementation tab structure.
- Provide a unidirectional playground: Next advances while tracks remain; at the end of the playlist Next is disabled and only Reset returns the cursor to the start.
- Add concept content: why clients should not depend on internal storage, lean anatomy (playlist aggregate, iterator, client), when to use / not use, brief contrast with Visitor, and JDK recognition via `Iterator`, `Iterable`, and the enhanced for-loop.
- Show equivalent Java that mirrors the current iterator position and traversal style.
- Enable Iterator in the pattern catalog.
- Add a Practice scenario whose correct answer is Iterator, and update the Practice question count for the published set.
- Update README to list Iterator among available lessons.

## Capabilities

### New Capabilities

- `iterator-pattern`: Interactive Iterator lesson—playlist playground, concept content, and equivalent Java—plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add an Iterator scenario question and keep Practice summary count aligned with the published-pattern set.

## Impact

- Frontend: Iterator lab/content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope: reverse/bidirectional iteration, mid-traversal `remove()`, fail-fast concurrent modification deep dive, tree traversals, multiple iterator strategies on one aggregate, publishing patterns other than Iterator.
