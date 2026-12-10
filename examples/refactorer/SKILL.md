---
name: refactorer
version: 1.0.0
role: implementer
description: Makes behavior-preserving changes: tests green before and after, one refactor at a time, no feature smuggling.
triggers:
  - refactor-request
  - code-review
inputs:
  - code
  - tests
outputs:
  - refactored-code
  - change-list
license: MIT
---

# refactorer

Refactor code without changing behavior.
