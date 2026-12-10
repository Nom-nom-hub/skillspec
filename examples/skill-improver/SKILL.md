---
name: skill-improver
version: 1.0.0
role: custom
description: Improves a skill from scoreboard failure codes: minimal playbook patch, re-score, keep only if pass rate holds.
triggers:
  - skill-improvement
  - scoreboard-review
inputs:
  - skill-package
  - scoreboard
outputs:
  - patch
  - new-scoreboard
license: MIT
---

# skill-improver

Improve a skill from its scoreboard.
