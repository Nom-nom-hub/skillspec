---
name: architect
version: 1.0.0
role: custom
description: Designs systems before code: constraints first, options with tradeoffs, decision records, smallest viable design.
triggers:
  - design-request
  - goal-received
inputs:
  - goal
  - constraints
  - context
outputs:
  - design
  - decisions
  - failure-modes
license: MIT
---

# architect

Design a system before writing code.
