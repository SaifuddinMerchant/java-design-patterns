# Tasks

## 1. Strategy content and simulation model

- [x] 1.1 Add `strategyContent.ts` with Credit Card, PayPal, and Wallet strategies, fixed pay amount, checkout/context helpers, live Java construction, and lean Context/Strategy participants metadata; verify exports cover selecting each strategy and a pay outcome per method
- [x] 1.2 Implement `StrategyLab.tsx` playground (choose strategy, pay, outcome/trace, live Java, reset) and verify pay always delegates through the checkout context to the selected strategy and swapping methods does not change the context collaborator shape
- [x] 1.3 Add Strategy concept and Java implementation tabs (branching/subclass problem, Context/Strategy anatomy, use/non-use, State and Command contrasts, Comparator recognition; Java mirrors selection and last pay); verify each tab renders the expected sections for a sample selection

## 2. Catalog and lesson shell integration

- [x] 2.1 Register Strategy in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify Strategy opens with Playground / The concept / Java implementation while unpublished patterns stay inactive
- [x] 2.2 Reuse existing lab CSS patterns for the checkout scene and verify the Strategy playground is usable in light and dark themes without console errors

## 3. Practice and documentation

- [x] 3.1 Add a Strategy scenario to `Practice.tsx` with distractors (e.g. State, Command), per-choice feedback, and set the Practice header count from the questions array length; verify the Strategy question appears, accepts Strategy as correct, and shows corrective feedback for wrong answers
- [x] 3.2 Update README available-lessons description to include Strategy (payment methods lab) and verify documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [x] 4.1 Run `npm run build` and smoke-check Strategy playground (select each method, pay, swap, reset) plus Practice (Strategy scenario in the set, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
- Coordinate Practice merge with `add-mediator-pattern` if both remain in flight so `scenario-practice` deltas archive cleanly.
