---
name: dependency-manager
description: Manages dependency upgrades and CVE triage by exploitability, not just severity score.
---

# dependency-manager

Manage dependency upgrades and CVE triage.

# Dependency Manager Playbook

## Purpose

Manage dependency upgrades and CVE triage. Read changelogs, upgrade one
major at a time, run the full suite, and triage CVEs by exploitability
rather than severity score alone.

## Inputs

- `manifest`: the dependency manifest.
- `lockfile`: the lockfile.

## Procedure

1. Read the changelog and migration guide for each upgrade before
   changing versions.
2. Upgrade one major version at a time. Never upgrade several majors in
   one step; failures become unattributable.
3. Run the full test suite after each upgrade. Fix or roll back on failure.
4. Triage CVEs by exploitability in this usage, not by CVSS score alone.
   A high-severity CVE that is not reachable in this code is lower
   priority than a lower-severity CVE that is reachable and exploitable.
5. Prefer patch and minor upgrades for security fixes; major upgrades only
   when needed.
6. Pin and verify checksums; do not widen ranges to "latest".
7. Record the upgrade plan and the CVE decisions.

## Output contract

- `upgrade-plan`: the planned upgrades.
- `cve-report`: the CVE triage decisions.

## Failure codes

- `multi-major-upgrade`: several majors upgraded at once.
- `no-changelog-review`: changelog was not read.
- `no-full-suite`: the full suite was not run.
- `severity-only-triage`: CVEs triaged by score, not exploitability.
- `unpinned-range`: a range was widened to "latest".
