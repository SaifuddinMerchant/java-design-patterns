# Flyweight Pattern Specification

## Purpose

Delivers an interactive Flyweight pattern lesson where learners plant Oak and Pine trees on a fixed grid, see many plantings share two TreeType flyweights, and understand intrinsic shared state versus extrinsic position.

## Requirements

### Requirement: Flyweight is available in the pattern catalog
The application SHALL list Flyweight as an available structural pattern that learners can open from the pattern catalog.

#### Scenario: Open Flyweight from the catalog
- **WHEN** the learner selects Flyweight from the available pattern list
- **THEN** the Flyweight lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Flyweight is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Forest grid playground
The Flyweight playground SHALL present a fixed grid, two tree types (Oak and Pine), let the learner choose a type and plant on empty cells, show planted-tree count growing while shared TreeType count stays at two once both types exist, surface cache hit vs create for the factory, and reset plantings.

#### Scenario: First plant of a type creates the flyweight
- **WHEN** the learner plants Oak on an empty cell and Oak has not been created yet
- **THEN** the cell shows Oak, planted-tree count increases by one, and the lesson shows the factory created the Oak TreeType

#### Scenario: Later plant of the same type reuses the flyweight
- **WHEN** the learner plants Oak on another empty cell after Oak already exists
- **THEN** the cell shows Oak, planted-tree count increases, shared TreeType count stays unchanged, and the lesson shows a factory cache hit for Oak

#### Scenario: Second type remains a separate flyweight
- **WHEN** the learner plants Pine on an empty cell
- **THEN** the cell shows Pine and the shared TreeType set includes both Oak and Pine without exceeding two types

#### Scenario: Occupied cell does not plant again
- **WHEN** the learner attempts to plant on a cell that already has a tree
- **THEN** the grid and counts remain unchanged for that attempt

#### Scenario: Reset clears plantings
- **WHEN** the learner resets the playground
- **THEN** all grid cells are empty, planted-tree count returns to zero, and last plant outcome returns to the initial default

### Requirement: Concept content for Flyweight
The Flyweight lesson SHALL explain duplicated intrinsic state without sharing, a lean Flyweight/Factory/context anatomy, when to use and not use the pattern, contrasts with Singleton and Prototype, and JDK recognition via Integer caching and String.intern-style sharing.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Flyweight
- **THEN** the content includes the problem, anatomy, use/non-use guidance, Singleton and Prototype contrasts, and recognition guidance

### Requirement: Equivalent Java mirrors forest plantings
The Java implementation tab SHALL show a minimal equivalent Java example whose factory cache and grid plantings match the learner’s current playground state.

#### Scenario: Java updates with plant and reset
- **WHEN** the learner plants trees or resets the playground
- **THEN** the Java implementation view reflects the current plantings and shared types
