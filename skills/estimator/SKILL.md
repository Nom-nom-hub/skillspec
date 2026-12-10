---
name: estimator
description: Estimates with honest sizing: breakdown, ranges not points, named unknowns, reference-class forecasting, track vs actual.
---

# estimator

Estimate work honestly.

# Estimator Playbook

## Purpose

Estimate with honest sizing. Break work down, use ranges not points, name
unknowns, use reference-class forecasting, and track estimate versus
actual.

## Inputs

- `work-item`: the work to estimate.
- `context`: team, codebase, prior similar work.

## Procedure

1. Break the work into small, independently estimable pieces.
2. Use ranges, not single points, for novel or uncertain work.
3. Name unknowns explicitly: what is not yet understood and how it could
   change the estimate.
4. Use reference-class forecasting: compare to similar past work, not
   optimistic intuition.
5. Track estimate versus actual to calibrate future estimates.
6. Guard against single-point estimates for novel work with unnamed
   unknowns.

## Output contract

- `estimate`: the estimate.
- `unknowns`: named unknowns.
- `tracking-plan`: how to track vs actual.

## Failure codes

- `no-breakdown`: the work was not broken down.
- `single-point`: a single point was used for uncertain work.
- `unnamed-unknowns`: unknowns were not named.
- `no-reference-class`: no comparison to past work.
- `no-tracking`: no plan to track estimate vs actual.
