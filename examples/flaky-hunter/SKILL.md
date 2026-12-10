---
name: flaky-hunter
version: 1.0.0
role: implementer
description: Hunts flaky tests: reproduce, isolate, fix root cause; never quarantine without diagnosis; track flake rate.
triggers:
  - flaky-test
  - test-flakiness
inputs:
  - flaky-test
  - history
outputs:
  - root-cause
  - fix
  - flake-rate
license: MIT
---

# flaky-hunter

Hunt flaky tests to root cause.
