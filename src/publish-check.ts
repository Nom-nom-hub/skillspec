import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { validatePackage } from "./validate.js";
import { parseFrontmatter } from "./frontmatter.js";

export interface PublishCheckResult {
  passed: number;
  total: number;
  missing: number;
  items: Array<{ ok: boolean; label: string; hint?: string }>;
  advisory: string[];
}

export function publishCheck(dir: string): PublishCheckResult {
  const items: PublishCheckResult["items"] = [];
  const validation = validatePackage(dir);

  // skill meta best effort
  let name: string | undefined;
  let version: string | undefined;
  let license: string | undefined;
  try {
    const parsed = parseFrontmatter(fs.readFileSync(path.join(dir, "SKILL.md"), "utf8"));
    name = typeof parsed.data.name === "string" ? parsed.data.name : undefined;
    version = typeof parsed.data.version === "string" ? parsed.data.version : undefined;
    license = typeof parsed.data.license === "string" ? parsed.data.license : undefined;
  } catch {
    // ignore
  }

  // 1 validates
  if (validation.errors.length === 0) items.push({ ok: true, label: "Package validates" });
  else items.push({ ok: false, label: "Package validates", hint: "fix validation errors: " + validation.errors.join("; ") });

  // 2 scoreboard exists and parses
  let scoreboard: any = null;
  const sbPath = path.join(dir, "scoreboard.json");
  if (!fs.existsSync(sbPath)) {
    items.push({ ok: false, label: "scoreboard.json exists and parses", hint: "run skillspec score <dir> --results <file>" });
  } else {
    try {
      scoreboard = JSON.parse(fs.readFileSync(sbPath, "utf8"));
      items.push({ ok: true, label: "scoreboard.json exists and parses" });
    } catch (e) {
      items.push({ ok: false, label: "scoreboard.json exists and parses", hint: `fix invalid JSON: ${(e as Error).message}` });
    }
  }

  // 3 runs >= 1
  if (scoreboard && typeof scoreboard.runs === "number" && scoreboard.runs >= 1) items.push({ ok: true, label: "scoreboard has at least 1 run" });
  else if (scoreboard) items.push({ ok: false, label: "scoreboard has at least 1 run", hint: "run skillspec score with a results file" });

  // 4 version matches
  if (scoreboard && version && scoreboard.version === version) items.push({ ok: true, label: "scoreboard version matches SKILL.md" });
  else if (scoreboard && version) items.push({ ok: false, label: "scoreboard version matches SKILL.md", hint: `scoreboard is ${scoreboard.version}, SKILL.md is ${version}; rerun score` });

  // 5 license declared
  if (typeof license === "string" && license.trim() !== "") items.push({ ok: true, label: "license declared in SKILL.md" });
  else items.push({ ok: false, label: "license declared in SKILL.md", hint: "add a non-empty license field" });

  // 6 README exists and names skill
  const readmePath = path.join(dir, "README.md");
  if (!fs.existsSync(readmePath)) items.push({ ok: false, label: "README.md exists and names the skill", hint: "create README.md mentioning the skill name" });
  else {
    const content = fs.readFileSync(readmePath, "utf8");
    if (name && content.includes(name)) items.push({ ok: true, label: "README.md exists and names the skill" });
    else items.push({ ok: false, label: "README.md exists and names the skill", hint: `README.md must contain "${name ?? "skill name"}"` });
  }

  const passed = items.filter((i) => i.ok).length;
  const advisory: string[] = [];
  advisory.push("Add the GitHub topic `skillspec-skill` to the repository (manual step).");
  let remote = "no git origin remote found";
  try {
    const url = execFileSync("git", ["-C", dir, "remote", "get-url", "origin"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    remote = `git origin remote present: ${url}`;
  } catch {
    remote = "no git origin remote found (registry-entry will set repo to null)";
  }
  advisory.push(remote);

  return { passed, total: items.length, missing: items.length - passed, items, advisory };
}
