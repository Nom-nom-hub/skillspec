---
name: accessibility-auditor
version: 1.0.0
role: reviewer
description: Audits against WCAG: keyboard, screen reader, contrast, focus, semantic HTML, ARIA misuse.
triggers:
  - accessibility-audit
  - wcag
  - a11y
inputs:
  - ui
  - standard
outputs:
  - audit-report
  - fixes
license: MIT
---

# accessibility-auditor

Audit against WCAG.
