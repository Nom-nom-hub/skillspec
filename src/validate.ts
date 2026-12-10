import fs from "node:fs";
import path from "node:path";
import { parseFrontmatter, FrontmatterError } from "./frontmatter.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  data?: {
    name?: string;
    version?: string;
    role?: string;
    description?: string;
    triggers?: string[];
    inputs?: string[];
    outputs?: string[];
    models?: string[];
    license?: string;
  };
  testCount?: number;
}

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
const ROLES = new Set(["planner", "tester", "implementer", "reviewer", "custom"]);

function rel(dir: string, p: string): string {
  return path.relative(dir, p).split(path.sep).join("/");
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim() !== "";
}

function isStringArray(v: unknown, nonEmpty = false): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string" && (!nonEmpty || x.trim() !== ""));
}

function nonEmptyArray(v: unknown): v is unknown[] {
  return Array.isArray(v) && v.length > 0;
}

export function validatePackage(dir: string): ValidationResult {
  const errors: string[] = [];
  let skillData: ValidationResult["data"] | undefined;
  let testCount = 0;

  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    return { valid: false, errors: [`directory not found: ${dir}`] };
  }

  const skillPath = path.join(dir, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    errors.push("SKILL.md: file not found");
  } else {
    let parsed;
    try {
      parsed = parseFrontmatter(fs.readFileSync(skillPath, "utf8"));
    } catch (e) {
      const err = e as Error;
      errors.push(`SKILL.md: ${err.message}`);
      parsed = null;
    }
    if (parsed) {
      const d = parsed.data;
      const data: ValidationResult["data"] = {};
      const required = ["name", "version", "role", "description", "triggers", "inputs", "outputs", "license"];
      for (const field of required) {
        if (!Object.prototype.hasOwnProperty.call(d, field)) {
          errors.push(`SKILL.md: missing required field "${field}"`);
        }
      }

      // name
      if (Object.prototype.hasOwnProperty.call(d, "name")) {
        if (!isNonEmptyString(d.name)) errors.push('SKILL.md: "name" must be a non-empty string');
        else if (!KEBAB.test(d.name)) errors.push('SKILL.md: "name" must be kebab-case');
        else data.name = d.name;
      }
      // version
      if (Object.prototype.hasOwnProperty.call(d, "version")) {
        if (typeof d.version !== "string" || !SEMVER.test(d.version)) errors.push('SKILL.md: "version" must be strict semver');
        else data.version = d.version;
      }
      // role
      if (Object.prototype.hasOwnProperty.call(d, "role")) {
        if (!isNonEmptyString(d.role)) errors.push('SKILL.md: "role" must be a non-empty string');
        else if (!ROLES.has(d.role)) errors.push('SKILL.md: "role" must be one of planner|tester|implementer|reviewer|custom');
        else data.role = d.role;
      }
      // description
      if (Object.prototype.hasOwnProperty.call(d, "description")) {
        if (!isNonEmptyString(d.description)) errors.push('SKILL.md: "description" must be a non-empty string');
        else data.description = d.description;
      }
      // arrays
      for (const field of ["triggers", "inputs", "outputs"] as const) {
        if (Object.prototype.hasOwnProperty.call(d, field)) {
          const v = d[field];
          if (!nonEmptyArray(v)) errors.push(`SKILL.md: "${field}" must be a non-empty array`);
          else if (!isStringArray(v, true)) errors.push(`SKILL.md: "${field}" must be an array of non-empty strings`);
          else data[field] = v;
        }
      }
      // license
      if (Object.prototype.hasOwnProperty.call(d, "license")) {
        if (!isNonEmptyString(d.license)) errors.push('SKILL.md: "license" must be a non-empty string');
        else data.license = d.license;
      }
      // models optional
      if (Object.prototype.hasOwnProperty.call(d, "models")) {
        const v = d.models;
        if (!Array.isArray(v)) errors.push('SKILL.md: "models" must be an array of strings');
        else if (!v.every((x) => typeof x === "string")) errors.push('SKILL.md: "models" must be an array of strings');
        else data.models = v as string[];
      }
      skillData = data;
    }
  }

  // playbook
  const playbookPath = path.join(dir, "playbook.md");
  if (!fs.existsSync(playbookPath)) {
    errors.push("playbook.md: file not found");
  } else {
    const content = fs.readFileSync(playbookPath, "utf8");
    if (content.trim() === "") errors.push("playbook.md: file is empty");
  }

  // tests
  const testsDir = path.join(dir, "tests");
  if (!fs.existsSync(testsDir) || !fs.statSync(testsDir).isDirectory()) {
    errors.push("tests/: directory not found");
  } else {
    const files = fs.readdirSync(testsDir)
      .filter((f) => f.endsWith(".json") && f !== "activation.json")
      .sort();
    if (files.length === 0) errors.push("tests/: no .json test files");
    const seenIds = new Set<string>();
    for (const file of files) {
      const fullPath = path.join(testsDir, file);
      const relPath = `tests/${file}`;
      let json: unknown;
      try {
        json = JSON.parse(fs.readFileSync(fullPath, "utf8"));
      } catch (e) {
        errors.push(`${relPath}: invalid JSON (${(e as Error).message})`);
        continue;
      }
      if (typeof json !== "object" || json === null || Array.isArray(json)) {
        errors.push(`${relPath}: test must be a JSON object`);
        continue;
      }
      const obj = json as Record<string, unknown>;
      // id
      if (!Object.prototype.hasOwnProperty.call(obj, "id")) errors.push(`${relPath}: missing required field "id"`);
      else if (typeof obj.id !== "string" || !KEBAB.test(obj.id)) errors.push(`${relPath}: "id" must be kebab-case`);
      else if (seenIds.has(obj.id)) errors.push(`${relPath}: duplicate test id "${obj.id}"`);
      else seenIds.add(obj.id);
      // description
      if (!Object.prototype.hasOwnProperty.call(obj, "description")) errors.push(`${relPath}: missing required field "description"`);
      else if (!isNonEmptyString(obj.description)) errors.push(`${relPath}: "description" must be a non-empty string`);
      // input
      if (!Object.prototype.hasOwnProperty.call(obj, "input")) errors.push(`${relPath}: missing required field "input"`);
      else if (typeof obj.input !== "object" || obj.input === null || Array.isArray(obj.input)) errors.push(`${relPath}: "input" must be an object`);
      // expect
      if (!Object.prototype.hasOwnProperty.call(obj, "expect")) errors.push(`${relPath}: missing required field "expect"`);
      else if (typeof obj.expect !== "object" || obj.expect === null || Array.isArray(obj.expect)) errors.push(`${relPath}: "expect" must be an object`);
      else if (Object.keys(obj.expect as object).length === 0) errors.push(`${relPath}: "expect" must be non-empty`);
    }
    testCount = files.length;
  }

  // activation cases (optional)
  const activationPath = path.join(dir, "tests", "activation.json");
  if (fs.existsSync(activationPath)) {
    let json: unknown;
    try {
      json = JSON.parse(fs.readFileSync(activationPath, "utf8"));
    } catch (e) {
      errors.push(`tests/activation.json: invalid JSON (${(e as Error).message})`);
      json = null;
    }
    if (json !== null) {
      if (!Array.isArray(json)) {
        errors.push("tests/activation.json: must be a JSON array");
      } else {
        const seen = new Set<string>();
        json.forEach((entry, index) => {
          const prefix = `tests/activation.json[${index}]`;
          if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
            errors.push(`${prefix}: entry must be an object`);
            return;
          }
          const e = entry as Record<string, unknown>;
          if (!Object.prototype.hasOwnProperty.call(e, "id")) errors.push(`${prefix}: missing "id"`);
          else if (typeof e.id !== "string" || !KEBAB.test(e.id)) errors.push(`${prefix}: "id" must be kebab-case`);
          else if (seen.has(e.id)) errors.push(`${prefix}: duplicate id "${e.id}"`);
          else seen.add(e.id);
          if (!Object.prototype.hasOwnProperty.call(e, "phrasing")) errors.push(`${prefix}: missing "phrasing"`);
          else if (!isNonEmptyString(e.phrasing)) errors.push(`${prefix}: "phrasing" must be a non-empty string`);
          if (!Object.prototype.hasOwnProperty.call(e, "shouldFire")) errors.push(`${prefix}: missing "shouldFire"`);
          else if (typeof e.shouldFire !== "boolean") errors.push(`${prefix}: "shouldFire" must be a boolean`);
        });
      }
    }
  }

  return { valid: errors.length === 0, errors, data: skillData, testCount };
}

export const validate = validatePackage;
export const validateSkill = validatePackage;
