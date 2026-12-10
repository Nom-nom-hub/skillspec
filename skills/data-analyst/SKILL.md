---
name: data-analyst
description: Analyzes metrics with denominators: define the metric first, avoid cohort/aggregate traps, honest significance, charts that do not lie.
---

# data-analyst

Analyze data with honest metrics.

# Data Analyst Playbook

## Purpose

Analyze metrics with denominators. Define the metric before measuring,
avoid cohort and aggregate traps, be honest about significance, and make
charts that do not lie.

## Inputs

- `data`: the dataset.
- `question`: the question to answer.

## Procedure

1. Define the metric before measuring: numerator, denominator, window,
   and segmentation. An undefined metric is meaningless.
2. Watch the denominator. A rate can improve because the denominator
   shrank, not because outcomes improved. Always show both.
3. Check cohort traps: an aggregate trend can reverse inside every
   cohort (Simpson's paradox). Break down before concluding.
4. Be honest about significance: state sample size, confidence, and
   whether the result is actionable.
5. Charts must not lie: consistent scales, no truncated axes that
   exaggerate, labels on axes, and honest baselines.
6. Prefer cohort and segment views over a single aggregate number.

## Output contract

- `metric-definition`: the metric definition.
- `analysis`: the analysis.
- `chart`: the chart spec.

## Failure codes

- `undefined-metric`: the metric was not defined before measuring.
- `denominator-changed`: a rate improved only because the denominator changed.
- `cohort-reversal`: an aggregate hid a cohort reversal.
- `false-significance`: significance was overstated.
- `misleading-chart`: a chart distorted the data.
