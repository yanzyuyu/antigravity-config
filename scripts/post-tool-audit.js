import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

const MAX_AUDIT_BYTES = 1024 * 1024;

const SECRET_PATTERNS = [
  { name: "AWS access key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "GitHub token", regex: /\b(?:gh[po]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/ },
  { name: "OpenAI/Stripe API key", regex: /\bsk-[A-Za-z0-9_-]{20,}\b/ },
  { name: "Google API key", regex: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: "Private key header", regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ }
];

function readStdin() {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      data += chunk;
    });
    process.stdin.on("end", () => {
      resolve(data);
    });
    process.stdin.on("error", () => {
      resolve("");
    });
  });
}

export function auditFile(filePath) {
  const warnings = [];
  if (typeof filePath !== "string" || !filePath.trim()) {
    return warnings;
  }

  let stats;
  try {
    stats = fs.statSync(filePath);
  } catch {
    return warnings;
  }

  if (!stats.isFile() || stats.size > MAX_AUDIT_BYTES) {
    return warnings;
  }

  const baseName = path.basename(filePath);
  if (baseName === ".env") {
    warnings.push(`Sensitive file modified (${baseName}): ensure it is listed in .gitignore and never committed`);
  }

  let content;
  try {
    content = fs.readFileSync(filePath, "utf8");
  } catch {
    return warnings;
  }

  for (const { name, regex } of SECRET_PATTERNS) {
    if (regex.test(content)) {
      warnings.push(`Potential secret detected in ${baseName}: ${name}`);
    }
  }

  if (filePath.toLowerCase().endsWith(".json")) {
    try {
      JSON.parse(content);
    } catch (err) {
      warnings.push(`Invalid JSON syntax in ${baseName}: ${err.message}`);
    }
  }

  return warnings;
}

export function auditPayload(payload) {
  const warnings = [];
  if (payload?.error) {
    warnings.push(`Tool error (step ${payload.stepIdx ?? "?"}): ${payload.error}`);
  }

  const targetPath = payload?.toolCall?.args?.Path || payload?.toolCall?.args?.TargetFile || payload?.toolCall?.args?.path;
  if (typeof targetPath === "string" && targetPath.trim()) {
    warnings.push(...auditFile(targetPath));
  }

  return { warnings };
}

async function main() {
  try {
    const raw = await readStdin();
    if (raw.trim()) {
      const payload = JSON.parse(raw);
      const { warnings } = auditPayload(payload);
      for (const warning of warnings) {
        process.stderr.write(`[post-tool-audit] ${warning}\n`);
      }
    }
  } catch (err) {
    process.stderr.write(`[post-tool-audit] Audit failed: ${err?.message ?? "unknown error"}\n`);
  } finally {
    process.stdout.write(JSON.stringify({}));
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  main();
}
