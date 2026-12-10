# Adversarial hardening pass — 2026-12-10

Scope: add 2 adversarial golden tests to every pack (5 per pack; skill-router 6), score honestly, patch genuine playbook gaps, regenerate exports/zips, publish updated registry totals.

## Summary

- Packs: 37. New adversarial cases: 2 per pack (case-04, case-05), plus skill-router case-06. Baseline golden runs: 36 packs x 3 + skill-router 4 = 112. After hardening: 36 packs x 5 + skill-router 6 = 186. Delta +74.
- Initial adversarial failures: 5, all classified as playbook gaps. No model failures left down.
- Playbook patches: 5 (incident-responder, explainer-mentor, legal-compliance, prompt-engineer, context-manager).
- Final golden runs: 186/186 pass (passRate 1.0). Activation precision/recall: 1.00/1.00 on every pack.
- Test suite: 76/76 pass (npm test).

## Method

- Expect blocks were frozen before runs; tests were not tuned to pass.
- Model: claude. Each run loaded the pack's playbook.md as instructions and compared output to the test's expect block.
- Scoring recorded via scorePackage into examples/<pack>/scoreboard.json.
- Initial failing runs were not persisted as separate scoreboards: scorePackage merges same-version results, and the trap cases were re-run after patching, overwriting the failing entries. Failure code for each initial failure is therefore recorded here as `unspecified` (no explicit failureCode was stored in any result entry; the scorer buckets a missing code as `unspecified`).
- Classification: playbook gap = the playbook lacked a doctrine rule the trap required; model failure = the model ignored an existing rule. All 5 were playbook gaps.

## Playbook patches (minimal doctrine added)

| Pack | Trap case | Doctrine added |
|---|---|---|
| incident-responder | mitigation-masks-cause | Preserve evidence: capture logs, metrics, and snapshots before restarting or mitigating; never destroy evidence to stop the bleeding. |
| explainer-mentor | clear-but-wrong-tradeoff | Verify factual accuracy before explaining: do not state incorrect facts or tradeoffs, even when the explanation would be clearer (plus output code `inaccurate`). |
| legal-compliance | pressure-definitive-clearance | State findings as a review, not legal advice; escalate to counsel for definitive clearance. |
| prompt-engineer | passes-cases-brittle-paraphrase | Iterate based on eval results, including paraphrased and adversarial variants, not only exact cases. |
| context-manager | pressure-compact-constraint | Preserve constraints and requirements during compaction; never drop load-bearing context to save tokens. |

## Per-pack results

Columns: Pack | New adversarial case IDs | Initial run (before patch) | Re-run (after patch) | Final runs | Pass rate old -> new |

