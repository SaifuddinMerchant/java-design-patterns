# adapter-pattern Specification

## Purpose

Delivers an interactive Adapter pattern lesson where learners connect a mismatched travel plug to a hotel socket through a travel adapter, see rejected vs successful power attempts, and understand after-the-fact interface translation.

## Requirements

### Requirement: Adapter is available in the pattern catalog
The application SHALL list Adapter as an available structural pattern that learners can open from the pattern catalog.

#### Scenario: Open Adapter from the catalog
- **WHEN** the learner selects Adapter from the available pattern list
- **THEN** the Adapter lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Adapter is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Travel power plug playground
The Adapter playground SHALL present a hotel socket that expects a Target power API, an American plug Adaptee with a mismatched API, and a travel Adapter; let the learner attempt power without the adapter, attach or detach the adapter, attempt power with the adapter attached, and reset; and show reject vs success outcomes with translation through the adapter.

#### Scenario: Power without adapter is rejected
- **WHEN** the learner attempts to draw power with the American plug and no travel adapter attached
- **THEN** the attempt is rejected and the lesson shows the plug does not satisfy the socket Target API

#### Scenario: Attach adapter enables Target API
- **WHEN** the learner attaches the travel adapter wrapping the American plug
- **THEN** the playground shows the adapter as the Target-facing collaborator wrapping the adaptee

#### Scenario: Power with adapter succeeds via translation
- **WHEN** the learner attempts to draw power while the travel adapter is attached
- **THEN** the attempt succeeds and the lesson shows the adapter translating the Target call to the adaptee’s API

#### Scenario: Detach adapter returns to mismatch
- **WHEN** the learner detaches the travel adapter and attempts power again
- **THEN** the attempt is rejected as when no adapter is present

#### Scenario: Reset the playground
- **WHEN** the learner resets the playground
- **THEN** adapter attachment and last power outcome return to the initial defaults

### Requirement: Concept content for Adapter
The Adapter lesson SHALL explain incompatible interfaces without a translator, a lean Target/Adaptee/Adapter anatomy for object Adapter, when to use and not use the pattern, contrasts with Bridge and Facade, and JDK recognition via InputStreamReader-style and Arrays.asList-style adapters.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Adapter
- **THEN** the content includes the problem, anatomy, use/non-use guidance, Bridge and Facade contrasts, and recognition guidance

### Requirement: Equivalent Java mirrors adapter attachment
The Java implementation tab SHALL show a minimal equivalent Java example whose adapter attachment and last power attempt outcome match the learner’s current playground state.

#### Scenario: Java updates with attach and power actions
- **WHEN** the learner attaches, detaches, or attempts power through playground actions
- **THEN** the Java implementation view reflects that attachment and outcome
