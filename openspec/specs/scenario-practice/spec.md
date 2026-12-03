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
