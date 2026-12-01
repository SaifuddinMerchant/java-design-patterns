# Proposal

## Why

Adapter is listed in the structural catalog and called out in the product doc (travel power adapter + `InputStreamReader` / `Arrays.asList()`), but the site has no interactive lesson yet. Learners who already saw Bridge need a clear contrast: **after-the-fact interface translation**, not a dual hierarchy designed up front.

## What Changes

- Add an Adapter pattern lesson using a **travel power plug** domain (European socket Target, American plug Adaptee, TravelAdapter), matching the Playground / The concept / Java implementation tab structure.
- Provide a playground where learners try the mismatched plug alone (reject), attach the adapter (power succeeds via translation), remove/detach as needed, and reset the lab.
- Add concept content: incompatible-interfaces problem, lean Target/Adaptee/Adapter anatomy (object Adapter), when to use / not use, contrasts with Bridge and Facade, and JDK recognition via `InputStreamReader` and `Arrays.asList()`.
- Show equivalent Java that mirrors whether the adapter is attached and the last power attempt outcome.
- Enable Adapter in the pattern catalog.
- Add a Practice scenario whose correct answer is Adapter, and keep the Practice question count aligned with the published set.
- Update README to list Adapter among available lessons.

## Capabilities

### New Capabilities

- `adapter-pattern`: Interactive Adapter lesson—travel-plug playground, concept content, equivalent Java—plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add an Adapter scenario question and keep Practice summary count aligned with the published-pattern set.

## Impact

- Frontend: Adapter lab/content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope: multi-region plug catalogs, two-way adapters, class Adapter via inheritance, real electrical simulation, USB/data adapters, publishing patterns other than Adapter (including the separate `add-state-pattern` change), Bridge or Facade lesson rewrites beyond short concept contrasts.
