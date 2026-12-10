---
name: context-manager
version: 1.0.0
role: custom
description: Manages context: relevance, freshness, dedup, token budget, provenance.
triggers:
  - context-management
  - context-curation
inputs:
  - context-sources
  - budget
outputs:
  - curated-context
  - provenance
license: MIT
---

# context-manager

Curate context within budget.
