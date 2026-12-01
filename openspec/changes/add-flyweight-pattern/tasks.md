# Tasks

## 1. Flyweight content and simulation model

- [x] 1.1 Add `flyweightContent.ts` with Oak and Pine TreeTypes, a fixed-size grid, factory get/create helpers, plant/reset outcomes (reset clears plantings and factory cache), live Java construction, and lean Flyweight/Factory/context participants metadata; verify first plant of a type creates, later plants cache-hit, and shared types never exceed two
- [x] 1.2 Implement `FlyweightLab.tsx` playground (type picker, clickable grid, planted vs shared-type counters, create/cache-hit message, live Java, reset) and verify planting fills empty cells only and counters show many trees with at most two shared types
- [x] 1.3 Add Flyweight concept and Java implementation tabs (duplicated-state problem, anatomy, use/non-use, Singleton and Prototype contrasts, Integer.valueOf / String.intern recognition; Java mirrors plantings and cache); verify each tab renders the expected sections for a sample forest state

## 2. Catalog and lesson shell integration

- [x] 2.1 Register Flyweight in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify Flyweight opens with Playground / The concept / Java implementation while unpublished patterns stay inactive
- [x] 2.2 Reuse existing lab CSS patterns for the forest grid scene and verify the Flyweight playground is usable in light and dark themes without console errors

## 3. Practice and documentation

- [x] 3.1 Add a Flyweight scenario to `Practice.tsx` with distractors (e.g. Singleton, Prototype), per-choice feedback, and keep the Practice header count from the questions array length; verify the Flyweight question appears, accepts Flyweight as correct, and shows corrective feedback for wrong answers
- [x] 3.2 Update README available-lessons description to include Flyweight (forest grid lab) and verify documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [x] 4.1 Run `npm run build` and smoke-check Flyweight playground (first Oak create, second Oak cache hit, Pine as second type, occupied cell no-op, reset) plus Practice (Flyweight scenario in the set, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
