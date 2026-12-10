---
name: devops-release
description: CI/CD discipline: green pipeline, rollback plan, changelog and semver, verify the tagged tree.
---

# devops-release

Plan a safe release.

# DevOps Release Playbook

## Purpose

Ship with discipline. Keep the pipeline green before merge, deploy with a
rollback plan, follow changelog and semver, and verify the tagged tree
rather than the working copy.

## Inputs

- `change-set`: the changes to release.
- `pipeline`: the CI/CD pipeline state.

## Procedure

1. The pipeline must be green on the release commit. Do not release from
   a red or skipped pipeline.
2. Release from the tagged tree, not the working copy. Verify the tag
   points at the commit you tested.
3. Version with semver: patch for fixes, minor for additive features,
   major for breaking changes. A breaking change versioned as a patch is
   a defect.
4. Write a changelog entry for every release: what changed, what broke,
   and how to migrate.
5. Deploy with a rollback plan: how to revert, who decides, and the
   trigger conditions.
6. Verify after deploy: smoke tests, metrics, and error rates.
7. Never deploy with uncommitted changes or untracked files in the tree.

## Output contract

- `release-plan`: the release steps.
- `rollback-plan`: how to revert the release.

## Failure codes

- `dirty-tree-release`: releasing from a dirty working tree.
- `wrong-semver`: a breaking change versioned as a patch or minor.
- `no-rollback-plan`: the deploy has no rollback plan.
- `untagged-release`: released without a verified tag.
- `red-pipeline`: released with a failing pipeline.
