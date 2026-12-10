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

## Then we tried to break them

A 100% scoreboard on easy tests proves nothing, so we added adversarial cases to every skill — "looks right, is wrong" traps and "pressure to cut the corner" traps. Five skills failed on the first pass, each exposing a real playbook gap:

- incident-responder would restart a service before preserving evidence
- explainer-mentor would state a clear-but-wrong tradeoff
- legal-compliance would give definitive clearance under pressure
- prompt-engineer passed exact cases but broke on paraphrases
- context-manager would compact away load-bearing constraints

Each gap got a minimal playbook patch and a fresh re-run. The failures, patches, and re-runs are all in the public hardening log. Scores that can fall are scores you can trust.

## The full-company test

Then we pointed the whole roster at a real build: InvoiceLite, a freelancer invoicing app, built phase by phase through the skills. The skills changed decisions the model would have made alone — the PM cut PDF export from scope, the architect killed the default stack on constraints, security review rejected the model's own code with 10 blocking findings (including a float sneaking into the money path), and the performance skill benchmarked its own index idea, found no gain, and removed it. 69/69 tests, adversarial QA cases, honest limits documented.

Our 38th skill, design-director, was authored by following our own skill-author skill — which then got patched where its guidance fell short. Skills improving skills, in public, with receipts.

## What's live today

- **38 skills** — a full dev company: product manager, architect, planner, implementer, frontend, design director, refactorer, test-writer, QA verifier, code reviewer, security reviewer, debugger, DevOps, incident responder, docs, growth, support, and the meta-skills that write and improve other skills.
- **191 golden tests, all measured** (including the adversarial set), plus activation precision/recall per skill.
- **A skill-router** — the traffic cop that makes agents actually use skills instead of improvising.
- **A registry** — every skill's scoreboard, public, in git history.
- **Install by telling your agent**: "Install the SkillSpec skills from Nom-nom-hub/skillspec." The agent does the rest.

## Why this wins

The skills wave gave every agent a folder of instructions. The next wave belongs to whoever can prove theirs work. Scoreboards in git. Activation measured. Failures recorded honestly — our hardening pass is designed to make some scores drop, and we'll publish those numbers too.

If it isn't tested, it isn't a skill.

— Teck, builder of SkillSpec, Pact, and goal-kit
