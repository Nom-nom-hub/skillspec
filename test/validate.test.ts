import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validatePackage } from "../src/validate.js";

function tmp(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-"));
}

function writeSkill(dir: string, skillMd?: string, playbook = "playbook", tests: Record<string, any>[] = [{ id: "case-one", description: "d", input: { a: 1 }, expect: { ok: true } }]) {
  fs.mkdirSync(path.join(dir, "tests"), { recursive: true });
  fs.writeFileSync(path.join(dir, "SKILL.md"), skillMd ?? `---
name: demo-skill
version: 1.0.0
role: reviewer
description: demo
triggers:
  - t
inputs:
  - i
outputs:
  - o
license: MIT
---
body
`, "utf8");
  fs.writeFileSync(path.join(dir, "playbook.md"), playbook, "utf8");
  for (const t of tests) fs.writeFileSync(path.join(dir, "tests", `${t.id}.json`), JSON.stringify(t), "utf8");
}

test("validate accepts valid fixture", () => {
  const dir = tmp();
  writeSkill(dir);
  const res = validatePackage(dir);
  assert.equal(res.errors.length, 0);
});

test("validate rejects missing SKILL.md", () => {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, "tests"));
  fs.writeFileSync(path.join(dir, "playbook.md"), "x", "utf8");
  fs.writeFileSync(path.join(dir, "tests", "a.json"), JSON.stringify({ id: "a", description: "d", input: {}, expect: { x: 1 } }), "utf8");
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("SKILL.md")));
});

test("validate rejects missing required field", () => {
  const dir = tmp();
  writeSkill(dir, `---
name: demo-skill
version: 1.0.0
role: reviewer
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
---
body
`);
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes('missing required field "license"')));
});

test("validate rejects bad semver", () => {
  const dir = tmp();
  writeSkill(dir, `---
name: demo-skill
version: 1.0
role: reviewer
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
license: MIT
---
body
`);
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("strict semver")));
});

test("validate rejects non-kebab name", () => {
  const dir = tmp();
  writeSkill(dir, `---
name: DemoSkill
version: 1.0.0
role: reviewer
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
license: MIT
---
body
`);
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("kebab-case")));
});

test("validate rejects invalid role", () => {
  const dir = tmp();
  writeSkill(dir, `---
name: demo-skill
version: 1.0.0
role: boss
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
license: MIT
---
body
`);
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("role")));
});

test("validate rejects empty playbook", () => {
  const dir = tmp();
  writeSkill(dir, undefined, "   ");
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("playbook.md")));
});

test("validate rejects no tests dir", () => {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, "SKILL.md"), `---
name: demo-skill
version: 1.0.0
role: reviewer
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
license: MIT
---
body
`, "utf8");
  fs.writeFileSync(path.join(dir, "playbook.md"), "x", "utf8");
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("tests/")));
});

test("validate rejects zero test files", () => {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, "tests"));
  fs.writeFileSync(path.join(dir, "SKILL.md"), `---
name: demo-skill
version: 1.0.0
role: reviewer
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
license: MIT
---
body
`, "utf8");
  fs.writeFileSync(path.join(dir, "playbook.md"), "x", "utf8");
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("no .json")));
});

test("validate rejects malformed test JSON", () => {
  const dir = tmp();
  writeSkill(dir);
  fs.writeFileSync(path.join(dir, "tests", "bad.json"), "{not json", "utf8");
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("invalid JSON")));
});

test("validate rejects test missing expect", () => {
  const dir = tmp();
  writeSkill(dir, undefined, "x", [{ id: "x", description: "d", input: {} }]);
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes('missing required field "expect"')));
});

test("validate rejects duplicate test ids", () => {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, "tests"), { recursive: true });
  fs.writeFileSync(path.join(dir, "SKILL.md"), `---
name: demo-skill
version: 1.0.0
role: reviewer
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
license: MIT
---
body
`, "utf8");
  fs.writeFileSync(path.join(dir, "playbook.md"), "x", "utf8");
  fs.writeFileSync(path.join(dir, "tests", "a.json"), JSON.stringify({ id: "dup", description: "d", input: {}, expect: { a: 1 } }), "utf8");
  fs.writeFileSync(path.join(dir, "tests", "b.json"), JSON.stringify({ id: "dup", description: "d", input: {}, expect: { a: 1 } }), "utf8");
  const res = validatePackage(dir);
  assert.ok(res.errors.some((e) => e.includes("duplicate test id")));
});
