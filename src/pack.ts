import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { validatePackage } from "./validate.js";

const EXCLUDED = new Set(["node_modules", ".git", "dist"]);

function collectFiles(dir: string, base = ""): string[] {
  const out: string[] = [];
  const entries = fs.readdirSync(path.join(dir, base), { withFileTypes: true });
  for (const entry of entries) {
    if (EXCLUDED.has(entry.name)) continue;
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...collectFiles(dir, rel));
    } else if (entry.isFile()) {
      out.push(rel);
    }
  }
  return out;
}

function allowed(rel: string): boolean {
  const parts = rel.split("/");
  if (parts.some((p) => EXCLUDED.has(p))) return false;
  const top = parts[0];
  if (rel === "SKILL.md" || rel === "playbook.md" || rel === "README.md" || rel === "scoreboard.json") return true;
  if (top === "tests" || top === "tools" || top === "references") return true;
  return false;
}

function octalField(value: number, length: number, terminator: string = "\0"): Buffer {
  const str = value.toString(8).padStart(length - 1, "0") + terminator;
  const buf = Buffer.alloc(length, 0);
  buf.write(str, 0, "ascii");
  return buf;
}

function stringField(value: string, length: number): Buffer {
  const buf = Buffer.alloc(length, 0);
  buf.write(value, 0, Math.min(value.length, length), "ascii");
  return buf;
}

function buildHeader(name: string, size: number, mode: number, typeflag: string, mtime = 0): Buffer {
  const header = Buffer.alloc(512, 0);
  // name/prefix split for ustar
  let prefix = "";
  let entryName = name;
  if (Buffer.byteLength(name, "utf8") > 100) {
    const idx = name.lastIndexOf("/");
    if (idx > 0) {
      prefix = name.slice(0, idx);
      entryName = name.slice(idx + 1);
      if (Buffer.byteLength(prefix, "utf8") > 155 || Buffer.byteLength(entryName, "utf8") > 100) {
        throw new Error(`path too long for tar: ${name}`);
      }
    }
  }
  header.set(stringField(entryName, 100), 0);
  header.set(octalField(mode, 8), 100);
  header.set(octalField(0, 8), 108); // uid
  header.set(octalField(0, 8), 116); // gid
  // size: 12 bytes (11 octal + null)
  const sizeStr = size.toString(8).padStart(11, "0") + "\0";
  Buffer.from(sizeStr, "ascii").copy(header, 124);
  const mtimeStr = mtime.toString(8).padStart(11, "0") + "\0";
  Buffer.from(mtimeStr, "ascii").copy(header, 136);
  // checksum placeholder spaces
  for (let i = 148; i < 156; i++) header[i] = 32;
  header[156] = typeflag.charCodeAt(0);
  // linkname empty
  // magic + version at 257
  Buffer.from("ustar\0", "ascii").copy(header, 257);
  Buffer.from("00", "ascii").copy(header, 263);
  header.set(stringField(prefix, 155), 345);

  // checksum
  let sum = 0;
  for (let i = 0; i < 512; i++) sum += header[i];
  const checksumStr = sum.toString(8).padStart(6, "0") + "\0 ";
  Buffer.from(checksumStr, "ascii").copy(header, 148);
  return header;
}

export function packPackage(dir: string, cwd = process.cwd()): { tarball: string; checksum: string } {
  const validation = validatePackage(dir);
  if (validation.errors.length > 0) {
    const err = new Error(validation.errors.join("\n"));
    (err as Error & { validationErrors?: string[] }).validationErrors = validation.errors;
    throw err;
  }

  const meta = (validation.data ?? {}) as { name?: string; version?: string };
  const name = meta.name as string;
  const version = meta.version as string;
  const baseName = `${name}-${version}`;

  const allFiles = collectFiles(dir).filter(allowed).sort();
  // directory entries needed
  const dirSet = new Set<string>();
  dirSet.add(`${name}/`);
  for (const rel of allFiles) {
    const parts = rel.split("/");
    for (let i = 1; i < parts.length; i++) {
      dirSet.add(`${name}/${parts.slice(0, i).join("/")}/`);
    }
  }

  const entries: Array<{ archivePath: string; type: "dir" | "file"; source?: string; size: number }> = [];
  for (const d of dirSet) entries.push({ archivePath: d, type: "dir", size: 0 });
  for (const rel of allFiles) {
    const full = path.join(dir, rel);
    const size = fs.statSync(full).size;
    entries.push({ archivePath: `${name}/${rel}`, type: "file", source: full, size });
  }
  entries.sort((a, b) => (a.archivePath < b.archivePath ? -1 : a.archivePath > b.archivePath ? 1 : 0));

  const chunks: Buffer[] = [];
  for (const entry of entries) {
    const isDir = entry.type === "dir";
    const mode = isDir ? 0o755 : 0o644;
    const typeflag = isDir ? "5" : "0";
    const header = buildHeader(entry.archivePath, entry.size, mode, typeflag, 0);
    chunks.push(header);
    if (!isDir && entry.source) {
      const data = fs.readFileSync(entry.source);
      chunks.push(data);
      const pad = (512 - (data.length % 512)) % 512;
      if (pad) chunks.push(Buffer.alloc(pad, 0));
    }
  }
  // two zero blocks
  chunks.push(Buffer.alloc(1024, 0));

  const tarBuffer = Buffer.concat(chunks);
  const gz = zlib.gzipSync(tarBuffer, { mtime: 0 } as any);

  const tarballPath = path.resolve(cwd, `${baseName}.tar.gz`);
  const checksumPath = path.resolve(cwd, `${baseName}.tar.gz.sha256`);
  fs.writeFileSync(tarballPath, gz);
  const hash = crypto.createHash("sha256").update(gz).digest("hex");
  fs.writeFileSync(checksumPath, `${hash}  ${baseName}.tar.gz\n`, "utf8");

  return { tarball: tarballPath, checksum: checksumPath };
}

export const pack = packPackage;
