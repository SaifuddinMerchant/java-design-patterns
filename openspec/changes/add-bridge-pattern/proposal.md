# Proposal

## Why

Bridge is listed in the structural catalog but has no lesson yet. Learners need an interactive way to see how an abstraction and its implementation can vary independently—distinct from Decorator wrapping and from Adapter’s after-the-fact compatibility.

## What Changes

- Add a Bridge pattern lesson using a **remote control + device** domain (TV and Radio), matching the Playground / The concept / Java implementation tab structure.
- Provide a playground where learners pair a remote (Basic or Advanced) with a device, operate power/volume/mute, and see the remote delegate through a shared device API; Advanced `mute` uses existing `setVolume(0)` so devices need not change.
- Add concept content: subclass-explosion problem, lean anatomy (Remote abstraction, Device implementor, concrete remotes/devices), when to use / not use, contrasts with Adapter and Decorator, brief note vs Facade’s “universal remote” metaphor, and recognition guidance for independently extensible abstractions.
- Show equivalent Java that mirrors the current remote–device pairing.
- Enable Bridge in the pattern catalog.
- Add a Practice scenario whose correct answer is Bridge, and update the Practice question count for the published set.
- Update README to list Bridge among available lessons.

## Capabilities

### New Capabilities

- `bridge-pattern`: Interactive Bridge lesson—remote/device playground, concept content, equivalent Java—plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add a Bridge scenario question and keep Practice summary count aligned with the published-pattern set (extends the Practice capability introduced with published lessons / `add-builder-pattern`).

## Impact

- Frontend: Bridge lab/content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope: JDBC/driver as the primary playground, shape/renderer domain, food analogies, full GoF jargon beyond lean Remote/Device roles, publishing patterns other than Bridge, Facade lesson work (only a short concept contrast).
