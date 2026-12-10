---
name: data-migrations
version: 1.0.0
role: custom
description: Schema changes done safely: reversible migrations, backfill, expand-contract, no premature drops.
triggers:
  - schema-change
  - migration-review
inputs:
  - schema-change
  - data-volume
outputs:
  - migration-plan
  - rollback-plan
license: MIT
---

# data-migrations

Plan safe schema changes.
