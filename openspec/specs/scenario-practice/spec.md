# Scenario Practice Specification

## Purpose

Provides scenario-based Practice questions that ask learners to choose an appropriate design pattern for a situation, with immediate feedback, covering each published pattern including Builder.

## Requirements

### Requirement: Practice includes a Builder scenario
The Practice page SHALL include a scenario-based question whose correct answer is Builder, in addition to the existing Decorator and Singleton scenarios.

#### Scenario: Builder scenario is present
- **WHEN** the learner opens the Practice page
- **THEN** the question set includes a Builder scenario alongside Decorator and Singleton scenarios

#### Scenario: Correct Builder answer receives confirmatory feedback
- **WHEN** the learner selects Builder for the Builder scenario
- **THEN** the system shows feedback confirming Builder and explaining incremental construction of a complex object

#### Scenario: Incorrect answer receives corrective feedback
- **WHEN** the learner selects a non-Builder choice for the Builder scenario
- **THEN** the system shows feedback explaining why that pattern is not the best fit and why Builder is appropriate

### Requirement: Practice presents published-pattern scenarios in randomized order
The Practice page SHALL present its scenario questions in randomized order and update its summary copy to reflect the number of questions in the set.

#### Scenario: Question order can vary between visits
- **WHEN** the learner opens the Practice page
- **THEN** the scenarios appear in an order that is not fixed to a single permanent sequence

#### Scenario: Practice header reflects question count
- **WHEN** the Practice page is shown with three published-pattern scenarios
- **THEN** the Practice summary indicates three questions
