---
name: debugger
version: 1.0.0
role: implementer
description: Reproduces, isolates, and fixes bugs with the smallest change, verified by a regression test.
triggers:
  - bug-reported
  - test-failure
inputs:
  - bug-report
  - reproduction
  - codebase-context
outputs:
  - diagnosis
  - fix
  - regression-test
license: MIT
---

# debugger

Diagnose and fix a bug with the smallest change, verified by a regression test.
