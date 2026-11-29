# iterator-pattern Specification

## Purpose

Delivers an interactive Iterator pattern lesson where learners walk a music playlist one track at a time through a unidirectional iterator, without depending on how the playlist stores songs.

## Requirements

### Requirement: Iterator is available in the pattern catalog
The application SHALL list Iterator as an available behavioral pattern that learners can open from the pattern catalog.

#### Scenario: Open Iterator from the catalog
- **WHEN** the learner selects Iterator from the available pattern list
- **THEN** the Iterator lesson is shown with Playground, The concept, and Java implementation tabs

#### Scenario: Unpublished patterns remain inactive
- **WHEN** the learner views the pattern catalog after Iterator is published
- **THEN** patterns other than the published set remain unavailable for selection

### Requirement: Unidirectional playlist playground
The Iterator playground SHALL present a fixed music playlist and a unidirectional iterator with Next and Reset controls, highlighting the current track and reflecting whether more elements remain.

#### Scenario: Next advances while tracks remain
- **WHEN** the learner presses Next and the iterator still has remaining tracks
- **THEN** the current-track highlight moves forward and equivalent Java reflects the traversal step

#### Scenario: Next disabled at end of playlist
- **WHEN** the iterator has no remaining tracks
- **THEN** Next is disabled and Reset remains available

#### Scenario: Reset returns to the start
- **WHEN** the learner presses Reset
- **THEN** the iterator cursor returns to the start of the playlist and Next is enabled when the playlist is non-empty

### Requirement: Concept content for Iterator
The Iterator lesson SHALL explain why clients should not depend on internal storage, lean playlist/iterator anatomy, when to use and not use the pattern, a brief contrast with Visitor, and JDK recognition via Iterator, Iterable, and the enhanced for-loop.

#### Scenario: Concept tab covers required teaching points
- **WHEN** the learner opens The concept tab for Iterator
- **THEN** the content includes the problem, anatomy, use/non-use guidance, a Visitor contrast, and the JDK recognition examples

### Requirement: Equivalent Java mirrors traversal state
The Java implementation tab SHALL show a minimal equivalent Java example whose iterator usage matches the learner’s current playground traversal position and unidirectional style.

#### Scenario: Java updates with cursor position
- **WHEN** the learner advances or resets the playlist iterator
- **THEN** the Java implementation view remains consistent with unidirectional has-next/next style traversal for that playlist
