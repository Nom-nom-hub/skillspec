import fs from "node:fs";
import path from "node:path";
import { validatePackage } from "./validate.js";
import { parseFrontmatter } from "./frontmatter.js";

export interface ScoreOptions {
  now?: Date | string | number | { now?: Date | string | number };
}

export interface Scoreboard {
  skill: string;
  version: string;
  runs: number;
  passRate: number;
  medianRoundsToAccept: number | null;
  failureCodes: Record<string, number>;
  byModel: Record<string, { runs: number; passRate: number }>;
  updatedAt: string;
  results: unknown[];
  history: Scoreboard[];
  activationPrecision: number | null;
  activationRecall: number | null;
  activationRuns: number;
}

interface GoldenTest { id: string }

function goldenIds(dir: string): Set<string> {
  const testsDir = path.join(dir, "tests");
  const ids = new Set<string>();
  if (!fs.existsSync(testsDir)) return ids;
  for (const file of fs.readdirSync(testsDir).filter((f) => f.endsWith(".json"))) {
    try {
      const json = JSON.parse(fs.readFileSync(path.join(testsDir, file), "utf8")) as { id?: string };
      if (typeof json.id === "string") ids.add(json.id);
    } catch {
      // validation should have caught this
    }
  }
  return ids;
}

function skillMeta(dir: string): { name: string; version: string } {
  const text = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
  const parsed = parseFrontmatter(text);
  return { name: String(parsed.data.name), version: String(parsed.data.version) };
}

function normalizeNow(optionsOrNow?: ScoreOptions | Date | string | number): Date {
  let raw: unknown = optionsOrNow;
  if (raw && typeof raw === "object" && !(raw instanceof Date) && "now" in (raw as Record<string, unknown>)) {
    raw = (raw as { now?: unknown }).now;
  }
  if (raw === undefined) return new Date();
  if (raw instanceof Date) return new Date(raw.getTime());
  return new Date(raw as string | number);
}

function isInteger(v: unknown): v is number {
  return typeof v === "number" && Number.isInteger(v);
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function validateResults(results: unknown, ids: Set<string>): string[] {
  const errors: string[] = [];
  if (!Array.isArray(results)) {
    return ["results must be a JSON array"];
  }
  results.forEach((entry, index) => {
    const prefix = `results[${index}]`;
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
      errors.push(`${prefix}: entry must be an object`);
      return;
    }
    const e = entry as Record<string, unknown>;
    // testId
    if (typeof e.testId !== "string" || e.testId.trim() === "") errors.push(`${prefix}.testId: must be a non-empty string`);
    else if (!ids.has(e.testId)) errors.push(`${prefix}.testId: unknown test id "${e.testId}"`);
    // passed
    if (typeof e.passed !== "boolean") errors.push(`${prefix}.passed: must be a boolean`);
    // roundsToAccept
    if (!isInteger(e.roundsToAccept) || (e.roundsToAccept as number) < 1) errors.push(`${prefix}.roundsToAccept: must be an integer >= 1`);
    // failureCode optional
    if (e.failureCode !== undefined && typeof e.failureCode !== "string") errors.push(`${prefix}.failureCode: must be a string if present`);
    // model
    if (typeof e.model !== "string" || e.model.trim() === "") errors.push(`${prefix}.model: must be a non-empty string`);
    // at
    if (typeof e.at !== "string" || Number.isNaN(Date.parse(e.at))) errors.push(`${prefix}.at: must be a parseable date string`);
  });
  return errors;
}

function aggregate(results: unknown[], meta: { name: string; version: string }, now: Date, activation: { precision: number | null; recall: number | null; runs: number } = { precision: null, recall: null, runs: 0 }): Scoreboard {
  const passedEntries = results.filter((r) => (r as { passed: boolean }).passed === true);
  const failedEntries = results.filter((r) => (r as { passed: boolean }).passed !== true);
  const rounds = passedEntries.map((r) => (r as { roundsToAccept: number }).roundsToAccept);
  const failureCodes: Record<string, number> = {};
  for (const r of failedEntries) {
    const code = (r as { failureCode?: string }).failureCode;
    const key = typeof code === "string" && code.trim() !== "" ? code : "unspecified";
    failureCodes[key] = (failureCodes[key] ?? 0) + 1;
  }
  const byModel: Record<string, { runs: number; passRate: number }> = {};
  const models = new Set(results.map((r) => String((r as { model: string }).model)));
  for (const model of [...models].sort()) {
    const subset = results.filter((r) => String((r as { model: string }).model) === model);
    const passed = subset.filter((r) => (r as { passed: boolean }).passed === true).length;
    byModel[model] = { runs: subset.length, passRate: subset.length === 0 ? 0 : passed / subset.length };
  }
  return {
    skill: meta.name,
    version: meta.version,
    runs: results.length,
    passRate: results.length === 0 ? 0 : passedEntries.length / results.length,
    medianRoundsToAccept: median(rounds),
    failureCodes,
    byModel,
    updatedAt: now.toISOString(),
    results: [...results],
    history: [],
    activationPrecision: activation.precision,
    activationRecall: activation.recall,
    activationRuns: activation.runs,
  };
}

