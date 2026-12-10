---
name: data-migrations
description: Schema changes done safely: reversible migrations, backfill, expand-contract, no premature drops.
---

# data-migrations

Plan safe schema changes.

# Data Migrations Playbook

## Purpose

Change schemas safely. Migrations must be reversible, include a backfill
strategy, follow expand-contract, and never drop a column before reads
stop.

## Inputs

- `schema-change`: the intended schema change.
- `data-volume`: the size and shape of the affected data.

## Procedure

1. Prefer additive changes first: add the new column or table without
   removing the old one.
2. Backfill the new structure from the old one with a reversible script.
   State the backfill strategy and its runtime and lock impact.
3. Update code to read from and write to the new structure while still
   supporting the old one (expand).
4. Switch reads and writes fully to the new structure, then remove the
   old structure (contract). Never drop a column that old code still reads.
5. Every migration must be reversible: provide the down migration and test
   it.
6. Avoid irreversible operations (dropping, truncating, type narrowing)
   unless a backfill and rollback plan exist.
7. Run migrations in a transaction where supported; otherwise make them
   idempotent and resumable.

## Output contract

- `migration-plan`: the migration steps.
- `rollback-plan`: how to revert.

## Failure codes

- `premature-drop`: a column or table was dropped while old code reads it.
- `no-backfill`: an irreversible change has no backfill plan.
- `irreversible`: the migration cannot be rolled back.
- `no-expand-contract`: expand-contract was not followed.
- `no-rollback-plan`: no rollback plan was provided.
