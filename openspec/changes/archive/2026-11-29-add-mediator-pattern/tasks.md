# Tasks

## 1. Mediator content and simulation model

- [x] 1.1 Add `mediatorContent.ts` with three planes, runway/queue state helpers for grant/queue/deny/promote, live Java construction helpers, and lean Mediator/Colleague participants metadata; verify exports cover free-runway grant, busy enqueue, full-queue deny, and clear-with-promote
- [x] 1.2 Implement `MediatorLab.tsx` playground (`requestLanding` per plane, `clearRunway`, runway/queue visuals, live Java, trace, reset) and verify planes never appear to call each other and coordination outcomes match the short-queue rules
- [x] 1.3 Add Mediator concept and Java implementation tabs (coupling explosion, Mediator/Colleague anatomy, use/non-use with god-object risk, Observer and Facade contrasts, recognition guidance; Java mirrors current tower state); verify each tab renders the expected sections for a sample coordination state

## 2. Catalog and lesson shell integration

- [x] 2.1 Register Mediator in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify Mediator opens with Playground / The concept / Java implementation while unpublished patterns stay inactive
- [x] 2.2 Reuse existing lab CSS patterns for the ATC scene and verify the Mediator playground is usable in light and dark themes without console errors

## 3. Practice and documentation

- [x] 3.1 Add a Mediator scenario to `Practice.tsx` with distractors (e.g. Observer, Facade), per-choice feedback, and set the Practice header count from the questions array length; verify the Mediator question appears, accepts Mediator as correct, and shows corrective feedback for wrong answers
- [x] 3.2 Update README available-lessons description to include Mediator (ATC tower lab) and verify documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [x] 4.1 Run `npm run build` and smoke-check Mediator playground (grant, queue, deny, clear/promote, reset) plus Practice (Mediator scenario in the set, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
