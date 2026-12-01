# Spec Delta

## ADDED Requirements

### Requirement: Practice includes a State scenario
The Practice page SHALL include a scenario-based question whose correct answer is State, covering an object whose behavior changes through internal state transitions rather than a client-chosen algorithm.

#### Scenario: State scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes a State scenario alongside the other published-pattern scenarios

#### Scenario: Correct State answer receives confirmatory feedback
- **WHEN** the learner selects State for the State scenario
- **THEN** the system shows feedback confirming State and explaining that the same actions behave differently because the object transitions between states

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-State choice for the State scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why State is appropriate

### Requirement: Practice question count includes State
When State is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the State scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after State is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
