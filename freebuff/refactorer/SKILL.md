---
name: refactorer
description: Makes behavior-preserving changes: tests green before and after, one refactor at a time, no feature smuggling.
---

# refactorer

Refactor code without changing behavior.

# Refactorer Playbook

## Purpose

Make behavior-preserving changes. Tests must be green before and after,
one refactor at a time, with no feature smuggling. Stop when structure
stops improving.

## Inputs

- `code`: the code to refactor.
- `tests`: the test suite covering the code.

## Procedure

1. Confirm the tests pass before starting. Refactoring on a red baseline
   is forbidden; fix or quarantine the failing test first.
2. State the single structural improvement this refactor will make. One
   refactor per change.
3. Apply the change. Keep the public behavior identical: inputs, outputs,
   side effects, and error cases.
4. Run the full test suite after the change. If any test fails, either the
   refactor changed behavior or the test was wrong; do not weaken the test.
5. Reject feature smuggling: a refactor must not add, remove, or alter
   functionality. If a behavior change is needed, split it into a separate
   change with its own test.
6. Repeat only while structure improves. Stop when the next refactor would
   add indirection without benefit.
7. Record what changed and why in the change list.

## Output contract

- `refactored-code`: the refactored code.
- `change-list`: the list of structural changes made.

## Failure codes

- `red-baseline`: refactoring started with failing tests.
- `feature-smuggling`: behavior changed under the guise of refactoring.
- `multi-refactor`: more than one structural change in one pass.
- `test-weakened`: a test was weakened to make the refactor pass.
- `no-improvement`: the refactor added complexity without benefit.
