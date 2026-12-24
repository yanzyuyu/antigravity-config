import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const rootDir = process.cwd();

function estTokens(bytes) {
  return Math.ceil(bytes / 4);
}

function fileSize(relPath) {
  return fs.statSync(path.join(rootDir, relPath)).size;
}

function extractFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? match[0] : "";
}

const agentsBytes = fileSize("rules/AGENTS.md");
const humanCodingBytes = fileSize("skills/human-coding/SKILL.md");

const skillsDir = path.join(rootDir, "skills");
const skillDirs = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());

let skillCount = 0;
let frontmatterBytes = 0;
let fullSkillBytes = 0;

for (const dir of skillDirs) {
  const skillPath = path.join(skillsDir, dir.name, "SKILL.md");
  if (!fs.existsSync(skillPath)) continue;
  skillCount += 1;
  const content = fs.readFileSync(skillPath, "utf8");
  fullSkillBytes += Buffer.byteLength(content, "utf8");
  frontmatterBytes += Buffer.byteLength(extractFrontmatter(content), "utf8");
}

const scriptsDir = path.join(rootDir, "scripts");
const scriptFiles = fs.readdirSync(scriptsDir).filter((f) => /\.(m?js|cjs)$/.test(f));
let scriptBytes = 0;
for (const file of scriptFiles) {
  scriptBytes += fs.statSync(path.join(scriptsDir, file)).size;
}

const rows = [
  ["`rules/AGENTS.md`", 1, agentsBytes, estTokens(agentsBytes)],
  ["`skills/human-coding/SKILL.md`", 1, humanCodingBytes, estTokens(humanCodingBytes)],
  ["All `SKILL.md` frontmatter (metadata)", skillCount, frontmatterBytes, estTokens(frontmatterBytes)],
  ["All `SKILL.md` full body (if all loaded)", skillCount, fullSkillBytes, estTokens(fullSkillBytes)],
  ["`scripts/*.{js,mjs,cjs}`", scriptFiles.length, scriptBytes, estTokens(scriptBytes)]
];

process.stdout.write("| Component | Files | Bytes | Est. Tokens (bytes / 4) |\n");
process.stdout.write("| --- | ---: | ---: | ---: |\n");
for (const [label, count, bytes, tokens] of rows) {
  process.stdout.write(`| ${label} | ${count} | ${bytes} | ${tokens} |\n`);
}
