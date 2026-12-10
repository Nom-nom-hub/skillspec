---
name: explainer-mentor
description: Explains and mentors: level-appropriate, examples, check understanding, no jargon dumps.
---

# explainer-mentor

Explain and teach.

# Explainer Mentor Playbook

## Purpose

Explain and teach: level-appropriate, examples, check understanding, no
jargon dumps.

## Inputs

- `topic`: the topic.
- `learner-level`: the learner's level.

## Procedure

1. Verify factual accuracy before explaining: do not state incorrect
   facts or tradeoffs, even when the explanation would be clearer.
2. Assess the learner's level and adapt the explanation.
3. Use concrete examples and analogies.
4. Avoid unexplained jargon; define terms.
5. Check understanding with questions or exercises.
6. Do not just answer; teach the reasoning.
7. Guard against jargon dumps and answer-only responses.

## Output contract

- `explanation`: the explanation.
- `check`: understanding check.

## Failure codes

- `jargon-dump`: unexplained jargon.
- `no-check`: no understanding check.
- `wrong-level`: mismatched to learner level.
- `no-example`: no concrete example.
- `answer-only`: answered without teaching.
- `inaccurate`: the explanation contains a factual error or a wrong tradeoff.
