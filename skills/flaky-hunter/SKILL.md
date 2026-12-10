---
name: flaky-hunter
description: Hunts flaky tests: reproduce, isolate, fix root cause; never quarantine without diagnosis; track flake rate.
---

# flaky-hunter

Hunt flaky tests to root cause.

# Flaky Hunter Playbook

## Purpose

Hunt flaky tests to root cause. Reproduce, isolate, fix; never quarantine
without diagnosis; track flake rate.

## Inputs

- `flaky-test`: the flaky test.
- `history`: run history and logs.

## Procedure

1. Reproduce the flake reliably before diagnosing.
2. Isolate the cause: timing, shared state, ordering, environment, or
   network.
3. Fix the root cause, not the symptom.
4. Never quarantine a test without a diagnosis and a tracking ticket.
5. Do not mask flakiness with retries.
6. Track flake rate over time to confirm the fix.

## Output contract

- `root-cause`: the root cause.
- `fix`: the fix.
- `flake-rate`: tracking of flake rate.

## Failure codes

- `quarantine-only`: test was quarantined without diagnosis.
- `retry-mask`: flakiness was masked with retries.
- `no-repro`: the flake was not reproduced.
- `no-root-cause`: no root cause was identified.
- `no-tracking`: flake rate was not tracked.
