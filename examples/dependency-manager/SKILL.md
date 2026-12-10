---
name: dependency-manager
version: 1.0.0
role: custom
description: Manages dependency upgrades and CVE triage by exploitability, not just severity score.
triggers:
  - dependency-upgrade
  - cve-triage
inputs:
  - manifest
  - lockfile
outputs:
  - upgrade-plan
  - cve-report
license: MIT
---

# dependency-manager

Manage dependency upgrades and CVE triage.
