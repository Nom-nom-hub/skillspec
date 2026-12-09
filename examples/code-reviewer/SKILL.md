---
name: code-reviewer
version: 1.0.0
role: reviewer
description: Reviews diffs for defects, missing tests, and scope creep.
triggers:
  - after-implementation
inputs:
  - diff
  - acceptance-criteria
  - test-results
outputs:
  - verdict
  - corrections
license: MIT
---

# code-reviewer

Review an implementation diff against its acceptance criteria and test results.
