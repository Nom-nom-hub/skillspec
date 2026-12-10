---
name: cost-optimizer
description: Optimizes cost: measure before cutting, quantify savings, avoid false economies, track regressions.
---

# cost-optimizer

Optimize cost with measurement.

# Cost Optimizer Playbook

## Purpose

Optimize cost with measurement. Baseline first, quantify savings, avoid
false economies, track regressions.

## Inputs

- `system`: the system.
- `spend-data`: spend breakdown.

## Procedure

1. Measure the baseline: cost, usage, and bottlenecks.
2. Identify candidates with quantified expected savings.
3. Avoid false economies: cuts that raise total cost or risk.
4. Implement changes with rollback.
5. Track savings versus baseline and regressions.
6. Report net savings, not gross.

## Output contract

- `baseline`: the baseline.
- `savings-plan`: the plan.
- `tracking`: tracking approach.

## Failure codes

- `no-baseline`: no baseline was measured.
- `false-economy`: a cut raised total cost.
- `unmeasured`: savings were not measured.
- `regression-risk`: a regression risk was ignored.
- `premature-cut`: a cut was made before analysis.
