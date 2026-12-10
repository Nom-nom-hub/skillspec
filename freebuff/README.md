# SkillSpec skills for Freebuff

Buff-native exports of the SkillSpec reference packs (playbook inlined into SKILL.md).

## Install (project)
Copy the skill folders into your project's `.agents/skills/`:

    cp -r freebuff/accessibility-auditor freebuff/api-designer freebuff/architect freebuff/code-archaeologist freebuff/code-reviewer freebuff/context-manager freebuff/cost-optimizer freebuff/data-analyst freebuff/data-migrations freebuff/debugger freebuff/dependency-manager freebuff/design-director freebuff/devops-release freebuff/docs-writer freebuff/estimator freebuff/explainer-mentor freebuff/flaky-hunter freebuff/frontend freebuff/growth-marketer freebuff/i18n freebuff/implementer freebuff/incident-responder freebuff/legal-compliance freebuff/merge-resolver freebuff/performance freebuff/planner freebuff/product-manager freebuff/prompt-engineer freebuff/qa-verifier freebuff/refactorer freebuff/security-reviewer freebuff/skill-author freebuff/skill-improver freebuff/skill-router freebuff/support-agent freebuff/test-writer freebuff/user-researcher freebuff/ux-designer <your-project>/.agents/skills/

## Install (global, all projects)
Copy them into `~/.agents/skills/` instead.

## Use
In Freebuff, invoke with `/skill:code-reviewer`, `/skill:test-writer`, `/skill:implementer`, `/skill:planner` — or just describe the task and let Buff pick the matching skill.

The canonical, tested versions (with golden tests + scoreboards) live in `../examples/`. These exports are generated from them.