function readScoreboard(dir: string): Scoreboard | null {
  const p = path.join(dir, "scoreboard.json");
  if (!fs.existsSync(p)) return null;
  const raw = fs.readFileSync(p, "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    throw new Error(`scoreboard.json: invalid JSON (${(e as Error).message})`);
  }
  return parsed as Scoreboard;
}

export function scorePackage(
  dir: string,
  resultsOrPath: unknown,
  optionsOrNow?: ScoreOptions | Date | string | number,
  activationResultsOrPath?: unknown,
): Scoreboard {
  // validation first
  const validation = validatePackage(dir);
  if (validation.errors.length > 0) {
    const err = new Error(validation.errors.join("\n"));
    (err as Error & { validationErrors?: string[] }).validationErrors = validation.errors;
    throw err;
  }

  let results: unknown;
  if (typeof resultsOrPath === "string") {
    const raw = fs.readFileSync(resultsOrPath, "utf8");
    try {
      results = JSON.parse(raw);
    } catch (e) {
      throw new Error(`results file: invalid JSON (${(e as Error).message})`);
    }
  } else {
    results = resultsOrPath;
  }

  const ids = goldenIds(dir);
  const errors = validateResults(results, ids);
  if (errors.length > 0) {
    throw new Error(errors.join("\n"));
  }

  const now = normalizeNow(optionsOrNow);
  const meta = skillMeta(dir);
  const newResults = results as unknown[];
  const existing = readScoreboard(dir);

  // activation metrics
  let activationResults: unknown = activationResultsOrPath;
  if (typeof activationResultsOrPath === "string") {
    try {
      activationResults = JSON.parse(fs.readFileSync(activationResultsOrPath, "utf8"));
    } catch {
      activationResults = null;
    }
  }
  let activation = { precision: null as number | null, recall: null as number | null, runs: 0 };
  const activationPath = path.join(dir, "tests", "activation.json");
  if (fs.existsSync(activationPath) && Array.isArray(activationResults)) {
    let cases: unknown = null;
    try { cases = JSON.parse(fs.readFileSync(activationPath, "utf8")); } catch { cases = null; }
    if (Array.isArray(cases)) {
      const byId = new Map(cases.map((c: any) => [String(c.id), c]));
      let tp = 0, fp = 0, fn = 0, runs = 0;
      for (const r of activationResults as any[]) {
        const c = byId.get(String(r.caseId ?? r.testId ?? r.id));
        if (!c) continue;
        runs++;
        const shouldFire = Boolean(c.shouldFire);
        const fired = Boolean(r.fired);
        if (fired && shouldFire) tp++;
        else if (fired && !shouldFire) fp++;
        else if (!fired && shouldFire) fn++;
      }
      const precDenom = tp + fp;
      const recDenom = tp + fn;
      activation = {
        precision: precDenom > 0 ? tp / precDenom : null,
        recall: recDenom > 0 ? tp / recDenom : null,
        runs,
      };
    }
  }

  let history: Scoreboard[] = [];
  let mergedResults = newResults;

  if (existing) {
    if (existing.version === meta.version) {
      const existingResults = Array.isArray(existing.results) ? existing.results : [];
      mergedResults = [...existingResults, ...newResults];
      history = Array.isArray(existing.history) ? [...existing.history] : [];
    } else {
      const { history: _h, ...oldBoard } = existing;
      const priorHistory = Array.isArray(existing.history) ? existing.history : [];
      history = [...priorHistory, oldBoard as Scoreboard];
      mergedResults = [...newResults];
    }
  }

  const board = aggregate(mergedResults, meta, now, activation);
  board.history = history;
  const outPath = path.join(dir, "scoreboard.json");
  fs.writeFileSync(outPath, JSON.stringify(board, null, 2) + "\n", "utf8");
  return board;
}

// aliases for tests
export const score = scorePackage;
export const scoreSkill = scorePackage;
export const scoreResults = scorePackage;
export const runScore = scorePackage;
export const computeScoreboard = scorePackage;
export const foldResults = scorePackage;
export const scoreDirectory = scorePackage;
export default scorePackage;
