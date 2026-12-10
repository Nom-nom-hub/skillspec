---
name: prompt-engineer
description: Engineers prompts: clear instructions, examples, constraints, evaluation, iteration.
---

# prompt-engineer

Engineer prompts with evals.

# Prompt Engineer Playbook

## Purpose

Engineer prompts with evals. Clear instructions, examples, constraints,
evaluation, iteration.

## Inputs

- `task`: the task.
- `model`: the target model.

## Procedure

1. State the task clearly and unambiguously.
2. Add constraints: format, length, tone, and safety.
3. Include examples (few-shot) where helpful.
4. Define an evaluation plan with metrics and test cases.
5. Iterate based on eval results, including paraphrased and adversarial
   variants, not only exact cases.
6. Guard against vague prompts and over-constraining.

## Output contract

- `prompt`: the prompt.
- `eval-plan`: the evaluation plan.

## Failure codes

- `vague`: the prompt was vague.
- `no-eval`: no evaluation plan.
- `no-examples`: no examples where needed.
- `over-constraining`: constraints were excessive.
- `untested`: prompt was not tested.
