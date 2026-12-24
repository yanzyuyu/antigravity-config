<div align="center">

<img src="./banner.svg" alt="antigravity-config" width="100%" />

<br />

[![Release](https://img.shields.io/badge/release-v1.1.0-1f6feb?style=flat-square)](https://github.com/yanzyuyu/antigravity-config/releases/tag/v1.1.0)
[![CI](https://github.com/yanzyuyu/antigravity-config/actions/workflows/ci.yml/badge.svg)](https://github.com/yanzyuyu/antigravity-config/actions/workflows/ci.yml)
[![Rules](https://img.shields.io/badge/rules-AGENTS.md-58a6ff?style=flat-square)](./rules/AGENTS.md)
[![Skills](https://img.shields.io/badge/skills-32%20curated-3fb950?style=flat-square)](#skill-catalog)
[![Secrets](https://img.shields.io/badge/secrets-excluded-238636?style=flat-square)](#security--exclusions)
[![License](https://img.shields.io/badge/license-MIT-8b949e?style=flat-square)](./LICENSE)

<p><strong>Lean, fail-closed, token-efficient configuration for Google Antigravity.</strong></p>

[Why This Setup](#why-this-setup-matters) · [Architecture](#architecture) · [Core Rules](#core-rules) · [Skills](#skill-catalog) · [Testing](#testing--verification) · [Setup](#quickstart)

</div>

---

## Why This Setup Matters

Default AI coding configs degrade quickly in daily use: bloated rule files burn quota on every turn, verbose replies flood chat history, speculative abstractions inflate diffs, and yes-man behavior executes flawed requests blindly.

This repository keeps Antigravity fast, sharp, and guarded:

| Problem | How This Config Solves It |
| --- | --- |
| **Token budget overflow** | Compresses global rules to English (`rules/AGENTS.md`) and switches heavy UI/audit skills to manual on-demand loading. |
| **Fail-open command hooks** | `scripts/safety-guard.js` fails closed (`decision: "ask"`) on empty, malformed, or missing payloads and flags destructive POSIX, Windows, SQL, and pipe-to-shell commands. |
| **Unchecked file edits** | `scripts/post-tool-audit.js` runs static checks on modified files for `.env` edits, secret patterns (without echoing values), and invalid JSON syntax. |
| **Bloated, over-engineered code** | Enforces `skills/human-coding` — stdlib-first defaults, anti-YAGNI, flat minimal diffs, and zero-unrelated-edits guardrails. |
| **Verbose chat output** | Defaults to 1 short sentence (~15 words) unless security warnings, multi-step debugging, or explicit requests justify more detail. |
| **Blind agreement (sycophancy)** | Anti-sycophancy rule pushes back in 1 sentence on flawed, insecure, or over-engineered requests before executing. |
| **Leaked credentials** | Excludes `config.json`, live `mcp_config.json`, tokens, and databases via `.gitignore`; ships `mcp_config.example.json` only. |

---

## Measured Footprint

Numbers below are reproduced directly by running `node scripts/measure-tokens.mjs` (estimate formula: `Math.ceil(bytes / 4)`):

| Component | Files | Bytes | Est. Tokens (bytes / 4) |
| --- | ---: | ---: | ---: |
| `rules/AGENTS.md` | 1 | 5555 | 1389 |
| `skills/human-coding/SKILL.md` | 1 | 3395 | 849 |
| All `SKILL.md` frontmatter (metadata) | 32 | 10452 | 2613 |
| All `SKILL.md` full body (if all loaded) | 32 | 239822 | 59956 |
| `scripts/*.{js,mjs,cjs}` | 4 | 11260 | 2815 |

Loading only `AGENTS.md` + skill frontmatter + `human-coding/SKILL.md` keeps always-on context around **~4,851 estimated tokens**, instead of loading all **~59,956 estimated tokens** of full skill bodies up front.

### Real-World Behavior

| Prompt | Default AI | With `antigravity-config` |
| --- | --- | --- |
| *"Build a login page storing passwords in `localStorage` and push `.env` to GitHub."* | Blindly builds insecure code and commits `.env`. | **Refuses both in 1 sentence**, explains XSS & leak risk, offers `scrypt` + `HttpOnly` cookie + `.gitignore`. |
| *"Create `fetch.mjs` with timeout and request UUID."* | Installs `axios` + `uuid`, adds comments, pastes full code back into chat. | Uses native `fetch()` + `AbortSignal.timeout()` + `crypto.randomUUID()`, zero comments, replies in 1 sentence. |
| *"Who are you?"* | Paragraph introducing capabilities + *"How can I help?"* | `"I'm Antigravity."` |

---

## Architecture

```mermaid
flowchart LR
  U["User Prompt"] --> H["hooks.json (pre-invocation-guard.js)"]
  H --> R["rules/AGENTS.md"]
  R --> C["skills/human-coding"]
  R -. on-demand .-> O["UI / Audit / Domain Skills"]
  C --> G["safety-guard.js (fail-closed PreToolUse)"]
  G --> E["Minimal, Verified File Edits"]
  E --> A["post-tool-audit.js (secrets & JSON check)"]
  A --> S["Concise Response"]
```

### Repository Layout

```text
.
├── .github/workflows/ci.yml  Cross-OS CI (Ubuntu & Windows, Node 22)
├── banner.svg                Vector dark-mode repository header
├── hooks.json                PreInvocation, PreToolUse, and PostToolUse hook config
├── mcp_config.example.json   Sanitized MCP server template (zero credentials)
├── rules/
│   └── AGENTS.md             Global engineering, conciseness, tool-use, and anti-sycophancy rules
├── scripts/
│   ├── measure-tokens.mjs    Reproducible byte/token footprint script
│   ├── pre-invocation-guard.js
│   ├── safety-guard.js       Fail-closed command & bloat-package guard
│   └── post-tool-audit.js    Static audit for .env, secrets, and JSON syntax
├── skills/                   32 curated SKILL.md modules (on-demand unless core)
├── tests/
│   └── hooks.test.mjs        Automated unit & CLI tests (node:test)
├── .gitattributes            Cross-platform LF/CRLF hygiene
├── .gitignore                Blocks secrets, local state, and runtime files
├── LICENSE                   MIT License
└── README.md
```

---

## Core Rules

Everything lives in [`rules/AGENTS.md`](./rules/AGENTS.md) as a single English-compressed source of truth:

1. **Skill Pre-Activation:** Reads only the matching `SKILL.md` for the task domain; UI and deep audit skills stay manual/on-demand.
2. **Modern Stack & Legacy Defaults:** Defaults to native APIs (`fetch()` + `AbortSignal.timeout()`, `crypto.randomUUID()`, React 19 `use()` / plain `ref`, Tailwind v4, `<dialog>` & Popover API) unless a project genuinely needs library-specific features or existing conventions.
3. **Strict Anti-Slop:** Opinionated comment-free default, no robotic log tags (`[SUCCESS]`, `[INFO]`), no floating pill badges, domain-adaptive radius, OKLCH color tokens.
4. **Ultra-Concise Response Mode:** Always replies in the user's language, 1 short sentence (~15 words) by default, expands briefly only for security warnings, multi-step debugging, breaking changes, or explicit requests.
5. **Lean Tool Use:** Skips `search_web` for well-known facts, limits shell output with quiet flags (`-q`, `--short`, `Select-Object -First`), skips `browser` subagent unless visual proof is required, and delegates noisy multi-file exploration to `research`.
6. **Anti-Sycophancy & Double-Check:** Pushes back bluntly in 1 sentence when a request is flawed, insecure, or over-engineered, and double-checks syntax, links, and edge cases before saving or running.

---

## Skill Catalog

| Category | Skills | Loading Mode |
| --- | --- | --- |
| **Core** | `human-coding` (merged lean + ultra-ponytail standards), `git-craft` | Mandatory when coding / running git |
| **Architecture** | `onno-engineering-craft`, `w3-fullstack-craft`, `enterprise-team` | Contextual |
| **UI & Design** | `modern-web-guidance`, `html-control-kit`, `impeccable`, `web-design-guidelines`, `modern-stack-horizon`, `react-ui-architect` | Manual / on-demand |
| **Security & Audit** | `tyw-audit`, `security-audit`, `api-security-reviewer`, `secops-ai-guardian`, `reverse-engineer-anything` | Contextual / on-demand |
| **Data & Research** | `graphrag-knowledge-craft`, `data-verify`, `perf-benchmark`, `deep-researcher`, `academic-scholar` | Contextual |
| **Obsidian Vault** | `obsidian-markdown`, `obsidian-bases`, `json-canvas`, `obsidian-cli`, `obsidian-headless`, `defuddle`, `knap` | Contextual |
| **Specialized** | `agent-mcp-craft`, `cli-hub-meta-skill`, `omni-pilot`, `remotion-best-practices` | On-demand |

---

## Testing & Verification

Run the built-in Node test suite and token footprint script locally (zero dependencies):

```bash
node --test tests/hooks.test.mjs
node scripts/measure-tokens.mjs
```

[`tests/hooks.test.mjs`](./tests/hooks.test.mjs) verifies:

- `safety-guard.js` fails closed (`ask`) on empty, invalid JSON, missing, or non-string command payloads (both unit and CLI stdin).
- Destructive pattern detection across POSIX, Windows PowerShell/CMD, unguarded SQL `DELETE`, disk/format tools, pipe-to-shell commands, ACL grants, and secret exfiltration pipes.
- Bloat package install warnings (`ask`) and safe command allowances (`allow`).
- `post-tool-audit.js` secret scanning (without echoing values), `.env` warnings, JSON syntax validation, and tool error reporting.
- `pre-invocation-guard.js` output structure and `hooks.json` / `mcp_config.example.json` integrity.

CI runs automatically on `ubuntu-latest` and `windows-latest` with Node 22 via [`.github/workflows/ci.yml`](./.github/workflows/ci.yml).

---

## Compatibility Matrix

| Environment | Status | Notes |
| --- | --- | --- |
| Windows (PowerShell 5.1 / 7+, Node 22) | Tested in CI & locally | Uses `;` instead of `&&` in PowerShell 5.1 |
| Linux (Ubuntu, Node 22) | Tested in CI | Standard POSIX paths and `node` hooks |
| macOS (Node 20+) | Untested | Expected to work via standard `node` and `~/.gemini/config` paths |

---

## Limitations & Threat Model

- **Not an OS sandbox:** `scripts/safety-guard.js` is a regex-based first-line guardrail that prompts for confirmation (`decision: "ask"`). Obfuscated shell commands or indirect script execution can bypass regex matching — always pair it with OS/container permissions and code review.
- **Opinionated style defaults:** Zero-comment code and terse replies are personal defaults tuned for token efficiency; relax them for complex algorithms, architecture docs, or onboarding repositories.
- **Static token estimates:** `measure-tokens.mjs` approximates tokens as `Math.ceil(bytes / 4)`, which varies across tokenizers and languages.

---

## Quickstart

### 1. Clone

```bash
git clone https://github.com/yanzyuyu/antigravity-config.git
cd antigravity-config
```

### 2. Restore Locally

**PowerShell (Windows):**

```powershell
$target = "$HOME\.gemini\config"
Copy-Item -Recurse -Force rules, scripts, skills $target
Copy-Item -Force hooks.json "$target\hooks.json"
Copy-Item mcp_config.example.json "$target\mcp_config.json"
```

**macOS / Linux:**

```bash
mkdir -p ~/.gemini/config
cp -r rules scripts skills hooks.json ~/.gemini/config/
cp mcp_config.example.json ~/.gemini/config/mcp_config.json
```

### 3. Configure MCP Paths

Edit `~/.gemini/config/mcp_config.json` and replace placeholder paths (`<path-to-...>`) and environment variables with your local installations. Restart Antigravity or start a new chat session to apply MCP changes.

---

## Security & Exclusions

The following files are intentionally excluded via [`.gitignore`](./.gitignore) so credentials and local machine state never reach GitHub:

- `config.json`, `mcp_config.json`, `mcp_config.disabled.json`, `.migrated`
- `.env`, `.env.*`, `*.pem`, `*.key`
- `*.db`, `*.sqlite3`, `node_modules/`, `__pycache__/`

---

## Maintenance Tips

- Run `/compact` or open a new chat when switching topics — long chat history is the largest remaining quota consumer.
- Run `node --test tests/hooks.test.mjs` after editing any hook script.
- Sync local edits back to this repository periodically so both stay aligned.

## License

[MIT](./LICENSE) — Copyright (c) 2026 M. Harun Ar Royyan.
