# strategy-pattern Specification

## Purpose

Delivers an interactive Strategy pattern lesson where learners pick a checkout payment method, run pay through a shared context, and see interchangeable algorithms swap without changing the checkout itself.

## Requirements

### Requirement: Strategy is available in the pattern catalog
The application SHALL list Strategy as an available behavioral pattern that learners can open from the pattern catalog.

#### Scenario: Open Strategy from the catalog
- **WHEN** the learner selects Strategy from the available pattern list
- **THEN** the Strategy lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Strategy is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Payment strategy playground
The Strategy playground SHALL let the learner choose among Credit Card, PayPal, and Wallet, run pay for a fixed amount through a checkout context, observe which selected strategy executes, and reset the lab.

#### Scenario: Select a payment strategy
- **WHEN** the learner selects a payment method
- **THEN** the playground shows that method as the active strategy and updates the equivalent Java selection

#### Scenario: Pay delegates to the selected strategy
- **WHEN** the learner runs pay with a selected strategy
- **THEN** the lesson shows the checkout context delegating to that strategy for the fixed amount and records a successful payment outcome for the selected method

#### Scenario: Swap strategy without changing checkout
- **WHEN** the learner selects a different payment method and runs pay again
- **THEN** a different strategy executes while the checkout context remains the same collaborator shape

#### Scenario: Reset the playground
- **WHEN** the learner resets the playground
- **THEN** strategy selection and payment outcome return to the initial defaults

### Requirement: Concept content for Strategy
The Strategy lesson SHALL explain branching or subclass explosion without interchangeable algorithms, a lean Context/Strategy anatomy, when to use and not use the pattern, contrasts with State and Command, and JDK recognition via Comparator-style configurable sorting.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Strategy
- **THEN** the content includes the problem, anatomy, use/non-use guidance, State and Command contrasts, and Comparator recognition guidance

### Requirement: Equivalent Java mirrors the selected strategy
The Java implementation tab SHALL show a minimal equivalent Java example whose strategy selection and last pay usage match the learner’s current playground state.

#### Scenario: Java updates with strategy selection
- **WHEN** the learner changes the selected payment method or runs pay
- **THEN** the Java implementation view reflects that selection and pay usage
