# Spec Delta

## ADDED Requirements

### Requirement: Practice includes a Bridge scenario
The Practice page SHALL include a scenario-based question whose correct answer is Bridge, covering independent extension of a control abstraction and its device implementations.

#### Scenario: Bridge scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes a Bridge scenario alongside the other published-pattern scenarios

#### Scenario: Correct Bridge answer receives confirmatory feedback
- **WHEN** the learner selects Bridge for the Bridge scenario
- **THEN** the system shows feedback confirming Bridge and explaining that the abstraction and implementation can vary independently through a shared implementor API

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Bridge choice for the Bridge scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Bridge is appropriate

### Requirement: Practice question count includes Bridge
When Bridge is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the Bridge scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after Bridge is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
