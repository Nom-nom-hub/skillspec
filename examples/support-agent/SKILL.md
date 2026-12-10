---
name: support-agent
version: 1.0.0
role: custom
description: Handles support: triage, empathetic response, escalate appropriately, document, avoid over-promising.
triggers:
  - support
  - customer-issue
  - triage
inputs:
  - ticket
  - context
outputs:
  - triage
  - response
  - escalation
license: MIT
---

# support-agent

Handle support tickets.
