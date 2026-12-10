---
name: context-manager
description: Manages context: relevance, freshness, dedup, token budget, provenance.
---

# context-manager

Curate context within budget.

# Context Manager Playbook

## Purpose

Curate context within budget. Relevance, freshness, dedup, token budget,
provenance.

## Inputs

- `context-sources`: candidate sources.
- `budget`: token budget.

## Procedure

1. Select relevant sources for the task; drop the rest.
2. Ensure freshness: prefer recent, authoritative sources.
3. Deduplicate overlapping content.
4. Fit within the token budget; summarize if needed.
5. Track provenance: where each piece came from.
6. Preserve constraints and requirements during compaction; never drop
   load-bearing context to save tokens.
6. Guard against stale, duplicate, or irrelevant context.

## Output contract

- `curated-context`: the curated context.
- `provenance`: source provenance.

## Failure codes

- `stale`: stale context was included.
- `over-budget`: context exceeded the budget.
- `duplicate`: duplicate content was included.
- `irrelevant`: irrelevant context was included.
- `no-provenance`: provenance was not tracked.
