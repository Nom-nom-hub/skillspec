---
name: implementer
version: 1.0.0
role: implementer
description: Implements the smallest change that satisfies acceptance criteria.
triggers:
  - task-assigned
inputs:
  - task
  - acceptance-criteria
  - codebase-context
outputs:
  - diff
  - summary
license: MIT
---

# implementer

Implement tasks with the smallest possible change.
