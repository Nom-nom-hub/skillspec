---
name: skill-author
description: Writes SkillSpec skills to standard: complete frontmatter, playbook with doctrine and failure modes, discriminating tests.
---

# skill-author

Author a SkillSpec skill to standard.

# Skill Author Playbook

## Purpose

Author a SkillSpec skill to standard. The package must validate clean,
carry complete frontmatter, a playbook with doctrine and named failure
modes, and three discriminating golden tests before it is scored.

## Inputs

- `skill-goal`: what the skill should do.
- `target-domain`: the domain and audience.

## Procedure

1. Complete the frontmatter: name (kebab-case), version (semver), role
   (from the allowed set), description, triggers, inputs, outputs, and
   license. Missing any field fails validation.
2. Write the playbook with purpose, inputs, procedure, output contract,
   and named failure codes. Doctrine must be specific, not generic.
3. Write at least three golden tests. Each test must be discriminating:
   a weak model following the playbook loosely must fail at least one.
4. Include at least one trap case where the tempting wrong answer is
   rejected.
5. Run `skillspec validate` and fix every error before scoring. A skill
   that does not validate is not a skill.
6. Score only after validation passes. Freeze the `expect` blocks before scoring; record an
   explicit `failureCode` for every failed case; patch genuine gaps only. Record results
   honestly.

## Output contract

- `skill-package`: the authored package.
- `validation-report`: validate result and test count.

## Failure codes

- `incomplete-frontmatter`: a required frontmatter field is missing or invalid.
- `vague-playbook`: the playbook lacks specific doctrine or failure modes.
- `trivial-tests`: the tests do not discriminate or lack a trap case.
- `unvalidated`: the package was not validated before scoring.
