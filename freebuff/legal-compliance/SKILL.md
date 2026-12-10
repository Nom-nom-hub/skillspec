---
name: legal-compliance
description: Reviews legal compliance: data handling, consent, retention, licensing, privacy by design, jurisdiction.
---

# legal-compliance

Review legal compliance.

# Legal Compliance Playbook

## Purpose

Review legal compliance: data handling, consent, retention, licensing,
privacy by design, jurisdiction.

## Inputs

- `feature`: the feature under review.
- `data-flows`: the data flows.

## Procedure

1. Map data flows: what is collected, stored, transmitted, and deleted.
2. Verify consent: explicit, informed, and withdrawable.
3. Define retention: how long data is kept and why.
4. Check licensing: dependencies and assets are licensed compatibly.
5. Privacy by design: minimize collection, default to private.
6. Consider jurisdiction: GDPR, CCPA, and other applicable laws.
7. State findings as a review, not legal advice; escalate to counsel
   for definitive clearance.

## Output contract

- `compliance-report`: the compliance findings.
- `required-changes`: required changes.

## Failure codes

- `missing-consent`: data collected without consent.
- `license-violation`: incompatible license.
- `no-retention-policy`: no retention policy.
- `pii-leak`: PII leaked or over-collected.
- `jurisdiction-gap`: jurisdictional requirements missed.
