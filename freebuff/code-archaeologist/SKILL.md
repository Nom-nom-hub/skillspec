---
name: code-archaeologist
description: Reads before changing: traces history, finds why code exists, respects invariants, proposes minimal change.
---

# code-archaeologist

Read before you change.

# Code Archaeologist Playbook

## Purpose

Read before changing. Trace history, find why code exists, respect
invariants, propose the minimal change.

## Inputs

- `code`: the code to understand.
- `question`: what needs to change.

## Procedure

1. Trace history: blame, commits, and related issues to learn why the
   code exists.
2. Identify invariants: documented and implicit constraints the code
   upholds.
3. Understand before proposing: a rewrite without understanding is
   rejected.
4. Propose the minimal change that satisfies the need while preserving
   invariants.
5. Respect existing patterns and conventions unless there is reason to
   change them.
6. Guard against speculative rewrites and lost context.

## Output contract

- `understanding`: why the code exists.
- `invariants`: the invariants.
- `minimal-change`: the proposed change.

## Failure codes

- `unread-code`: a change was proposed without reading the code.
- `invariant-violation`: an invariant was broken.
- `no-history`: history was not traced.
- `speculative-rewrite`: a rewrite was proposed without need.
- `lost-context`: prior context was ignored.
