# Spec Delta

## ADDED Requirements

### Requirement: Practice includes an Iterator scenario
The Practice page SHALL include a scenario-based question whose correct answer is Iterator, covering sequential access to elements without exposing the collection’s internal structure.

#### Scenario: Iterator scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes an Iterator scenario alongside the other published-pattern scenarios

#### Scenario: Correct Iterator answer receives confirmatory feedback
- **WHEN** the learner selects Iterator for the Iterator scenario
- **THEN** the system shows feedback confirming Iterator and explaining sequential access without exposing internal representation

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Iterator choice for the Iterator scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Iterator is appropriate

### Requirement: Practice question count includes Iterator
When Iterator is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the Iterator scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after Iterator is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
