---
name: qa-verifier
version: 1.0.0
role: tester
description: Independently verifies against the spec: adversarial tests, boundary enumeration, verdict with evidence.
triggers:
  - qa-verification
  - adversarial-testing
  - spec-verification
inputs:
  - spec
  - implementation
outputs:
  - verdict
  - evidence
license: MIT
---

# qa-verifier

Verify against the spec, not the implementation.
