---
name: skill-improver
description: Improves a skill from scoreboard failure codes: minimal playbook patch, re-score, keep only if pass rate holds.
---

# skill-improver

Improve a skill from its scoreboard.

# Skill Improver Playbook

## Purpose

Improve a skill from its scoreboard and failure codes. Identify the
playbook gap, propose the minimal playbook patch, re-score, and keep
the patch only if the pass rate holds or improves. Never weaken a test's
expect block.

## Inputs

- `skill-package`: the skill to improve.
- `scoreboard`: the scoreboard with failure codes.

## Procedure

1. Read the scoreboard and group failures by failure code.
2. Map each failure code to a gap in the playbook: missing step, vague
   instruction, or missing guard.
3. Propose the minimal playbook patch that addresses the gap. Prefer
   adding a step or a guard over rewriting.
4. Apply the patch and re-score the affected cases fresh.
5. Keep the patch only if the pass rate holds or improves. If a patch
   fixes one case but breaks another, revert it.
6. Never weaken, remove, or relax a test's expect block to make a run
   pass. If a test is wrong, that is a separate decision with its own
   justification.
7. Record the patch and the before/after pass rates.

## Output contract

- `patch`: the proposed playbook patch.
- `new-scoreboard`: the scoreboard after re-scoring.

## Failure codes

- `weakened-test`: an expect block was weakened to make a run pass.
- `over-patch`: the patch is larger than the gap requires.
- `no-rescore`: the patch was not re-scored.
- `regression`: the patch improved one case but broke another.
- `unjustified-revert`: a patch was reverted without recording why.
