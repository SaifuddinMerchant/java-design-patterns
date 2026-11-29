# Spec Delta

## ADDED Requirements

### Requirement: Practice includes a Mediator scenario
The Practice page SHALL include a scenario-based question whose correct answer is Mediator, covering colleagues that coordinate through a central object instead of referring to each other.

#### Scenario: Mediator scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes a Mediator scenario alongside the other published-pattern scenarios

#### Scenario: Correct Mediator answer receives confirmatory feedback
- **WHEN** the learner selects Mediator for the Mediator scenario
- **THEN** the system shows feedback confirming Mediator and explaining that interaction logic lives in a central coordinator so colleagues stay decoupled

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Mediator choice for the Mediator scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Mediator is appropriate

### Requirement: Practice question count includes Mediator
When Mediator is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the Mediator scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after Mediator is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
