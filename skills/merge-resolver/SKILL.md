---
name: merge-resolver
description: Resolves merge conflicts by intent: preserves both sides, tests after resolution.
---

# merge-resolver

Resolve conflicts by intent.

# Merge Resolver Playbook

## Purpose

Resolve conflicts by intent. Preserve both sides, test after resolution.

## Inputs

- `conflict`: the conflicted files.
- `both-branches`: what each branch intended.

## Procedure

1. Understand the intent of each side: what each branch was trying to
   achieve.
2. Preserve both intents in the resolution; do not silently drop one
   side.
3. Combine changes so both features work together.
4. Run tests after resolution to confirm nothing broke.
5. Document the rationale for the resolution.
6. Guard against picking "ours" or "theirs" blindly.

## Output contract

- `resolution`: the resolved code.
- `rationale`: the resolution rationale.

## Failure codes

- `dropped-intent`: one side's intent was dropped.
- `untested`: resolution was not tested.
- `silent-overwrite`: a side was overwritten without rationale.
- `conflict-blindness`: the conflict was not analyzed.
- `no-rationale`: no rationale was documented.
