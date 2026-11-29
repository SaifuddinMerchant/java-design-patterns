# Tasks

## 1. Bridge content and simulation model

- [ ] 1.1 Add `bridgeContent.ts` with remote kinds (Basic, Advanced), devices (TV, Radio), device state helpers, fluent/pairing Java construction, and lean participants metadata; verify exports cover Basic+TV and Advanced+Radio pairings including mute-as-volume-zero
- [ ] 1.2 Implement `BridgeLab.tsx` playground (choose remote/device, power/volume/mute, visual device state, live Java, reset) and verify controls update the selected device via delegation and mute does not require a device-specific mute API
- [ ] 1.3 Add Bridge concept and Java implementation tabs (subclass explosion, Remote/Device anatomy, use/non-use, Adapter and Decorator contrasts, brief Facade metaphor note, recognition guidance; Java mirrors pairing); verify each tab renders the expected sections for a sample pairing

## 2. Catalog and lesson shell integration

- [ ] 2.1 Register Bridge in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify Bridge opens with Playground / The concept / Java implementation while unpublished patterns stay inactive
- [ ] 2.2 Reuse existing lab CSS patterns for the remote/device scene and verify the Bridge playground is usable in light and dark themes without console errors

## 3. Practice and documentation

- [ ] 3.1 Add a Bridge scenario to `Practice.tsx` with distractors (e.g. Adapter, Decorator), per-choice feedback, and set the Practice header count from the questions array length; verify the Bridge question appears, accepts Bridge as correct, and shows corrective feedback for wrong answers
- [ ] 3.2 Update README available-lessons description to include Bridge (remote/device lab) and verify documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [ ] 4.1 Run `npm run build` and smoke-check Bridge playground (pairings, power/volume/mute, reset) plus Practice (Bridge scenario in the set, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
- Coordinate archive order with `add-builder-pattern` if both modify Practice so main `scenario-practice` specs merge cleanly.
