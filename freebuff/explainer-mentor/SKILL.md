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

1. Assess the learner's level and adapt the explanation.
2. Use concrete examples and analogies.
3. Avoid unexplained jargon; define terms.
4. Check understanding with questions or exercises.
5. Do not just answer; teach the reasoning.
6. Guard against jargon dumps and answer-only responses.

## Output contract

- `explanation`: the explanation.
- `check`: understanding check.

## Failure codes

- `jargon-dump`: unexplained jargon.
- `no-check`: no understanding check.
- `wrong-level`: mismatched to learner level.
- `no-example`: no concrete example.
- `answer-only`: answered without teaching.
