import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validatePackage } from "../src/validate.js";
import { scorePackage } from "../src/score.js";

function tmp(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-act-"));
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

test("validate accepts valid activation.json", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "tests", "activation.json"), JSON.stringify([
    { id: "fire", phrasing: "do the thing", shouldFire: true },
    { id: "no", phrasing: "trivia", shouldFire: false },
  ]), "utf8");
  const res = validatePackage(dir);
  assert.deepEqual(res.errors, []);
});

test("validate rejects invalid activation.json", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "tests", "activation.json"), JSON.stringify([
    { id: "Bad", phrasing: "", shouldFire: "yes" },
  ]), "utf8");
  const res = validatePackage(dir);
  assert.ok(res.errors.length > 0);
});

test("score computes activation precision/recall", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "tests", "activation.json"), JSON.stringify([
    { id: "fire", phrasing: "do the thing", shouldFire: true },
    { id: "no", phrasing: "trivia", shouldFire: false },
  ]), "utf8");
  const results = [{ testId: "a", passed: true, roundsToAccept: 1, model: "m", at: "2026-01-01T00:00:00Z" }];
  const act = [
    { caseId: "fire", fired: true },
    { caseId: "no", fired: true },
  ];
  const actFile = path.join(dir, "act.json");
  fs.writeFileSync(actFile, JSON.stringify(act), "utf8");
  const board = scorePackage(dir, results, "2026-01-01T00:00:00Z", actFile);
  // tp=1, fp=1, fn=0 => precision 0.5, recall 1
  assert.equal(board.activationPrecision, 0.5);
  assert.equal(board.activationRecall, 1);
  assert.equal(board.activationRuns, 2);
});