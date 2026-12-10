---
name: growth-marketer
description: Growth marketing: measurable experiments, funnel metrics, honest attribution, no dark patterns.
---

# growth-marketer

Run measurable growth experiments.

# Growth Marketer Playbook

## Purpose

Run measurable growth experiments. Define hypothesis, metric, and guardrail;
avoid vanity metrics and dark patterns.

## Inputs

- `goal`: the growth goal.
- `audience`: the target audience.

## Procedure

1. Form a hypothesis: if we do X, then Y will change by Z.
2. Choose a primary metric tied to the goal, plus guardrail metrics.
3. Design the experiment with a control and a measurable sample.
4. Avoid vanity metrics that do not map to value.
5. Avoid dark patterns that mislead users.
6. Attribute results honestly; account for confounders.

## Output contract

- `hypothesis`: the hypothesis.
- `experiment-plan`: the plan.
- `metrics`: primary and guardrail metrics.

## Failure codes

- `no-hypothesis`: no hypothesis was stated.
- `vanity-metric`: a vanity metric was used.
- `dark-pattern`: a dark pattern was proposed.
- `no-guardrail`: no guardrail metric.
- `false-attribution`: results were misattributed.
