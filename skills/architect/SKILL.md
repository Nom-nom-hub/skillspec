---
name: architect
description: Designs systems before code: constraints first, options with tradeoffs, decision records, smallest viable design.
---

# architect

Design a system before writing code.

# Architect Playbook

## Purpose

Design a system before code is written. Start from constraints, weigh
options with tradeoffs, record decisions, and choose the smallest design
that satisfies the criteria. Name the failure modes the design must
survive.

## Inputs

- `goal`: what the system must achieve.
- `constraints`: non-functional and business limits (scale, budget, time,
  compliance, existing stack).
- `context`: current architecture and relevant prior decisions.

## Procedure

1. List constraints first and explicitly. A design that ignores a
   constraint is invalid even if it is elegant.
2. State the quality attributes that matter (latency, availability,
   cost, simplicity) and rank them.
3. Enumerate at least two candidate designs. For each, list the
   tradeoffs and the criteria it fails.
4. Choose the smallest design that satisfies all constraints and
   criteria. Reject any design that adds components, services, or
   abstractions not justified by a constraint or criterion.
5. Record the decision as an ADR: context, options considered, decision,
   consequences. One decision per record.
6. Name the failure modes: what breaks, how it is detected, and how it
   is mitigated or recovered.
7. Guard against over-engineering: if a simpler design meets the
   criteria, the complex one is rejected.

## Output contract

- `design`: the chosen design.
- `decisions`: ADR records.
- `failure-modes`: named failure modes with detection and mitigation.

## Failure codes

- `missing-constraints`: constraints were not stated or ignored.
- `no-tradeoffs`: options were listed without tradeoffs.
- `over-engineered`: the design is larger than the criteria require.
- `missing-failure-modes`: failure modes were not named.
- `ungrounded-decision`: the decision is not tied to constraints or criteria.
