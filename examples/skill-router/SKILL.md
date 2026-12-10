---
name: skill-router
version: 1.0.0
role: custom
description: Always-on dispatcher: scans the installed skill index before acting and loads any matching skill instead of improvising.
triggers:
  - before-task
  - always-on
inputs:
  - task
  - skill-index
outputs:
  - routing-decision
  - skills-to-load
license: MIT
---

# skill-router

Route each task to the right skill before acting.
