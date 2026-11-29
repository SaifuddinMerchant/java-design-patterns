# Proposal

## Why

Strategy is listed in the behavioral catalog and called out in the product doc (payment methods + `Comparator`), but the site has no interactive lesson yet. Learners need a simple way to see interchangeable algorithms selected by a context—distinct from State’s internal-state behavior and from Command’s encapsulated requests.

## What Changes

- Add a Strategy pattern lesson using a **checkout payment methods** domain (Credit Card, PayPal, Wallet), matching the Playground / The concept / Java implementation tab structure.
- Provide a playground where learners pick a payment strategy, run pay for a fixed amount, observe which strategy executes, and see that the checkout context stays unchanged when the algorithm swaps.
- Add concept content: conditional/branch explosion without Strategy, lean Context/Strategy anatomy, when to use / not use, contrasts with State and Command, and JDK recognition via `Comparator` / configurable sorting.
- Show equivalent Java that mirrors the current strategy selection and last pay action.
- Enable Strategy in the pattern catalog.
- Add a Practice scenario whose correct answer is Strategy, and update the Practice question count for the published set.
- Update README to list Strategy among available lessons.

## Capabilities

### New Capabilities

- `strategy-pattern`: Interactive Strategy lesson—payment playground, concept content, equivalent Java—plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add a Strategy scenario question and keep Practice summary count aligned with the published-pattern set.

## Impact

- Frontend: Strategy lab/content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope: real payment processing, refunds, multi-currency, amount editing as a primary feature, shipping/tax as additional strategy families, publishing patterns other than Strategy, State or Command lesson work (only short concept contrasts).
