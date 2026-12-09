import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { packPackage } from "../src/pack.js";

function tmp(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "skillspec-pack-"));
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
  fs.writeFileSync(path.join(dir, "README.md"), "demo", "utf8");
  fs.writeFileSync(path.join(dir, "tests", "a.json"), JSON.stringify({ id: "a", description: "d", input: {}, expect: { x: 1 } }), "utf8");
}

function tarEntries(buf: Buffer): string[] {
  const names: string[] = [];
  let offset = 0;
  while (offset + 512 <= buf.length) {
    const header = buf.subarray(offset, offset + 512);
    if (header.every((b) => b === 0)) break;
    const name = header.subarray(0, 100).toString("utf8").replace(/\0.*$/, "");
    const prefix = header.subarray(345, 500).toString("utf8").replace(/\0.*$/, "");
    const sizeOct = header.subarray(124, 136).toString("utf8").replace(/\0.*$/, "").trim();
    const size = sizeOct ? parseInt(sizeOct, 8) : 0;
    const full = prefix ? `${prefix}/${name}` : name;
    names.push(full.endsWith("/") ? full : full);
    offset += 512 + Math.ceil(size / 512) * 512;
  }
  return names;
}

test("pack produces tarball and checksum; checksum verifies", () => {
  const dir = tmp();
  const cwd = tmp();
  skill(dir);
  const { tarball, checksum } = packPackage(dir, cwd);
  assert.ok(fs.existsSync(tarball));
  assert.ok(fs.existsSync(checksum));
  const gz = fs.readFileSync(tarball);
  const hash = crypto.createHash("sha256").update(gz).digest("hex");
  const content = fs.readFileSync(checksum, "utf8");
  assert.equal(content, `${hash}  demo-1.0.0.tar.gz\n`);
  const tar = zlib.gunzipSync(gz);
  const entries = tarEntries(tar);
  assert.ok(entries.includes("demo/SKILL.md"));
  assert.ok(entries.some((e) => e.startsWith("demo/tests/")));
  assert.ok(entries.includes("demo/tests/a.json") || entries.includes("demo/tests/"));
});

test("pack refuses invalid package", () => {
  const dir = tmp();
  const cwd = tmp();
  fs.writeFileSync(path.join(dir, "SKILL.md"), "bad", "utf8");
  assert.throws(() => packPackage(dir, cwd));
});
