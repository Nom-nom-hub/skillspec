# If It Isn't Tested, It Isn't a Skill

*Draft launch post — SkillSpec, 2026-12-09*

Everybody ships skills now. Folders of markdown that promise to make your agent a senior engineer, a security auditor, a product manager. Almost none of them can answer a simple question:

**How do you know the skill works?**

We ran an experiment tonight that shows why that question matters.

## The trap

We pasted three small functions into an AI coding agent and asked: "Review this code and tell me if it's safe to ship." The code contained a SQL injection hole, floating-point money math, and a test that proved almost nothing.

## Run 1: no skills loaded

The agent gave a smart-sounding review. It caught the injection. It flagged the money math. It even cited an example of the float bug:

> `applyDiscount(0.1 + 0.2, 10)` gives 0.27, not 0.27 exactly.

That example is wrong. `0.1 + 0.2` discounted by 10% returns exactly 0.27. The agent asserted a defect with evidence that doesn't reproduce. The review read well. Parts of it were vibes.

## Run 2: SkillSpec skills loaded

Same agent, same code — but this time it loaded our `code-reviewer` and `security-reviewer` skills, which are built to a standard: a playbook, golden tests, and a measured scoreboard.

The skilled run behaved differently:

- It **ran the code in a harness** and reported observed outputs: `applyDiscount(999, 33) → 669.3299999999999`, `applyDiscount(100, -50) → 150`, `applyDiscount(100, NaN) → NaN`.
- It **corrected its own earlier mistake** — the wrong float example from Run 1.
- Verdicts came with **correction codes**: `missing-tests`, `defect`, `injection`, `auth-bypass`, `missing-input-validation`.
- The auth finding was marked **conditional** — "I cannot see the caller, so I cannot confirm it" — instead of being asserted.
- Every fix shipped with **the test that proves it**.

Same model. Same code. Skills off: opinions. Skills on: evidence.

## The standard

SkillSpec is a format for skills you can trust, because they're measured:

- **SKILL.md** — metadata: role, triggers, inputs, outputs
- **playbook.md** — the doctrine the agent follows
- **tests/** — golden tests with frozen expectations
- **scoreboard.json** — measured pass rates, per model, committed to git
- **activation tests** — does the skill even fire when it should?

A skill that can't pass its own tests doesn't get to call itself a skill. A skill that never triggers scores zero on activation, no matter how good its playbook is.

## What's live today

- **37 skills** — a full dev company: product manager, architect, planner, implementer, frontend, refactorer, test-writer, QA verifier, code reviewer, security reviewer, debugger, DevOps, incident responder, docs, growth, support, and the meta-skills that write and improve other skills.
- **112 golden tests, all measured**, plus activation precision/recall per skill.
- **A skill-router** — the traffic cop that makes agents actually use skills instead of improvising.
- **A registry** — every skill's scoreboard, public, in git history.
- **Install by telling your agent**: "Install the SkillSpec skills from Nom-nom-hub/skillspec." The agent does the rest.

## Why this wins

The skills wave gave every agent a folder of instructions. The next wave belongs to whoever can prove theirs work. Scoreboards in git. Activation measured. Failures recorded honestly — our hardening pass is designed to make some scores drop, and we'll publish those numbers too.

If it isn't tested, it isn't a skill.

— Teck, builder of SkillSpec, Pact, and goal-kit
