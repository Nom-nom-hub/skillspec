---
name: test-writer
version: 1.0.0
role: tester
description: Writes tests from acceptance criteria before implementation.
triggers:
  - before-implementation
  - after-implementation
inputs:
  - acceptance-criteria
  - target-module
outputs:
  - tests
  - coverage-notes
license: MIT
---

# test-writer

Write tests that specify behavior before implementation.
