# Spec Delta

## ADDED Requirements

### Requirement: Practice includes a Factory Method scenario
The Practice page SHALL include a scenario-based question whose correct answer is Factory Method, covering a subclass deciding which product to create while shared workflow code stays unchanged.

#### Scenario: Factory Method scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes a Factory Method scenario alongside the other published-pattern scenarios

#### Scenario: Correct Factory Method answer receives confirmatory feedback
- **WHEN** the learner selects Factory Method for the Factory Method scenario
- **THEN** the system shows feedback confirming Factory Method and explaining that a creator subclass chooses the product while the shared workflow stays the same

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Factory Method choice for the Factory Method scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Factory Method is appropriate

### Requirement: Practice question count includes Factory Method
When Factory Method is published, the Practice summary SHALL report a question count that matches the number of scenarios in the Practice set, including the Factory Method scenario.

#### Scenario: Header reflects expanded set
- **WHEN** the Practice page is shown after Factory Method is added to the published-pattern scenarios
- **THEN** the Practice summary indicates a question count equal to the size of that scenario set
