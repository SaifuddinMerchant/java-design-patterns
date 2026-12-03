# Tasks

## 1. Factory Method content and simulation model

- [x] 1.1 Add `factoryMethodContent.ts` with Road / Sea / optional Rail creators, a deterministic plan-delivery trace (`planDelivery()` → `createTransport()` → `new Product()` → `deliver()`), reset helper, lean participants metadata, live client Java, and complete Java source; verify exports produce the right trace and product per creator and that Rail is unavailable until added
- [x] 1.2 Implement `FactoryMethodLab.tsx` playground (logistics picker, Plan delivery, Add Rail toggle, scene and object diagram with active path highlighted, trace, live Java, Reset); verify Road gives a Truck, Sea gives a Ship, Rail gives a Train after being added, the shared planning step is labelled unchanged, and Reset clears Rail and the trace
- [x] 1.3 Add Factory Method concept and Java implementation tabs (branching-on-type problem, analogy, Product/Creator/Client anatomy, use/non-use including the plain-`switch` caveat, contrasts with Builder / Abstract Factory / static factories, `Collection.iterator()` and `URL.openConnection()` recognition, `Calendar.getInstance()` as a static-factory contrast; Java mirrors current logistics and Rail state); verify each tab renders the expected sections and the Java example is complete and compilable as shown

## 2. Catalog and lesson shell integration

- [x] 2.1 Register Factory Method in `App.tsx` (`available`, `lessons` metadata as number `02` Creational, lab render branch) and verify it opens with Playground / The concept / Java implementation while unpublished patterns stay inactive and the sidebar count updates
- [x] 2.2 Reuse existing lab CSS patterns for the logistics scene and add only minimal new styles; verify the playground is usable in light and dark themes and at narrow widths without console errors

## 3. Practice and documentation

- [x] 3.1 Add a Factory Method scenario to `Practice.tsx` in a non-logistics domain (e.g. document application) with Builder and Abstract Factory as distractors, per-choice feedback, and the header count still derived from the questions array length; verify the scenario appears, accepts Factory Method as correct, and shows corrective feedback for each wrong answer
- [x] 3.2 Update the README available-lessons description to include Factory Method (logistics transport lab) and verify the documented `npm run dev` / `npm run build` commands still match the project

## 4. Integration check

- [x] 4.1 Run `npm run build` and smoke-check the Factory Method playground (select Road/Sea and plan, add Rail and plan, Reset) plus Practice (Factory Method scenario in the set, randomized order, updated count) in `npm run dev` or `npm run preview`; verify the production build succeeds and there are no browser console errors on those flows

## Workflow follow-up

- Archive the change after implementation and review are complete.
