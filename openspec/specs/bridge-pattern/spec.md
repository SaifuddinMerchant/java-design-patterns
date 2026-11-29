# Bridge Pattern Specification

## Purpose

Delivers an interactive Bridge pattern lesson where learners pair remotes with devices, see delegation across a shared device API, and understand how abstraction and implementation can vary independently.

## Requirements

### Requirement: Bridge is available in the pattern catalog
The application SHALL list Bridge as an available structural pattern that learners can open from the pattern catalog.

#### Scenario: Open Bridge from the catalog
- **WHEN** the learner selects Bridge from the available pattern list
- **THEN** the Bridge lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Bridge is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Remote and device playground
The Bridge playground SHALL let the learner pair a remote with a device, operate controls, observe device state changes via delegation, and reset the lab.

#### Scenario: Pair remote and device
- **WHEN** the learner selects a remote kind and a device kind
- **THEN** the playground shows the pairing and equivalent Java that constructs that remote with that device

#### Scenario: Controls delegate to the device
- **WHEN** the learner uses power or volume controls on the paired remote
- **THEN** the selected device’s visible state updates and the lesson shows that the remote delegates through the shared device API

#### Scenario: Advanced mute reuses existing device capability
- **WHEN** the learner uses mute on an Advanced remote paired with a device
- **THEN** mute is shown as using the existing volume capability (volume set to zero) without requiring a device-specific mute API

#### Scenario: Reset the playground
- **WHEN** the learner resets the playground
- **THEN** remote/device selection and device state return to the initial defaults

### Requirement: Concept content for Bridge
The Bridge lesson SHALL explain subclass explosion across remotes and devices, a lean Remote/Device anatomy, when to use and not use the pattern, contrasts with Adapter and Decorator, a short distinction from Facade’s universal-remote metaphor, and guidance on independently extensible abstractions.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Bridge
- **THEN** the content includes the problem, anatomy, use/non-use guidance, Adapter and Decorator contrasts, a brief Facade metaphor note, and recognition guidance

### Requirement: Equivalent Java mirrors the playground pairing
The Java implementation tab SHALL show a minimal equivalent Java example whose remote–device wiring matches the learner’s current playground pairing.

#### Scenario: Java updates with pairing
- **WHEN** the learner changes the remote or device selection in the playground
- **THEN** the Java implementation view reflects that pairing
