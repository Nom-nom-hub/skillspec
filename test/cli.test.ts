import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

function tmp(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-cli-"));
}
function skill(dir: string) {
  fs.mkdirSync(path.join(dir, "tests"), { recursive: true });
  fs.writeFileSync(path.join(dir, "SKILL.md"), `---
name: demo
version: 1.0.0
role: tester
description: demo
triggers: [t]
inputs: [i]
outputs: [o]
license: MIT
---
body
`, "utf8");
  fs.writeFileSync(path.join(dir, "playbook.md"), "x", "utf8");
  fs.writeFileSync(path.join(dir, "tests", "a.json"), JSON.stringify({ id: "a", description: "d", input: {}, expect: { x: 1 } }), "utf8");
}

const CLI = path.join(process.cwd(), "dist", "src", "cli.js");

test("cli --help exits 0", () => {
  const r = spawnSync(process.execPath, [CLI, "--help"], { encoding: "utf8" });
  assert.equal(r.status, 0);
});

test("cli validate exits 0 for valid package", () => {
  const dir = tmp();
  skill(dir);
  const r = spawnSync(process.execPath, [CLI, "validate", dir], { encoding: "utf8" });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /valid/);
});

test("cli validate exits 1 for invalid package", () => {
  const dir = tmp();
  const r = spawnSync(process.execPath, [CLI, "validate", dir], { encoding: "utf8" });
  assert.equal(r.status, 1);
});
