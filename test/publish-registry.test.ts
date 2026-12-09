import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { publishCheck } from "../src/publish-check.js";
import { registryEntry } from "../src/registry-entry.js";

function tmp(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-pr-"));
}
function skill(dir: string, name = "demo", version = "1.0.0") {
  fs.mkdirSync(path.join(dir, "tests"), { recursive: true });
  fs.writeFileSync(path.join(dir, "SKILL.md"), `---
name: ${name}
version: ${version}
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
  fs.writeFileSync(path.join(dir, "README.md"), `# ${name}\n`, "utf8");
  fs.writeFileSync(path.join(dir, "tests", "a.json"), JSON.stringify({ id: "a", description: "d", input: {}, expect: { x: 1 } }), "utf8");
}

test("publish-check passes fully ready fixture", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "scoreboard.json"), JSON.stringify({
    skill: "demo", version: "1.0.0", runs: 1, passRate: 1, medianRoundsToAccept: 1,
    failureCodes: {}, byModel: {}, updatedAt: "2026-01-01T00:00:00Z", results: [], history: []
  }), "utf8");
  const res = publishCheck(dir);
  assert.equal(res.missing, 0);
  assert.equal(res.passed, 6);
});

test("publish-check reports no scoreboard", () => {
  const dir = tmp();
  skill(dir);
  const res = publishCheck(dir);
  assert.ok(res.missing >= 1);
  assert.ok(res.items.some((i) => !i.ok && i.label.includes("scoreboard.json exists")));
});

test("publish-check reports runs 0", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "scoreboard.json"), JSON.stringify({
    skill: "demo", version: "1.0.0", runs: 0, passRate: 0, medianRoundsToAccept: null,
    failureCodes: {}, byModel: {}, updatedAt: "2026-01-01T00:00:00Z", results: [], history: []
  }), "utf8");
  const res = publishCheck(dir);
  assert.ok(res.items.some((i) => !i.ok && i.label.includes("at least 1 run")));
});

test("publish-check reports stale scoreboard version", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "scoreboard.json"), JSON.stringify({
    skill: "demo", version: "0.9.0", runs: 1, passRate: 1, medianRoundsToAccept: 1,
    failureCodes: {}, byModel: {}, updatedAt: "2026-01-01T00:00:00Z", results: [], history: []
  }), "utf8");
  const res = publishCheck(dir);
  assert.ok(res.items.some((i) => !i.ok && i.label.includes("version matches")));
});

test("publish-check reports README missing skill name", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "README.md"), "# something else\n", "utf8");
  fs.writeFileSync(path.join(dir, "scoreboard.json"), JSON.stringify({
    skill: "demo", version: "1.0.0", runs: 1, passRate: 1, medianRoundsToAccept: 1,
    failureCodes: {}, byModel: {}, updatedAt: "2026-01-01T00:00:00Z", results: [], history: []
  }), "utf8");
  const res = publishCheck(dir);
  assert.ok(res.items.some((i) => !i.ok && i.label.includes("README.md")));
});

test("registry-entry emits exact JSON shape", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "scoreboard.json"), JSON.stringify({
    skill: "demo", version: "1.0.0", runs: 2, passRate: 0.5, medianRoundsToAccept: 1,
    failureCodes: {}, byModel: { "m1": { runs: 2, passRate: 0.5 } }, updatedAt: "2026-01-01T00:00:00Z", results: [], history: []
  }), "utf8");
  const entry = registryEntry(dir);
  assert.deepEqual(Object.keys(entry), ["name", "version", "role", "description", "repo", "scoreboard", "updatedAt"]);
  assert.deepEqual(Object.keys(entry.scoreboard), ["passRate", "runs", "models"]);
  assert.deepEqual(entry.scoreboard.models, ["m1"]);
});

test("registry-entry normalizes SSH remote", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "scoreboard.json"), JSON.stringify({
    skill: "demo", version: "1.0.0", runs: 1, passRate: 1, medianRoundsToAccept: 1,
    failureCodes: {}, byModel: {}, updatedAt: "2026-01-01T00:00:00Z", results: [], history: []
  }), "utf8");
  execFileSync("git", ["init"], { cwd: dir, stdio: "ignore" });
  execFileSync("git", ["remote", "add", "origin", "git@github.com:Owner/repo.git"], { cwd: dir, stdio: "ignore" });
  const entry = registryEntry(dir);
  assert.equal(entry.repo, "https://github.com/Owner/repo");
});

test("registry-entry repo null without remote", () => {
  const dir = tmp();
  skill(dir);
  fs.writeFileSync(path.join(dir, "scoreboard.json"), JSON.stringify({
    skill: "demo", version: "1.0.0", runs: 1, passRate: 1, medianRoundsToAccept: 1,
    failureCodes: {}, byModel: {}, updatedAt: "2026-01-01T00:00:00Z", results: [], history: []
  }), "utf8");
  const entry = registryEntry(dir);
  assert.equal(entry.repo, null);
});

test("registry-entry fails without scoreboard", () => {
  const dir = tmp();
  skill(dir);
  assert.throws(() => registryEntry(dir));
});
