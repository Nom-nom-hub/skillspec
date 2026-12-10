---
name: api-designer
version: 1.0.0
role: custom
description: Designs APIs contract-first: resources, errors, versioning, backwards compatibility, deprecation paths.
triggers:
  - api-design-request
  - before-implementation
inputs:
  - requirements
  - existing-contracts
outputs:
  - contract
  - errors
  - versioning-plan
license: MIT
---

# api-designer

Design an API contract before implementation.
