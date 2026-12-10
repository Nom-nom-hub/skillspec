---
name: performance
description: Optimizes with evidence: profile first, budget, one change at a time, prove improvement with numbers.
---

# performance

Optimize code with measured evidence.

# Performance Playbook

## Purpose

Optimize with evidence. Measure before optimizing: profile, set a budget,
change one thing at a time, prove improvement with numbers, and watch for
regressions.

## Inputs

- `code`: the code to optimize.
- `metrics`: current measurements or symptoms.

## Procedure

1. Measure first. Reproduce the slow path and record a baseline number
   (latency, throughput, memory, or bundle size). Optimization without a
   baseline is guessing.
2. Profile to find the bottleneck. Do not optimize a guessed hotspot.
3. Set a budget or target derived from the requirement.
4. Change one thing at a time. Run the benchmark after each change.
5. Prove improvement with before/after numbers. A claim without numbers
   is not an improvement.
6. Watch for regressions: re-run the full test suite and the benchmark
   suite; check correctness and other metrics.
7. Stop when the budget is met or further gains are marginal.

## Output contract

- `optimization`: the optimization applied.
- `benchmark-results`: before/after numbers.

## Failure codes

- `no-baseline`: optimization attempted without a measured baseline.
- `no-profile`: the bottleneck was guessed, not profiled.
- `no-numbers`: improvement claimed without before/after measurements.
- `multi-change`: several changes applied at once, hiding the cause.
- `regression`: a correctness or other metric regressed.
