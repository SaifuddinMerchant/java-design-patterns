# Tasks

## 1. Iterator content and simulation model

- [ ] 1.1 Add `iteratorContent.ts` with a fixed playlist, unidirectional cursor helpers (`hasNext` / `next` / `reset`), Java construction helpers, and lean participants metadata; verify end-of-playlist reports no next element and reset returns to the start
- [ ] 1.2 Implement `IteratorLab.tsx` playground (track list with current highlight, Next, Reset, live Java) and verify Next advances while tracks remain, Next is disabled at the end, and Reset re-enables traversal from the start
- [ ] 1.3 Add Iterator concept and Java implementation tabs (hide internals, anatomy, use/non-use, Visitor contrast, Iterator/Iterable/for-each recognition; Java mirrors unidirectional traversal); verify each tab renders the expected sections

## 2. Catalog and lesson shell integration

- [ ] 2.1 Register Iterator in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify Iterator opens with Playground / The concept / Java implementation while unpublished patterns stay inactive
- [ ] 2.2 Reuse existing lab CSS patterns for the playlist scene and verify the Iterator playground is usable in light and dark themes without console errors

## 3. Practice and documentation

- [ ] 3.1 Add an Iterator scenario to `Practice.tsx` with distractors (e.g. Visitor, Factory Method), per-choice feedback, and set the Practice header count from the questions array length; verify the Iterator question appears, accepts Iterator as correct, and shows corrective feedback for wrong answers
- [ ] 3.2 Update README available-lessons description to include Iterator (playlist lab) and verify documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [ ] 4.1 Run `npm run build` and smoke-check Iterator playground (next through end, disabled Next, reset) plus Practice (Iterator scenario in the set, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
- Coordinate archive order with other in-flight pattern changes that also modify Practice so main `scenario-practice` specs merge cleanly.
