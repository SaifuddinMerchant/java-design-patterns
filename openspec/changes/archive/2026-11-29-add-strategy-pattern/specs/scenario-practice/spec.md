# Spec Delta

## ADDED Requirements

### Requirement: Practice includes a Strategy scenario
The Practice page SHALL include a scenario-based question whose correct answer is Strategy, covering interchangeable algorithms selected through a shared context.

#### Scenario: Strategy scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes a Strategy scenario alongside the other published-pattern scenarios

#### Scenario: Correct Strategy answer receives confirmatory feedback
- **WHEN** the learner selects Strategy for the Strategy scenario
- **THEN** the system shows feedback confirming Strategy and explaining that algorithms can be swapped without changing the context that uses them

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Strategy choice for the Strategy scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Strategy is appropriate

### Requirement: Practice question count includes Strategy
When Strategy is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the Strategy scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after Strategy is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
