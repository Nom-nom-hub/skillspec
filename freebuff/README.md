# SkillSpec skills for Freebuff

Buff-native exports of the SkillSpec reference packs (playbook inlined into SKILL.md).

## Install (project)
Copy the skill folders into your project's `.agents/skills/`:

    cp -r freebuff/code-reviewer freebuff/test-writer freebuff/implementer freebuff/planner freebuff/security-reviewer freebuff/debugger freebuff/docs-writer freebuff/architect freebuff/api-designer freebuff/skill-author freebuff/refactorer freebuff/frontend freebuff/performance freebuff/dependency-manager freebuff/data-migrations freebuff/devops-release freebuff/incident-responder freebuff/skill-improver <your-project>/.agents/skills/

## Install (global, all projects)
Copy them into `~/.agents/skills/` instead.

## Use
In Freebuff, invoke with `/skill:code-reviewer`, `/skill:test-writer`, `/skill:implementer`, `/skill:planner` — or just describe the task and let Buff pick the matching skill.

The canonical, tested versions (with golden tests + scoreboards) live in `../examples/`. These exports are generated from them.
