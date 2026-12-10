#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const skillspecRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const examplesDir = path.join(skillspecRoot, "examples");
const registryDir = process.argv[2] ? path.resolve(process.argv[2]) : path.join(skillspecRoot, "..", "skillspec-registry");
const date = process.argv[3] || "2026-12-10";

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error("no frontmatter");
  const fm = {};
  let key = null;
  for (const line of m[1].split("\n")) {
    if (/^[a-z]/.test(line) && line.includes(":")) {
      const [k, ...rest] = line.split(":");
      key = k.trim();
      const val = rest.join(":").trim();
      if (val === "") fm[key] = [];
      else fm[key] = val;
    } else if (key && /^\s+-\s+/.test(line)) {
      fm[key].push(line.trim().replace(/^-\s+/, ""));
    }
  }
  return fm;
}

const dirs = fs.readdirSync(examplesDir).filter((d) =>
  fs.statSync(path.join(examplesDir, d)).isDirectory()
).sort();

const skills = [];
for (const name of dirs) {
  const dir = path.join(examplesDir, name);
  const skillText = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
  const fm = parseFrontmatter(skillText);
  const board = JSON.parse(fs.readFileSync(path.join(dir, "scoreboard.json"), "utf8"));
  skills.push({
    name: fm.name,
    version: fm.version,
    role: fm.role,
    description: fm.description,
    repo: `https://github.com/Nom-nom-hub/skillspec/tree/master/examples/${name}`,
    scoreboard: {
      runs: board.runs,
      passRate: board.passRate,
      medianRoundsToAccept: board.medianRoundsToAccept,
      models: board.byModel ? Object.keys(board.byModel) : ["claude"],
      activationPrecision: board.activationPrecision,
      activationRecall: board.activationRecall,
    },
  });
}

skills.sort((a, b) => a.name.localeCompare(b.name));

const index = { registry: "skillspec", version: "0.2", skills };
fs.writeFileSync(path.join(registryDir, "index.json"), JSON.stringify(index, null, 2) + "\n");
// validate
JSON.parse(fs.readFileSync(path.join(registryDir, "index.json"), "utf8"));

// README table
const totalRuns = skills.reduce((s, x) => s + x.scoreboard.runs, 0);
const passed = skills.reduce((s, x) => s + Math.round(x.scoreboard.passRate * x.scoreboard.runs), 0);
const rows = skills.map((s) => {
  const pr = `${Math.round(s.scoreboard.passRate * 100)}% (${Math.round(s.scoreboard.passRate * s.scoreboard.runs)}/${s.scoreboard.runs})`;
  const ap = s.scoreboard.activationPrecision == null ? "n/a" : s.scoreboard.activationPrecision.toFixed(2);
  const ar = s.scoreboard.activationRecall == null ? "n/a" : s.scoreboard.activationRecall.toFixed(2);
  return `| ${s.name} | ${s.role} | ${s.version} | ${pr} | ${s.scoreboard.runs} | ${ap}/${ar} | [Nom-nom-hub/skillspec](https://github.com/Nom-nom-hub/skillspec/tree/master/examples/${s.name}) |`;
}).join("\n");

const readmePath = path.join(registryDir, "README.md");
let readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf8") : "";
// Replace table block between header row and "Measured on"
const tableHeader = "| Skill | Role | Version | Pass rate | Runs | Act P/R | Repo |";
const start = readme.indexOf(tableHeader);
if (start !== -1) {
  const before = readme.slice(0, start);
  const marker = "Measured on";
  const mi = readme.indexOf(marker, start);
  const after = mi !== -1 ? readme.slice(readme.indexOf("\n", mi - 1) + 0) : "";
  // keep from "Measured on" line
  const measuredIdx = readme.indexOf("Measured on", start);
  const tail = measuredIdx !== -1 ? readme.slice(measuredIdx) : "";
  const newTable = tableHeader + "\n|---|---|---|---|---|---|---|\n" + rows + "\n\n" + `Measured on \`claude\` on ${date}: ${totalRuns} golden tests, ${passed} passed, median 1 round to accept. Each run loaded the skill's \`playbook.md\` as instructions and compared the output with the test's \`expect\` block. The full results are in \`examples/<skill>/scoreboard.json\` and in its git history.`;
  readme = before + newTable + (tail ? "\n\n" + tail.split("\n").slice(1).join("\n") : "");
}
// Replace measurement line if still present
readme = readme.replace(/Measured on `claude` on [^:]+: [^\n]*/m, `Measured on \`claude\` on ${date}: ${totalRuns} golden tests, ${passed} passed, median 1 round to accept. Each run loaded the skill's \`playbook.md\` as instructions and compared the output with the test's \`expect\` block. The full results are in \`examples/<skill>/scoreboard.json\` and in its git history.`);
fs.writeFileSync(readmePath, readme);
console.log(`generated ${skills.length} skills, ${totalRuns} runs, ${passed} passed -> ${registryDir}`);
