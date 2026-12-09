export class FrontmatterError extends Error {
  line?: number;
  constructor(message: string, line?: number) {
    super(line ? `${message} (line ${line})` : message);
    this.name = "FrontmatterError";
    this.line = line;
  }
}

export interface FrontmatterResult {
  data: Record<string, unknown>;
  body: string;
}

function stripTrailingComment(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith('"') || trimmed.startsWith("'")) {
    const quote = trimmed[0];
    let i = 1;
    while (i < trimmed.length && trimmed[i] !== quote) i++;
    if (i < trimmed.length) {
      return (trimmed.slice(0, i + 1) + trimmed.slice(i + 1).replace(/^\s*#.*/, "")).trim();
    }
    return trimmed;
  }
  if (trimmed.startsWith("[")) {
    let quote: string | null = null;
    let depth = 0;
    for (let i = 0; i < trimmed.length; i++) {
      const ch = trimmed[i];
      if (quote) {
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === "[") {
        depth++;
      } else if (ch === "]") {
        depth--;
        if (depth === 0) {
          return (trimmed.slice(0, i + 1) + trimmed.slice(i + 1).replace(/^\s*#.*/, "")).trim();
        }
      }
    }
    return trimmed;
  }
  return trimmed.replace(/\s+#.*$/, "").trim();
}

function unquote(value: string): string {
  const v = value.trim();
  if (v.length >= 2 && ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))) {
    return v.slice(1, -1);
  }
  return v;
}

function parseScalar(value: string): unknown {
  const cleaned = unquote(stripTrailingComment(value));
  if (cleaned === "true") return true;
  if (cleaned === "false") return false;
  if (cleaned === "null") return null;
  if (/^-?\d+$/.test(cleaned)) return Number(cleaned);
  if (/^-?\d+\.\d+$/.test(cleaned)) return Number(cleaned);
  return cleaned;
}

function parseInlineArray(value: string, lineNo: number): unknown[] {
  const trimmed = stripTrailingComment(value).trim();
  if (!trimmed.startsWith("[") || !trimmed.endsWith("]")) {
    throw new FrontmatterError("unparseable inline array", lineNo);
  }
  const inner = trimmed.slice(1, -1).trim();
  if (inner === "") return [];
  const items: unknown[] = [];
  let current = "";
  let quote: string | null = null;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (quote) {
      current += ch;
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === ",") {
      items.push(parseScalar(current));
      current = "";
    } else {
      current += ch;
    }
  }
  if (quote) throw new FrontmatterError("unterminated quoted string in array", lineNo);
  if (current.trim() !== "") items.push(parseScalar(current));
  return items;
}

export function parseFrontmatter(text: string): FrontmatterResult {
  const lines = text.split(/\r?\n/);
  if (lines.length === 0 || lines[0].trim() !== "---") {
    throw new FrontmatterError("missing opening ---", 1);
  }
  let closeIndex = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === "---") {
      closeIndex = i;
      break;
    }
  }
  if (closeIndex === -1) {
    throw new FrontmatterError("missing closing ---", lines.length);
  }

  const data: Record<string, unknown> = {};
  const frontmatterLines = lines.slice(1, closeIndex);
  let i = 0;
  while (i < frontmatterLines.length) {
    const rawLine = frontmatterLines[i];
    const lineNo = i + 2;
    const trimmed = rawLine.trim();
    if (trimmed === "" || trimmed.startsWith("#")) {
      i++;
      continue;
    }
    const colonIndex = rawLine.indexOf(":");
    if (colonIndex === -1) {
      throw new FrontmatterError("unparseable line", lineNo);
    }
    const key = rawLine.slice(0, colonIndex).trim();
    if (key === "") throw new FrontmatterError("unparseable line", lineNo);
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      throw new FrontmatterError(`duplicate key "${key}"`, lineNo);
    }
    const restRaw = rawLine.slice(colonIndex + 1);
    const rest = restRaw.trim();
    const restNoComment = stripTrailingComment(rest);

    if (restNoComment === "") {
      // Block array if following indented "- item" lines exist.
      const items: unknown[] = [];
      let j = i + 1;
      while (j < frontmatterLines.length) {
        const next = frontmatterLines[j];
        const nextTrimmed = next.trim();
        if (nextTrimmed === "") {
          j++;
          continue;
        }
        if (!/^\s+-\s/.test(next)) break;
        const itemText = nextTrimmed.slice(1).trim();
        items.push(parseScalar(itemText));
        j++;
      }
      if (items.length > 0) {
        data[key] = items;
        i = j - 1;
      } else {
        data[key] = "";
      }
    } else if (restNoComment.startsWith("[") && restNoComment.endsWith("]")) {
      data[key] = parseInlineArray(restNoComment, lineNo);
    } else {
      data[key] = parseScalar(restRaw);
    }
    i++;
  }

  const body = lines.slice(closeIndex + 1).join("\n");
  return { data, body };
}

export const parse = parseFrontmatter;
