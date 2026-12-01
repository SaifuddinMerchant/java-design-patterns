# Tasks

## 1. State content and simulation model

- [x] 1.1 Add `stateContent.ts` with Idle / HasCoin / Sold / SoldOut, insert / eject / select / reset helpers, small fixed initial stock, live Java construction, and lean Context/State participants metadata; verify exports cover accept/reject outcomes per state and stock depletion into SoldOut
- [x] 1.2 Implement `StateLab.tsx` playground (machine scene, insert/eject/select/reset, current state, last-action message/trace, live Java) and verify the same actions succeed or reject by state and that transitions are initiated by the machine rather than by picking a state like a Strategy
- [x] 1.3 Add State concept and Java implementation tabs (conditional/flag explosion problem, Context/State anatomy, use/non-use, Strategy contrast, workflow/enum recognition with honesty about enum+switch; Java mirrors current state and last action); verify each tab renders the expected sections for a sample machine state

## 2. Catalog and lesson shell integration

- [x] 2.1 Register State in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify State opens with Playground / The concept / Java implementation while unpublished patterns stay inactive
- [x] 2.2 Reuse existing lab CSS patterns for the vending scene and verify the State playground is usable in light and dark themes without console errors

## 3. Practice and documentation

- [x] 3.1 Add a State scenario to `Practice.tsx` with distractors (e.g. Strategy, Command), per-choice feedback, and keep the Practice header count from the questions array length; verify the State question appears, accepts State as correct, and shows corrective feedback for wrong answers
- [x] 3.2 Update README available-lessons description to include State (coin-slot vending lab) and verify documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [x] 4.1 Run `npm run build` and smoke-check State playground (Idle select reject, insert → HasCoin, eject, select → dispense → Idle/SoldOut, SoldOut rejects, reset) plus Practice (State scenario in the set, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
