---
name: skill-author
version: 1.0.0
role: custom
description: Writes SkillSpec skills to standard: complete frontmatter, playbook with doctrine and failure modes, discriminating tests.
triggers:
  - skill-authoring
  - new-skill
inputs:
  - skill-goal
  - target-domain
outputs:
  - skill-package
  - validation-report
license: MIT
---

# skill-author

Author a SkillSpec skill to standard.
