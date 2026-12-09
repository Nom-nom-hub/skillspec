import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validatePackage } from "../src/validate.js";
import { scorePackage } from "../src/score.js";

function tmp(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-score-"));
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
  fs.writeFileSync(path.join(dir, "tests", "b.json"), JSON.stringify({ id: "b", description: "d", input: {}, expect: { x: 1 } }), "utf8");
}

test("score computes passRate, median, failureCodes, byModel", () => {
  const dir = tmp();
  skill(dir);
  const results = [
    { testId: "a", passed: true, roundsToAccept: 1, model: "m1", at: "2026-01-01T00:00:00Z" },
    { testId: "b", passed: true, roundsToAccept: 3, model: "m1", at: "2026-01-01T00:00:00Z" },
    { testId: "a", passed: false, roundsToAccept: 2, failureCode: "boom", model: "m2", at: "2026-01-01T00:00:00Z" },
    { testId: "b", passed: false, roundsToAccept: 2, model: "m2", at: "2026-01-01T00:00:00Z" },
  ];
  const file = path.join(dir, "results.json");
  fs.writeFileSync(file, JSON.stringify(results), "utf8");
  const board = scorePackage(dir, file, { now: "2026-02-02T00:00:00.000Z" });
  assert.equal(board.runs, 4);
  assert.equal(board.passRate, 0.5);
  assert.equal(board.medianRoundsToAccept, 2);
  assert.deepEqual(board.failureCodes, { boom: 1, unspecified: 1 });
  assert.deepEqual(board.byModel.m1, { runs: 2, passRate: 1 });
  assert.deepEqual(board.byModel.m2, { runs: 2, passRate: 0 });
  assert.equal(board.updatedAt, "2026-02-02T00:00:00.000Z");
});

test("score median null when none passed and even count", () => {
  const dir = tmp();
  skill(dir);
  const results = [
    { testId: "a", passed: true, roundsToAccept: 1, model: "m", at: "2026-01-01T00:00:00Z" },
    { testId: "b", passed: true, roundsToAccept: 4, model: "m", at: "2026-01-01T00:00:00Z" },
  ];
  const board = scorePackage(dir, results, new Date("2026-01-01T00:00:00Z"));
  assert.equal(board.medianRoundsToAccept, 2.5);
  // none passed scenario
  const dir2 = tmp();
  skill(dir2);
  // change version? same is fine; overwrite by deleting scoreboard
  const results2 = [{ testId: "a", passed: false, roundsToAccept: 1, model: "m", at: "2026-01-01T00:00:00Z" }];
  const board2 = scorePackage(dir2, results2, "2026-01-01T00:00:00Z");
  assert.equal(board2.medianRoundsToAccept, null);
});

test("score same-version merge concatenates and recomputes", () => {
  const dir = tmp();
  skill(dir);
  const r1 = [{ testId: "a", passed: true, roundsToAccept: 1, model: "m", at: "2026-01-01T00:00:00Z" }];
  scorePackage(dir, r1, "2026-01-01T00:00:00Z");
  const r2 = [{ testId: "b", passed: false, roundsToAccept: 2, model: "m", at: "2026-01-02T00:00:00Z" }];
  const board = scorePackage(dir, r2, "2026-01-02T00:00:00Z");
  assert.equal(board.runs, 2);
  assert.equal(board.results.length, 2);
});

test("score new version pushes old board to history", () => {
  const dir = tmp();
  skill(dir);
  const r1 = [{ testId: "a", passed: true, roundsToAccept: 1, model: "m", at: "2026-01-01T00:00:00Z" }];
  scorePackage(dir, r1, "2026-01-01T00:00:00Z");
  // bump version
  const skillMd = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8").replace("version: 1.0.0", "version: 1.1.0");
  fs.writeFileSync(path.join(dir, "SKILL.md"), skillMd, "utf8");
  const r2 = [{ testId: "a", passed: false, roundsToAccept: 2, model: "m", at: "2026-01-02T00:00:00Z" }];
  const board = scorePackage(dir, r2, "2026-01-02T00:00:00Z");
  assert.equal(board.version, "1.1.0");
  assert.equal(board.runs, 1);
  assert.equal(board.history.length, 1);
  assert.equal((board.history[0] as any).version, "1.0.0");
  assert.equal((board.history[0] as any).results.length, 1);
  assert.equal((board.history[0] as any).history, undefined);
});

test("score rejects unknown testId and bad entry", () => {
  const dir = tmp();
  skill(dir);
  assert.throws(() => scorePackage(dir, [{ testId: "nope", passed: true, roundsToAccept: 1, model: "m", at: "2026-01-01T00:00:00Z" }]), /unknown test id/);
  assert.throws(() => scorePackage(dir, [{ testId: "a", passed: "yes", roundsToAccept: 1, model: "m", at: "2026-01-01T00:00:00Z" }]), /passed/);
});
