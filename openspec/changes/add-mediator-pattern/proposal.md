# Proposal

## Why

Mediator is listed in the behavioral catalog but has no lesson yet. Learners need an interactive way to see colleagues coordinate through a central object—distinct from Observer’s broadcast notify and from Facade’s external subsystem simplification.

## What Changes

- Add a Mediator pattern lesson using an **air traffic control tower** domain (three planes, one runway, short landing queue), matching the Playground / The concept / Java implementation tab structure.
- Provide a playground where learners issue `requestLanding` and `clearRunway`, observe grant / queue / deny / promote coordination through the tower, and see that planes never talk to each other.
- Add concept content: peer-to-peer coupling explosion, lean Mediator/Colleague anatomy, when to use / not use (including god-object risk), contrasts with Observer and Facade, and honest recognition guidance (coordinator shape; event buses are often Observer-like).
- Show equivalent Java that mirrors the current tower state and last coordination action.
- Enable Mediator in the pattern catalog.
- Add a Practice scenario whose correct answer is Mediator, and update the Practice question count for the published set.
- Update README to list Mediator among available lessons.

## Capabilities

### New Capabilities

- `mediator-pattern`: Interactive Mediator lesson—ATC tower playground, concept content, equivalent Java—plus catalog availability for the pattern.

### Modified Capabilities

- `scenario-practice`: Add a Mediator scenario question and keep Practice summary count aligned with the published-pattern set.

## Impact

- Frontend: Mediator lab/content modules, `App.tsx` catalog and lesson wiring, `Practice.tsx` question set, README.
- No new npm dependencies.
- No AWS, backend, or auth changes.
- Out of scope: takeoff requests as a separate action set, multi-runway scheduling, chat-room or form-dialog as the primary domain, full airport simulation, publishing patterns other than Mediator, Observer or Facade lesson work (only short concept contrasts).
