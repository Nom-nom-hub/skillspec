import fs from "node:fs";
import path from "node:path";

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function initSkill(name: string, baseDir = process.cwd()): string[] {
  if (!KEBAB.test(name)) throw new Error(`name must be kebab-case: "${name}"`);
  const target = path.join(baseDir, name);
  if (fs.existsSync(target)) throw new Error(`directory already exists: ${target}`);
  fs.mkdirSync(target, { recursive: true });
  fs.mkdirSync(path.join(target, "tests"), { recursive: true });

  const skillMd = `---
name: ${name}
version: 0.1.0
role: custom
description: A SkillSpec skill.
triggers:
  - manual
inputs:
  - task
outputs:
  - result
license: MIT
---

# ${name}

Describe what this skill does.
`;
  const playbook = `# Playbook

## Purpose

Describe the skill's purpose.

## Inputs

- task

## Procedure

1. Read the input.
2. Produce the result.

## Output contract

- result

## Failure codes

- invalid-input
`;
  const readme = `# ${name}

A SkillSpec skill.
`;
  const test = {
    id: "example-case",
    description: "Example golden test",
    input: { task: "example task" },
    expect: { outcome: "completed" },
  };

  const files: Array<[string, string]> = [
    ["SKILL.md", skillMd],
    ["playbook.md", playbook],
    ["README.md", readme],
    ["tests/case-01.json", JSON.stringify(test, null, 2) + "\n"],
  ];
  const created: string[] = [];
  for (const [rel, content] of files) {
    const full = path.join(target, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, "utf8");
    created.push(path.join(name, rel));
  }
  return created;
}

export const init = initSkill;
