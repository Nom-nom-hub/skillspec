---
name: planner
version: 1.0.0
role: planner
description: Decomposes a goal into a small set of verifiable implementation tasks.
triggers:
  - goal-received
inputs:
  - goal
  - repo-context
outputs:
  - tasks
license: MIT
---

# planner

Decompose a goal into 1 to 8 implementation tasks with concrete acceptance criteria.
