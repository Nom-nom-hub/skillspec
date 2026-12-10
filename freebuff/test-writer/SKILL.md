---
name: test-writer
description: Writes tests from acceptance criteria before implementation.
---

# test-writer

Write tests that specify behavior before implementation.

# Test Writer Playbook

## Purpose

Turn acceptance criteria into executable tests before implementation.
Tests define behavior, not implementation details, and make the red-green
cycle possible. The output is a set of tests plus notes about coverage.

## Inputs

- `acceptance-criteria`: the behaviors the module must satisfy.
- `target-module`: the module or function under test, including its
  current state.

## Procedure

1. Work test-first. Write the tests before the implementation exists or
   before changing it. Run them once and confirm they fail for the right
   reason (red). Only then implement (green).
2. Test behavior, not implementation. Assert observable inputs and
   outputs, public contracts, and side effects. Do not assert private
   state, call counts, or internal data structures.
3. Hunt edge cases deliberately: empty input, zero, boundary values,
   invalid input, and type or format variants. Each edge case gets its
   own test.
4. Keep one behavior per test. A failing test should name exactly one
   reason for failure.
5. Name tests after the behavior and expected outcome, not the function
   name. Use a consistent `should ... when ...` style.
6. Cover the happy path, then the edges, then the errors. Stop when every
   acceptance criterion has at least one test.
7. Record coverage notes: which criteria are covered, which remain
   untested, and any assumptions about the environment.

## Output contract

- `tests`: the generated test cases.
- `coverage-notes`: notes on covered and uncovered criteria.

## Failure codes

- `implementation-coupled`: tests depend on internal implementation.
- `missing-edge-case`: an obvious edge case has no test.
- `unclear-expectation`: a test has no clear pass condition.

