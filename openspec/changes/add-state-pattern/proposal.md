# Proposal

## Why

State is listed in the behavioral catalog and featured in the product doc (vending machine + workflow engines), but the site has no interactive lesson yet. Learners who just saw Strategy need a clear contrast: behavior that changes because of **internal transitions**, not because the client picks an algorithm.

## What Changes

- Add a State pattern lesson using a **lean coin-slot vending machine** (Idle / HasCoin / Sold / SoldOut), matching the Playground / The concept / Java implementation tab structure.
- Provide a playground where the same actions (insert coin, eject, select item) behave differently by current state, show which concrete state handles each action, and reset the lab.
- Add concept content: conditional/state explosion without State, lean Context/State anatomy, when to use / not use, contrasts with Strategy (and briefly Command if useful), and recognition via workflow / enum state-machine style APIs with honest notes on enum+switch vs State objects.
- Show equivalent Java that mirrors the machine’s current state and last action outcome.
- Enable State in the pattern catalog.
- Add a Practice scenario whose correct answer is State, and keep the Practice question count aligned with the published set.
- Update README to list State among available lessons.

## Capabilities

### New Capabilities

- `state-pattern`: Interactive State lesson—coin-slot vending playground, concept content, equivalent Java—plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add a State scenario question and keep Practice summary count aligned with the published-pattern set.

## Impact

- Frontend: State lab/content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope: multi-coin change-making, multiple products, card payments, nested/hierarchical state machines, real workflow engines, publishing patterns other than State, implementing Strategy/Command lesson changes beyond short concept contrasts.
