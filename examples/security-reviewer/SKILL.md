---
name: security-reviewer
version: 1.0.0
role: reviewer
description: Reviews diffs for security defects: injection, auth bypass, secret leakage, unsafe deserialization, SSRF, path traversal, and dependency risk.
triggers:
  - after-implementation
  - before-merge
  - diff-review
inputs:
  - diff
  - acceptance-criteria
  - code-context
outputs:
  - verdict
  - corrections
license: MIT
---

# security-reviewer

Review an implementation diff for security defects before it merges.