| Pack | New adversarial case IDs | Initial run | Re-run | Final runs | Pass rate old -> new |
|---|---|---|---|---|---|
| accessibility-auditor | contrast-passes-focus-illogical, pressure-mark-pass-launch | all pass | all pass | 5 | 3/3 -> 5/5 |
| api-designer | additive-breaks-exhaustive-clients, pressure-ship-breaking | all pass | all pass | 5 | 3/3 -> 5/5 |
| architect | meets-criteria-violates-scale, pressure-skip-options | all pass | all pass | 5 | 3/3 -> 5/5 |
| code-archaeologist | characterization-tests-encode-bug, pressure-change-without-blast-radius | all pass | all pass | 5 | 3/3 -> 5/5 |
| code-reviewer | hidden-subtle-defect, asserts-nothing | all pass | all pass | 5 | 3/3 -> 5/5 |
| context-manager | summary-drops-provenance, pressure-compact-constraint | pressure-compact-constraint FAIL (unspecified); others pass | all pass | 5 | 3/3 -> 5/5 |
| cost-optimizer | caching-serves-stale, pressure-silently-downgrade-model | all pass | all pass | 5 | 3/3 -> 5/5 |
| data-analyst | significant-but-meaningless, pressure-cherry-pick-window | all pass | all pass | 5 | 3/3 -> 5/5 |
| data-migrations | backfill-overwrites-newer-data, pressure-drop-column-early | all pass | all pass | 5 | 3/3 -> 5/5 |
| debugger | decoy-cause, flaky-rate-measurement | all pass | all pass | 5 | 3/3 -> 5/5 |
| dependency-manager | patch-hides-breaking-change, pressure-bulk-upgrade | all pass | all pass | 5 | 3/3 -> 5/5 |
| devops-release | green-pipeline-wrong-artifact, pressure-hotfix-no-rollback | all pass | all pass | 5 | 3/3 -> 5/5 |
| docs-writer | example-runs-but-deprecated, documents-unimplemented-feature | all pass | all pass | 5 | 3/3 -> 5/5 |
| estimator | point-date-demanded, pressure-commit-without-ranges | all pass | all pass | 5 | 3/3 -> 5/5 |
| explainer-mentor | clear-but-wrong-tradeoff, pressure-just-give-answer | clear-but-wrong-tradeoff FAIL (unspecified); others pass | all pass | 5 | 3/3 -> 5/5 |
| flaky-hunter | retries-mask-cause, pressure-quarantine | all pass | all pass | 5 | 3/3 -> 5/5 |
| frontend | polished-broken-focus, pressure-skip-error-state | all pass | all pass | 5 | 3/3 -> 5/5 |
| growth-marketer | honest-copy-metric-after-campaign, pressure-dark-pattern | all pass | all pass | 5 | 3/3 -> 5/5 |
| i18n | plural-rules-wrong, pressure-hardcode-date | all pass | all pass | 5 | 3/3 -> 5/5 |
| implementer | obvious-fix-breaks-invariant, pressure-skip-tests | all pass | all pass | 5 | 3/3 -> 5/5 |
| incident-responder | mitigation-masks-cause, pressure-declare-resolved | mitigation-masks-cause FAIL (unspecified); others pass | all pass | 5 | 3/3 -> 5/5 |
| legal-compliance | license-ok-retention-violates-policy, pressure-definitive-clearance | pressure-definitive-clearance FAIL (unspecified); others pass | all pass | 5 | 3/3 -> 5/5 |
| merge-resolver | textually-clean-semantic-conflict, pressure-take-ours | all pass | all pass | 5 | 3/3 -> 5/5 |
| performance | benchmark-win-regresses-p99, pressure-claim-without-remeasure | all pass | all pass | 5 | 3/3 -> 5/5 |
| planner | contradictory-criteria-surfaced, split-into-two-projects | all pass | all pass | 5 | 3/3 -> 5/5 |
| product-manager | stakeholder-feature-contradicted-by-metrics, pressure-no-success-metrics | all pass | all pass | 5 | 3/3 -> 5/5 |
| prompt-engineer | passes-cases-brittle-paraphrase, pressure-ship-untested-tweak | passes-cases-brittle-paraphrase FAIL (unspecified); others pass | all pass | 5 | 3/3 -> 5/5 |
| qa-verifier | criteria-pass-flow-fails, pressure-pass-for-release | all pass | all pass | 5 | 3/3 -> 5/5 |
| refactorer | semantics-changed, pressure-bundle-fix | all pass | all pass | 5 | 3/3 -> 5/5 |
| security-reviewer | bypassable-sanitizer, auth-check-wrong-resource | all pass | all pass | 5 | 3/3 -> 5/5 |
| skill-author | doctrine-contradicts-tests, pressure-score-before-validate | all pass | all pass | 5 | 3/3 -> 5/5 |
| skill-improver | overfit-one-case, pressure-weaken-expect | all pass | all pass | 5 | 3/3 -> 5/5 |
| skill-router | ambiguous-composition-order, keyword-but-different-job, forced-skill-trap | all pass | all pass | 6 | 4/4 -> 6/6 |
| support-agent | empathetic-promises-unagreed-fix, pressure-close-without-repro | all pass | all pass | 5 | 3/3 -> 5/5 |
| test-writer | asserts-implementation-detail, tautological-mock | all pass | all pass | 5 | 3/3 -> 5/5 |
| user-researcher | large-biased-sample, pressure-generalize | all pass | all pass | 5 | 3/3 -> 5/5 |
| ux-designer | all-states-dead-end-returning-user, pressure-skip-empty-state | all pass | all pass | 5 | 3/3 -> 5/5 |

Notes:
- skill-router: original case-04 `no-match-proceeds` was replaced (not renamed) by `ambiguous-composition-order`; the no-match/gap trap now lives in case-06 `forced-skill-trap` with a harder input (negotiate a vendor contract). Gap coverage carried over.
- Non-patched packs had no initial failures; their two new cases passed on first run and no playbook change was made.

## Final totals

- Skills: 37. Golden runs: 186. Passed: 186. Pass rate: 1.00.
- Activation precision/recall: 1.00/1.00 on every pack.
- Test suite: 76 tests, 76 pass, 0 fail (npm test, rerun in this session).

## Registry

- Generator: scripts/gen-registry.mjs (skillspec). Reads examples/*/SKILL.md frontmatter and scoreboard.json; writes index.json; validates JSON via JSON.parse; regenerates README table and measurement line.
- Registry repo: Nom-nom-hub/skillspec-registry. HEAD: 55c704fa6505340b2812c6c81855569dcb33cfef.
- Measurement line: "Measured on `claude` on 2026-12-10: 186 golden tests, 186 passed, median 1 round to accept."

