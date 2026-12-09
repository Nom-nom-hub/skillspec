import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { validatePackage } from "./validate.js";
import { parseFrontmatter } from "./frontmatter.js";

export interface RegistryEntry {
  name: string;
  version: string;
  role: string;
  description: string;
  repo: string | null;
  scoreboard: { passRate: number; runs: number; models: string[] };
  updatedAt: string;
}

function normalizeRemote(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  let normalized = trimmed;
  const sshMatch = normalized.match(/^git@github\.com:(.+?)(?:\.git)?$/);
  if (sshMatch) normalized = `https://github.com/${sshMatch[1]}`;
  else if (normalized.startsWith("ssh://git@github.com/")) {
    normalized = "https://github.com/" + normalized.slice("ssh://git@github.com/".length);
  }
  normalized = normalized.replace(/\.git$/, "");
  if (!normalized.startsWith("http")) return normalized;
  return normalized;
}

export function registryEntry(dir: string): RegistryEntry {
  const validation = validatePackage(dir);
  if (validation.errors.length > 0) throw new Error(validation.errors.join("\n"));

  const parsed = parseFrontmatter(fs.readFileSync(path.join(dir, "SKILL.md"), "utf8"));
  const d = parsed.data;
  const name = String(d.name);
  const version = String(d.version);
  const role = String(d.role);
  const description = String(d.description);

  const sbPath = path.join(dir, "scoreboard.json");
  if (!fs.existsSync(sbPath)) throw new Error("scoreboard.json: file not found (run score first)");
  let scoreboard: any;
  try {
    scoreboard = JSON.parse(fs.readFileSync(sbPath, "utf8"));
  } catch (e) {
    throw new Error(`scoreboard.json: invalid JSON (${(e as Error).message})`);
  }
  if (typeof scoreboard.runs !== "number" || scoreboard.runs < 1) throw new Error("scoreboard.json: runs must be >= 1 (run score first)");
  if (scoreboard.version !== version) throw new Error(`scoreboard.json: version ${scoreboard.version} does not match SKILL.md version ${version} (run score first)`);

  let repo: string | null = null;
  try {
    const raw = execFileSync("git", ["-C", dir, "remote", "get-url", "origin"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    repo = normalizeRemote(raw);
  } catch {
    repo = null;
  }

  return {
    name,
    version,
    role,
    description,
    repo,
    scoreboard: {
      passRate: scoreboard.passRate,
      runs: scoreboard.runs,
      models: Object.keys(scoreboard.byModel ?? {}).sort(),
    },
    updatedAt: scoreboard.updatedAt,
  };
}
