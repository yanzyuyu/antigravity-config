import process from "node:process";
import { pathToFileURL } from "node:url";

const DANGEROUS_PATTERNS = [
  { regex: /rm\s+-[a-zA-Z]*[rf][a-zA-Z]*\s+([/~]|\.\.|\*)/i, desc: "Recursive root/parent file deletion" },
  { regex: /git\s+push\s+.*(--force(-with-lease)?|-f\b)/i, desc: "Git force push" },
  { regex: /git\s+reset\s+--hard/i, desc: "Hard git reset (discards uncommitted work)" },
  { regex: /git\s+clean\s+-[a-zA-Z]*f/i, desc: "Git clean forced deletion" },
  { regex: /\bDROP\s+(DATABASE|TABLE|SCHEMA)\b/i, desc: "Destructive database drop statement" },
  { regex: /\bTRUNCATE\s+TABLE\b/i, desc: "Database table truncate statement" },
  { regex: /\bDELETE\s+FROM\s+\w+\s*(;|$)/i, desc: "Unguarded SQL DELETE without WHERE clause" },
  { regex: /chmod\s+(-R\s+)?777/i, desc: "Insecure permissive permissions change (777)" },
  { regex: /icacls\b.*\/grant\s+Everyone:F/i, desc: "Permissive Windows ACL grant (Everyone:F)" },
  { regex: /\bmkfs(\.[a-z0-9]+)?\b/i, desc: "Filesystem format command" },
  { regex: /\bdd\s+if=.*of=\/dev\//i, desc: "Raw disk overwrite operation" },
  { regex: /gh\s+repo\s+delete\b/i, desc: "GitHub repository deletion" },
  { regex: /\b(Remove-Item|ri|del|erase|rd|rmdir)\b[^\n;]*(\s-(Recurse|Force)\b|\s\/[sqf]\b)/i, desc: "Windows recursive/forced file deletion" },
  { regex: /\b(Format-Volume|Clear-Disk|diskpart)\b/i, desc: "Windows disk/volume destructive operation" },
  { regex: /\bformat\s+[a-z]:/i, desc: "Windows drive format command" },
  { regex: /(curl|wget)\b[^|]*\|\s*(sh|bash|zsh|pwsh|powershell)\b/i, desc: "Remote script piped directly to shell" },
  { regex: /(irm|iwr|Invoke-RestMethod|Invoke-WebRequest)\b[^|]*\|\s*(iex|Invoke-Expression)\b/i, desc: "Remote script piped directly to Invoke-Expression" },
  { regex: /(cat|type|Get-Content)\b.*(\.env|id_rsa|id_ed25519)[^|]*\|\s*(curl|wget|nc|Invoke-RestMethod)\b/i, desc: "Potential secret file exfiltration over network" }
];

const BLOAT_PACKAGES = {
  uuid: "crypto.randomUUID()",
  nanoid: "crypto.randomUUID()",
  axios: "native fetch() with AbortSignal.timeout()",
  "node-fetch": "native fetch()",
  got: "native fetch()",
  superagent: "native fetch()",
  rimraf: "fs.promises.rm(dir, { recursive: true, force: true })",
  mkdirp: "fs.promises.mkdir(dir, { recursive: true })",
  dotenv: "process.loadEnvFile() or node --env-file",
  lodash: "native JS methods (structuredClone, Array.flat, Optional Chaining)",
  underscore: "native ES6 Array/Object methods",
  moment: "Intl.DateTimeFormat or native Date",
  dayjs: "Intl.DateTimeFormat or native Date",
  chalk: "util.styleText or ANSI escape codes",
  colorette: "util.styleText or ANSI escape codes",
  "is-number": "typeof val === 'number'",
  "left-pad": "String.prototype.padStart()",
  "is-odd": "val % 2 !== 0"
};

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

function checkBloatInstall(cmd) {
  const isInstall = /(?:npm\s+(?:i|install|add)|pnpm\s+add|yarn\s+add|pip\s+install)\b/i.test(cmd);
  if (!isInstall) return null;

  for (const [pkg, native] of Object.entries(BLOAT_PACKAGES)) {
    const pkgRegex = new RegExp(`(?:^|\\s)${pkg}(?:@[^\\s]+)?(?:\\s|$)`, "i");
    if (pkgRegex.test(cmd)) {
      return { pkg, native };
    }
  }
  return null;
}

export function evaluateCommand(cmd) {
  if (!cmd || typeof cmd !== "string" || !cmd.trim()) {
    return {
      decision: "ask",
      reason: "Safety guard fail-closed: invalid or missing command payload"
    };
  }

  for (const { regex, desc } of DANGEROUS_PATTERNS) {
    if (regex.test(cmd)) {
      return {
        decision: "ask",
        reason: `Potentially destructive command detected (${desc}): ${cmd.trim()}`
      };
    }
  }

  const bloatMatch = checkBloatInstall(cmd);
  if (bloatMatch) {
    return {
      decision: "ask",
      reason: `Anti-overengineering guard: '${bloatMatch.pkg}' is flagged as bloatware. Modern native replacement: ${bloatMatch.native}. Confirm only if strictly required.`
    };
  }

  return { decision: "allow" };
}

export function evaluatePayload(raw) {
  if (typeof raw !== "string" || !raw.trim()) {
    return {
      decision: "ask",
      reason: "Safety guard fail-closed: invalid or missing command payload"
    };
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return {
      decision: "ask",
      reason: "Safety guard fail-closed: invalid or missing command payload"
    };
  }

  const cmd = payload?.toolCall?.args?.CommandLine;
  if (typeof cmd !== "string" || !cmd.trim()) {
    return {
      decision: "ask",
      reason: "Safety guard fail-closed: invalid or missing command payload"
    };
  }

  return evaluateCommand(cmd);
}

async function main() {
  try {
    const raw = await readStdin();
    const result = evaluatePayload(raw);
    process.stdout.write(JSON.stringify(result));
  } catch {
    process.stdout.write(JSON.stringify({
      decision: "ask",
      reason: "Safety guard fail-closed: unexpected hook error"
    }));
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  main();
}
