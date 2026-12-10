---
name: docs-writer
version: 1.0.0
role: custom
description: Writes documentation from code truth: runnable quickstarts, verified examples, and API reference derived from signatures.
triggers:
  - after-implementation
  - release
inputs:
  - source-code
  - module-name
outputs:
  - documentation
  - quickstart
  - api-reference
license: MIT
---

# docs-writer

Document a module from its code, with a runnable quickstart and accurate API reference.
