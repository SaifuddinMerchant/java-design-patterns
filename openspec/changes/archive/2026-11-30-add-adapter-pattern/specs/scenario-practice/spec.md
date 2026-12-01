# Spec Delta

## ADDED Requirements

### Requirement: Practice includes an Adapter scenario
The Practice page SHALL include a scenario-based question whose correct answer is Adapter, covering making an existing mismatched API usable through a translator that implements the client’s expected interface.

#### Scenario: Adapter scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes an Adapter scenario alongside the other published-pattern scenarios

#### Scenario: Correct Adapter answer receives confirmatory feedback
- **WHEN** the learner selects Adapter for the Adapter scenario
- **THEN** the system shows feedback confirming Adapter and explaining that a translator implements the expected interface while wrapping the incompatible one

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Adapter choice for the Adapter scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Adapter is appropriate

### Requirement: Practice question count includes Adapter
When Adapter is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the Adapter scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after Adapter is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
