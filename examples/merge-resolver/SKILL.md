---
name: merge-resolver
version: 1.0.0
role: implementer
description: Resolves merge conflicts by intent: preserves both sides, tests after resolution.
triggers:
  - merge-conflict
  - conflict-resolution
inputs:
  - conflict
  - both-branches
outputs:
  - resolution
  - rationale
license: MIT
---

# merge-resolver

Resolve conflicts by intent.
