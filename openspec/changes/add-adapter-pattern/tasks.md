# Tasks

## 1. Adapter content and simulation model

- [ ] 1.1 Add `adapterContent.ts` with Target socket API, American plug Adaptee, TravelAdapter wrap helpers, attach/detach/power/reset outcomes, live Java construction, and lean Target/Adaptee/Adapter participants metadata; verify exports cover reject without adapter and success with translation when attached
- [ ] 1.2 Implement `AdapterLab.tsx` playground (socket/plug/adapter scene, attempt power, attach, detach, reset, last-outcome message/trace, live Java) and verify power rejects without the adapter and succeeds via Target→Adapter→Adaptee when attached
- [ ] 1.3 Add Adapter concept and Java implementation tabs (incompatible-interfaces problem, Target/Adaptee/Adapter anatomy, use/non-use, Bridge and Facade contrasts, InputStreamReader and Arrays.asList recognition; Java mirrors attachment and last power outcome); verify each tab renders the expected sections for a sample attachment state

## 2. Catalog and lesson shell integration

- [ ] 2.1 Register Adapter in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify Adapter opens with Playground / The concept / Java implementation while unpublished patterns stay inactive
- [ ] 2.2 Reuse existing lab CSS patterns for the travel-plug scene and verify the Adapter playground is usable in light and dark themes without console errors

## 3. Practice and documentation

- [ ] 3.1 Add an Adapter scenario to `Practice.tsx` with distractors (e.g. Bridge, Facade), per-choice feedback, and keep the Practice header count from the questions array length; verify the Adapter question appears, accepts Adapter as correct, and shows corrective feedback for wrong answers
- [ ] 3.2 Update README available-lessons description to include Adapter (travel power plug lab) and verify documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [ ] 4.1 Run `npm run build` and smoke-check Adapter playground (reject without adapter, attach, power success, detach, reset) plus Practice (Adapter scenario in the set, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
- Coordinate Practice merge with `add-state-pattern` if both remain in flight so `scenario-practice` deltas archive cleanly.
