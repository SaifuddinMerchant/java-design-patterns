# state-pattern Specification

## Purpose

Delivers an interactive State pattern lesson where learners operate a lean coin-slot vending machine, see the same actions behave differently by current state, and understand behavior that changes through internal transitions.

## Requirements

### Requirement: State is available in the pattern catalog
The application SHALL list State as an available behavioral pattern that learners can open from the pattern catalog.

#### Scenario: Open State from the catalog
- **WHEN** the learner selects State from the available pattern list
- **THEN** the State lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after State is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Coin-slot vending playground
The State playground SHALL present a vending machine with Idle, HasCoin, and SoldOut states; let the learner insert a coin, eject a coin, select an item, and reset; show that the same actions succeed or reject based on the current state; and surface which concrete state handled the last action.

#### Scenario: Insert coin from Idle
- **WHEN** the learner inserts a coin while the machine is Idle and stock remains
- **THEN** the machine transitions to HasCoin and the lesson shows that Idle handled insert by accepting the coin

#### Scenario: Select rejects without a coin
- **WHEN** the learner selects an item while the machine is Idle
- **THEN** the machine stays Idle and the lesson shows the select action was rejected

#### Scenario: Select dispenses with a coin
- **WHEN** the learner selects an item while the machine is HasCoin and stock remains
- **THEN** the machine dispenses, reduces stock, returns to Idle when stock remains, and the lesson shows HasCoin handled the select

#### Scenario: Eject returns to Idle
- **WHEN** the learner ejects while the machine is HasCoin
- **THEN** the machine returns to Idle without dispensing

#### Scenario: SoldOut rejects purchase actions
- **WHEN** the machine is SoldOut and the learner inserts a coin or selects an item
- **THEN** the action is rejected and the machine remains SoldOut

#### Scenario: Reset the playground
- **WHEN** the learner resets the playground
- **THEN** state, stock, and last action outcome return to the initial defaults

### Requirement: Concept content for State
The State lesson SHALL explain conditional or flag explosion without State objects, a lean Context/State anatomy, when to use and not use the pattern, that the machine initiates its own transitions after accepted actions, and recognition guidance for workflow or enum state-machine style APIs including that many systems use enums with switches rather than full State objects.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for State
- **THEN** the content includes the problem, anatomy, use/non-use guidance, transition ownership, and recognition guidance

### Requirement: Equivalent Java mirrors the machine state
The Java implementation tab SHALL show a minimal equivalent Java example whose current state and last action outcome match the learner’s current playground state.

#### Scenario: Java updates with machine transitions
- **WHEN** the learner changes the machine through playground actions
- **THEN** the Java implementation view reflects the current state and last action outcome
