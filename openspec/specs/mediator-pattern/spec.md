# mediator-pattern Specification

## Purpose

Delivers an interactive Mediator pattern lesson where learners coordinate three planes through a control tower, see grant/queue/deny/promote decisions on one runway, and understand that colleagues communicate only through a central mediator.

## Requirements

### Requirement: Mediator is available in the pattern catalog
The application SHALL list Mediator as an available behavioral pattern that learners can open from the pattern catalog.

#### Scenario: Open Mediator from the catalog
- **WHEN** the learner selects Mediator from the available pattern list
- **THEN** the Mediator lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Mediator is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: ATC tower playground
The Mediator playground SHALL present three fixed planes, one runway, and a short landing queue; let the learner request landing for a plane and clear the runway; show grant, queue, deny, or promote outcomes through the tower; and reset the lab.

#### Scenario: Grant landing when runway is free
- **WHEN** the learner requests landing for a plane while the runway is free
- **THEN** the tower grants landing, that plane occupies the runway, and the lesson shows coordination through the tower rather than plane-to-plane calls

#### Scenario: Queue landing when runway is busy
- **WHEN** the learner requests landing for a plane while another plane occupies the runway and the short queue has room
- **THEN** the requesting plane is queued and the runway occupant is unchanged

#### Scenario: Deny when the short queue is full
- **WHEN** the learner requests landing while the runway is busy and the short queue is already full
- **THEN** the tower denies the request and no additional plane is queued

#### Scenario: Clear runway promotes the queue
- **WHEN** the learner clears the runway while at least one plane is queued
- **THEN** the tower frees the prior occupant and grants landing to the next queued plane

#### Scenario: Clear runway leaves runway free when queue is empty
- **WHEN** the learner clears the runway while the queue is empty
- **THEN** the runway becomes free and no plane is granted landing

#### Scenario: Reset the playground
- **WHEN** the learner resets the playground
- **THEN** plane, runway, and queue state return to the initial defaults

### Requirement: Concept content for Mediator
The Mediator lesson SHALL explain peer-to-peer coupling explosion, a lean Mediator/Colleague anatomy, when to use and not use the pattern including god-object risk, contrasts with Observer and Facade, and honest recognition guidance that coordinators match the shape while event buses are often Observer-like.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Mediator
- **THEN** the content includes the problem, anatomy, use/non-use guidance with god-object risk, Observer and Facade contrasts, and recognition guidance

### Requirement: Equivalent Java mirrors tower coordination
The Java implementation tab SHALL show a minimal equivalent Java example whose tower wiring and last coordination outcome match the learner’s current playground state.

#### Scenario: Java updates with coordination state
- **WHEN** the learner changes runway or queue state through playground actions
- **THEN** the Java implementation view reflects that coordination state
