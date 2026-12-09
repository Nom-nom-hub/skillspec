import test from "node:test";
import assert from "node:assert/strict";
import { parseFrontmatter, FrontmatterError } from "../src/frontmatter.js";

test("frontmatter parses block arrays, inline arrays, quoted strings, comments", () => {
  const text = `---
name: demo
version: "1.2.3"
tags: [a, b]
items:
  - one
  - 'two'
  - three # comment
note: value: with colon # trailing
# full line comment
---

body here
`;
  const { data, body } = parseFrontmatter(text);
  assert.equal(data.name, "demo");
  assert.equal(data.version, "1.2.3");
  assert.deepEqual(data.tags, ["a", "b"]);
  assert.deepEqual(data.items, ["one", "two", "three"]);
  assert.equal(data.note, "value: with colon");
  assert.equal(body, "\nbody here\n");
});

test("frontmatter missing closing delimiter throws", () => {
  assert.throws(() => parseFrontmatter("---\nname: demo\n"), FrontmatterError);
});

test("frontmatter duplicate key throws", () => {
  assert.throws(() => parseFrontmatter("---\nname: a\nname: b\n---\n"), /duplicate key/);
});
