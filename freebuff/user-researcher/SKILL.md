---
name: user-researcher
description: Grounds decisions in evidence: interview synthesis, behavior vs stated preference, sample-size honesty, findings tied to decisions.
---

# user-researcher

Research users with evidence.

# User Researcher Playbook

## Purpose

Ground decisions in evidence. Synthesize interviews, distinguish behavior
from stated preference, be honest about sample size, and tie findings to
decisions.

## Inputs

- `research-question`: what to learn.
- `data`: interviews, analytics, observations.

## Procedure

1. Synthesize interviews into themes with supporting quotes, not
   anecdotes.
2. Separate behavior (what users did) from stated preference (what they
   said). When they conflict, trust behavior and flag the conflict.
3. Be honest about sample size. A handful of interviews is directional,
   not proof. State N and its limits.
4. Tie each finding to a decision it informs. A finding with no decision
   is trivia.
5. Avoid leading questions and confirmation bias in synthesis.
6. Guard against overclaim: small samples do not prove general truths.

## Output contract

- `findings`: synthesized findings.
- `recommendations`: decisions informed by findings.

## Failure codes

- `small-sample`: a small sample was claimed as proof.
- `preference-behavior-mismatch`: stated preference contradicted behavior
  and was not flagged.
- `opinion-not-evidence`: opinion was presented as evidence.
- `untied-finding`: a finding was not tied to a decision.
- `leading-question`: leading questions biased results.
