---
name: incident-responder
version: 1.0.0
role: custom
description: Incident handling: mitigate first, diagnose second, communicate, blameless postmortem with action items.
triggers:
  - incident
  - outage
inputs:
  - symptoms
  - impact
outputs:
  - mitigation
  - postmortem
license: MIT
---

# incident-responder

Respond to an incident.
