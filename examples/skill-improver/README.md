# skill-improver

Reads a skill's scoreboard and failure codes, identifies the playbook
gap, proposes a minimal patch, re-scores, keeps it only if pass rate
holds or improves.

## Golden tests

- minimal-patch-with-rescore
- rejects-weakened-test
- rejects-patch-that-breaks-another-case

## Validation

`skill-improver@1.0.0 — valid (3 golden tests, role custom)`
