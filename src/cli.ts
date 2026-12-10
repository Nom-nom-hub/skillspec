#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { validatePackage } from "./validate.js";
import { scorePackage } from "./score.js";
import { initSkill } from "./init.js";
import { packPackage } from "./pack.js";
import { publishCheck } from "./publish-check.js";
import { registryEntry } from "./registry-entry.js";

const USAGE = `Usage: skillspec <command> [options]

Commands:
  validate <dir>                       Validate a skill package
  score <dir> --results <file>         Fold run results into scoreboard.json
  init <name>                          Scaffold a new skill package
  pack <dir>                           Create a tarball and checksum
  publish-check <dir>                  Check registry readiness
  registry-entry <dir>                 Emit registry entry JSON

Options:
  -h, --help                           Show this help
`;

function printUsage(): void {
  process.stdout.write(USAGE);
}

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.stderr.write(USAGE);
  process.exit(1);
}

function parseScoreArgs(argv: string[]): { dir: string; results: string; activationResults?: string } {
  if (argv.length < 1) throw new Error("missing <dir>");
  const dir = argv[0];
  let results: string | undefined;
  let activationResults: string | undefined;
  const rest = argv.slice(1);
  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i];
    if (arg === "--results") {
      results = rest[++i];
    } else if (arg.startsWith("--results=")) {
      results = arg.slice("--results=".length);
    } else if (arg === "--activation-results") {
      activationResults = rest[++i];
    } else if (arg.startsWith("--activation-results=")) {
      activationResults = arg.slice("--activation-results=".length);
    } else {
      throw new Error(`unknown option: ${arg}`);
    }
  }
  if (!results) throw new Error("missing --results <file>");
  return { dir, results, activationResults };
}

function main(): void {
  const argv = process.argv.slice(2);
  if (argv[0] === "-h" || argv[0] === "--help") {
    printUsage();
    process.exit(0);
  }
  if (argv.length === 0) {
    process.stderr.write("error: missing command\n");
    process.stderr.write(USAGE);
    process.exit(1);
  }
  const cmd = argv[0];
  const args = argv.slice(1);

  try {
    switch (cmd) {
      case "validate": {
        if (args.length !== 1) throw new Error("usage: validate <dir>");
        const dir = args[0];
        if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) throw new Error(`directory not found: ${dir}`);
        const result = validatePackage(dir);
        if (result.errors.length > 0) {
          for (const e of result.errors) process.stderr.write(`${e}\n`);
          process.exit(1);
        }
        const meta = result.data ?? {};
        process.stdout.write(`${meta.name}@${meta.version} — valid (${result.testCount} golden tests, role ${meta.role})\n`);
        process.exit(0);
        break;
      }
      case "score": {
        const { dir, results, activationResults } = parseScoreArgs(args);
        if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) throw new Error(`directory not found: ${dir}`);
        if (!fs.existsSync(results)) throw new Error(`results file not found: ${results}`);
        if (activationResults && !fs.existsSync(activationResults)) throw new Error(`activation results file not found: ${activationResults}`);
        const validation = validatePackage(dir);
        if (validation.errors.length > 0) {
          for (const e of validation.errors) process.stderr.write(`${e}\n`);
          process.exit(1);
        }
        const board = scorePackage(dir, results, undefined, activationResults);
        process.stdout.write(`scored ${board.runs} runs, passRate=${board.passRate}, medianRoundsToAccept=${board.medianRoundsToAccept}, scoreboard=${path.resolve(dir, "scoreboard.json")}\n`);
        process.exit(0);
        break;
      }
      case "init": {
        if (args.length !== 1) throw new Error("usage: init <name>");
        const created = initSkill(args[0]);
        for (const p of created) process.stdout.write(`created ${p}\n`);
        process.stdout.write(`next: skillspec validate ${args[0]}\n`);
        process.exit(0);
        break;
      }
      case "pack": {
        if (args.length !== 1) throw new Error("usage: pack <dir>");
        const dir = args[0];
        if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) throw new Error(`directory not found: ${dir}`);
        const { tarball, checksum } = packPackage(dir, process.cwd());
        process.stdout.write(`${tarball}\n${checksum}\n`);
        process.exit(0);
        break;
      }
      case "publish-check": {
        if (args.length !== 1) throw new Error("usage: publish-check <dir>");
        const dir = args[0];
        if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) throw new Error(`directory not found: ${dir}`);
        const result = publishCheck(dir);
        for (const item of result.items) {
          const mark = item.ok ? "[x]" : "[ ]";
          const hint = item.ok || !item.hint ? "" : ` — ${item.hint}`;
          process.stdout.write(`${mark} ${item.label}${hint}\n`);
        }
        for (const a of result.advisory) process.stdout.write(`advisory: ${a}\n`);
        if (result.missing > 0) {
          process.stdout.write(`${result.missing} item(s) missing\n`);
          process.exit(1);
        }
        process.stdout.write("registry-ready\n");
        process.stdout.write(`next: skillspec registry-entry ${dir}\n`);
        process.exit(0);
        break;
      }
      case "registry-entry": {
        if (args.length !== 1) throw new Error("usage: registry-entry <dir>");
        const dir = args[0];
        if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) throw new Error(`directory not found: ${dir}`);
        const entry = registryEntry(dir);
        process.stdout.write(JSON.stringify(entry, null, 2) + "\n");
        process.exit(0);
        break;
      }
      default:
        throw new Error(`unknown command: ${cmd}`);
    }
  } catch (e) {
    const err = e as Error;
    if ((err as any).validationErrors) {
      for (const msg of (err as any).validationErrors) process.stderr.write(`${msg}\n`);
    } else {
      process.stderr.write(`error: ${err.message}\n`);
    }
    const usageError = err.message.startsWith("usage:") || err.message.startsWith("unknown command") || err.message.startsWith("missing");
    if (usageError) process.stderr.write(USAGE);
    process.exit(1);
  }
}

main();
