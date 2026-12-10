---
name: skill-router
description: Always-on dispatcher: scans the installed skill index before acting and loads any matching skill instead of improvising.
---

# skill-router

Route each task to the right skill before acting.

# Skill Router Playbook

## Purpose

Dispatch every task to the right skill before acting. Scan the installed
skill index (name + description + triggers). If a skill matches the task
type, load and follow it; do not improvise what a skill covers. If two or
more skills match, compose them in workflow order: plan -> implement ->
test -> review. If no skill matches, proceed normally and note the gap.

## Inputs

- `task`: the user's request.
- `skill-index`: the list of installed skills with name, description, and
  triggers.

## Routing table format

| Task signals | Skill |
| --- | --- |
| ... | ... |

## Routing table (37 roster skills)

| Task signals | Skill |
| --- | --- |
| review a diff or PR for defects, missing tests, scope creep | code-reviewer |
| write tests before implementation, edge-case coverage | test-writer |
| implement the smallest change matching style and scope | implementer |
| break a goal into verifiable tasks | planner |
| security review of a diff | security-reviewer |
| reproduce, isolate, fix a bug | debugger |
| document a module from code truth | docs-writer |
| system design before code | architect |
| design an API contract | api-designer |
| author a SkillSpec skill | skill-author |
| behavior-preserving refactor | refactorer |
| build UI from a design | frontend |
| design direction, visual polish, art direction | design-director |
| optimize with measured evidence | performance |
| upgrade dependencies, triage CVEs | dependency-manager |
| schema change / migration | data-migrations |
| release, deploy, CI/CD | devops-release |
| incident, outage response | incident-responder |
| improve a skill from its scoreboard | skill-improver |
| scope a vague product ask | product-manager |
| design UX from user journey | ux-designer |
| user research, interview synthesis | user-researcher |
| analyze metrics with denominators | data-analyst |
| estimate work, sizing | estimator |
| independent verification against spec | qa-verifier |
| understand legacy code before change | code-archaeologist |
| resolve merge conflicts by intent | merge-resolver |
| hunt flaky tests to root cause | flaky-hunter |
| audit against WCAG | accessibility-auditor |
| internationalize, externalize strings | i18n |
| legal compliance, privacy, licensing | legal-compliance |
| handle support tickets | support-agent |
| run growth experiments | growth-marketer |
| optimize cost with measurement | cost-optimizer |
| engineer prompts with evals | prompt-engineer |
| curate context within budget | context-manager |
| explain and mentor | explainer-mentor |

## Procedure

1. Before starting any task, read the skill index (name + description +
   triggers). Do not skip this step.
2. Match the task against each skill's description and triggers. A match
   means the skill's domain covers the task type.
3. If one skill matches, load and follow its playbook. Do not improvise
   the covered work.
4. If two or more skills match, compose them in workflow order: plan ->
   implement -> test -> review. Load each playbook in that order.
5. If no skill matches, proceed normally and note the gap (which task
   type had no skill).
6. Record the routing decision: which skills fired and why.

## Output contract

- `routing-decision`: which skills fired and the reason.
- `skills-to-load`: the ordered list of skills to load.

## Failure codes

- `skipped-index`: the skill index was not consulted.
- `improvised-covered-work`: work a skill covers was done without loading it.
- `wrong-composition-order`: matched skills were not composed in workflow order.
- `forced-skill`: a skill was forced onto a non-matching task.
- `unnoted-gap`: a non-matching task did not note the gap.
