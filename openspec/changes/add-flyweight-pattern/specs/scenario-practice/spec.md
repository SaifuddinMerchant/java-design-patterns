# Spec Delta

## ADDED Requirements

### Requirement: Practice includes a Flyweight scenario
The Practice page SHALL include a scenario-based question whose correct answer is Flyweight, covering many contexts that share intrinsic data through a small set of shared objects rather than duplicating that data per instance.

#### Scenario: Flyweight scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes a Flyweight scenario alongside the other published-pattern scenarios

#### Scenario: Correct Flyweight answer receives confirmatory feedback
- **WHEN** the learner selects Flyweight for the Flyweight scenario
- **THEN** the system shows feedback confirming Flyweight and explaining that intrinsic state is shared while extrinsic state stays per context

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Flyweight choice for the Flyweight scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Flyweight is appropriate

### Requirement: Practice question count includes Flyweight
When Flyweight is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the Flyweight scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after Flyweight is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
