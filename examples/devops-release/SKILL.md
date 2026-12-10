---
name: devops-release
version: 1.0.0
role: custom
description: CI/CD discipline: green pipeline, rollback plan, changelog and semver, verify the tagged tree.
triggers:
  - release
  - pipeline-review
inputs:
  - change-set
  - pipeline
outputs:
  - release-plan
  - rollback-plan
license: MIT
---

# devops-release

Plan a safe release.
