# Factory Method Pattern Specification

## Purpose

Delivers an interactive Factory Method lesson where learners pick a logistics company, plan a delivery, and see a creator subclass decide which transport to create while the shared delivery workflow stays unchanged.

## Requirements

### Requirement: Factory Method is available in the pattern catalog
The application SHALL list Factory Method as an available creational pattern that learners can open from the pattern catalog.

#### Scenario: Open Factory Method from the catalog
- **WHEN** the learner selects Factory Method from the available pattern list
- **THEN** the Factory Method lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Factory Method is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Logistics delivery playground
The Factory Method playground SHALL let the learner choose Road or Sea logistics and plan a delivery, showing which transport the chosen logistics creates, an execution trace, and the equivalent client Java.

#### Scenario: Choose logistics before planning
- **WHEN** the learner selects Road or Sea logistics
- **THEN** the playground shows the selected logistics and its client Java, and no delivery has run yet

#### Scenario: Road logistics creates a truck
- **WHEN** the learner plans a delivery with Road logistics
- **THEN** the trace shows the shared delivery planning step, the Road creator choosing to create a Truck, and the Truck delivering by road

#### Scenario: Sea logistics creates a ship
- **WHEN** the learner plans a delivery with Sea logistics
- **THEN** the trace shows the same shared delivery planning step, the Sea creator choosing to create a Ship, and the Ship delivering by sea

#### Scenario: Reset the playground
- **WHEN** the learner resets the playground
- **THEN** the logistics selection, any added Rail option, the trace, and the generated Java return to their initial state

### Requirement: Extension with a new creator
The Factory Method playground SHALL let the learner add Rail logistics as a new creator, demonstrating that a new transport type is introduced without changing the shared delivery planning behavior.

#### Scenario: Add Rail logistics
- **WHEN** the learner adds Rail logistics
- **THEN** Rail becomes selectable alongside Road and Sea, and the lesson states that the shared delivery planning was not changed

#### Scenario: Rail logistics creates a train
- **WHEN** the learner plans a delivery with Rail logistics after adding it
- **THEN** the trace shows the same shared delivery planning step, the Rail creator choosing to create a Train, and the Train delivering by rail

#### Scenario: Rail is unavailable until added
- **WHEN** the learner has not added Rail logistics
- **THEN** only Road and Sea can be selected for planning a delivery

### Requirement: Concept content for Factory Method
The Factory Method lesson SHALL explain the problem of branching on transport type in client code, a real-world analogy, lean pattern anatomy, when to use and when not to use the pattern, contrasts with Builder, Abstract Factory, and static factory methods, and Java recognition examples.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Factory Method
- **THEN** the content includes the problem, analogy, anatomy, use and non-use guidance, and contrasts with Builder, Abstract Factory, and static factory methods

#### Scenario: Simple alternatives are acknowledged
- **WHEN** the learner reads the guidance on when not to use Factory Method
- **THEN** the content notes that a plain conditional or enum-based factory is often sufficient when only a few product types exist

#### Scenario: Recognition examples distinguish direct and similar designs
- **WHEN** the learner reads the Java recognition examples
- **THEN** the content presents Collection and Iterable iterator creation and URL connection creation as Factory Method-style examples, and presents static factories such as Calendar.getInstance() as similar but not the GoF pattern

### Requirement: Equivalent Java mirrors the playground
The Java implementation tab SHALL show a minimal, complete equivalent Java example whose client usage matches the learner's current logistics choice and whether Rail has been added.

#### Scenario: Java updates with logistics choice
- **WHEN** the learner changes the selected logistics in the playground
- **THEN** the Java implementation view reflects that logistics in its client usage

#### Scenario: Java includes Rail after it is added
- **WHEN** the learner has added Rail logistics
- **THEN** the Java implementation view includes the additional Rail creator and product while the shared planning code is unchanged
