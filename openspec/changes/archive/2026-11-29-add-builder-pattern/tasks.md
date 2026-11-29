# Tasks

## 1. Builder content and simulation model

- [x] 1.1 Add `builderContent.ts` with part options, defaults (CPU `Intel i5`, RAM `16 GB`, Storage `512GB SSD`, GPU absent), fluent Java construction helper, and participants metadata; verify exports cover selection → Java string for empty and fully configured states
- [x] 1.2 Implement `BuilderLab.tsx` playground (part pickers, visual scene, live Java, build with defaults, reset) and verify unset parts produce a complete Computer via defaults while GPU remains optional
- [x] 1.3 Add Builder concept and Java implementation tabs (problem, analogy, anatomy without Director, when to use/not use, vs Factory Method, HttpRequest.Builder example; Java mirrors playground); verify each tab renders expected sections for a sample configuration

## 2. Catalog and lesson shell integration

- [x] 2.1 Register Builder in `App.tsx` (`available`, `lessons` metadata, lab render branch) and verify Builder opens with Playground / The concept / Java implementation while other unpublished patterns stay inactive
- [x] 2.2 Reuse existing lab CSS patterns for the computer scene/controls and verify the Builder playground layout is usable in light and dark themes without console errors

## 3. Practice and documentation

- [x] 3.1 Add a Builder scenario to `Practice.tsx` with distractors (e.g. Factory Method, Decorator), per-choice feedback, and update the Practice header/question count to 3; verify the Builder question appears, accepts Builder as correct, and shows corrective feedback for wrong answers
- [x] 3.2 Update README available-lessons description to include Builder (computer-configuration lab) and verify the documented local `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [x] 4.1 Run `npm run build` and smoke-check Builder playground (select parts, build with defaults, reset) plus Practice (three scenarios, randomized order) in `npm run dev` or `npm run preview`; verify production build succeeds and no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete (`openspec archive` / verify workflow).
- Sync delta specs into main specs if that is part of the project's archive path.
