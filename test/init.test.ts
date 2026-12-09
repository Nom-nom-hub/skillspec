import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { initSkill } from "../src/init.js";
import { validatePackage } from "../src/validate.js";

test("init scaffold passes validate", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-init-"));
  const created = initSkill("demo-skill", base);
  assert.ok(created.length > 0);
  const dir = path.join(base, "demo-skill");
  const res = validatePackage(dir);
  assert.deepEqual(res.errors, []);
});

test("init refuses existing dir", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-init-"));
  initSkill("demo-skill", base);
  assert.throws(() => initSkill("demo-skill", base));
});

test("init refuses non-kebab name", () => {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-init-"));
  assert.throws(() => initSkill("DemoSkill", base));
});
