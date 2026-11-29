# Builder Pattern Specification

## Purpose

Delivers an interactive Builder pattern lesson where learners configure a computer step by step, see equivalent fluent Java update live, and understand incremental construction versus wrapping or single-instance control.

## Requirements

### Requirement: Builder is available in the pattern catalog
The application SHALL list Builder as an available creational pattern that learners can open from the pattern catalog.

#### Scenario: Open Builder from the catalog
- **WHEN** the learner selects Builder from the available pattern list
- **THEN** the Builder lesson is shown with the same tab structure as other published pattern lessons (Playground, The concept, Java implementation)

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Builder is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Computer configuration playground
The Builder playground SHALL let the learner choose computer parts and observe a visual configuration, generated fluent Java, and a built product that always succeeds using defaults for unset parts.

#### Scenario: Select parts and see live Java
- **WHEN** the learner selects CPU, RAM, storage, and/or an optional GPU
- **THEN** the playground updates the visual computer scene and shows equivalent fluent Builder Java reflecting those choices

#### Scenario: Build with defaults for unset parts
- **WHEN** the learner triggers build with one or more parts left unset
- **THEN** the system produces a complete Computer using documented defaults for unset required parts and treating unset GPU as absent

#### Scenario: Reset the playground
- **WHEN** the learner resets the playground
- **THEN** part selections, the scene, and generated Java return to the initial unset state

### Requirement: Concept content for Builder
The Builder lesson SHALL explain the telescoping-constructor problem, a non-food real-world analogy, pattern participants without requiring a Director, when to use and when not to use the pattern, comparison with Factory Method, and a Java standard-library recognition example based on HttpRequest.Builder.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Builder
- **THEN** the content includes the problem, analogy, anatomy, use/non-use guidance, Builder versus Factory Method, and HttpRequest.Builder as a recognition example

### Requirement: Equivalent Java mirrors the playground
The Java implementation tab SHALL show a minimal, complete equivalent Java example whose client construction matches the learner's current playground configuration.

#### Scenario: Java updates with configuration
- **WHEN** the learner changes part selections in the playground
- **THEN** the Java implementation view reflects the same configuration in its Builder client usage
