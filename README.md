<div align="center">

<img src="./banner.svg" alt="antigravity-config" width="100%" />

<br />

[![Release](https://img.shields.io/badge/release-v1.0.0-1f6feb?style=flat-square)](https://github.com/yanzyuyu/antigravity-config/releases/tag/v1.0.0)
[![Rules](https://img.shields.io/badge/rules-AGENTS.md-58a6ff?style=flat-square)](./rules/AGENTS.md)
[![Skills](https://img.shields.io/badge/skills-32%20curated-3fb950?style=flat-square)](#skill-catalog)
[![Overhead](https://img.shields.io/badge/static%20overhead-~88%25%20lower-d29922?style=flat-square)](#measured-impact)
[![Secrets](https://img.shields.io/badge/secrets-excluded-238636?style=flat-square)](#security--exclusions)
[![License](https://img.shields.io/badge/license-MIT-8b949e?style=flat-square)](./LICENSE)

<p><strong>Lean, zero-trust, token-efficient configuration for Google Antigravity.</strong></p>

[Why This Setup](#why-this-setup-matters) · [Architecture](#architecture) · [Core Rules](#core-rules) · [Skills](#skill-catalog) · [Setup](#quickstart)

</div>

---

## Why This Setup Matters

Default AI coding configs degrade quickly in daily use: bloated rule files burn quota on every turn, verbose replies flood chat history, speculative abstractions inflate diffs, and yes-man behavior executes flawed requests blindly.

This repository keeps Antigravity fast, sharp, and production-safe:

| Problem | How This Config Solves It |
| --- | --- |
| **Token budget overflow** | Compresses global rules to English (`rules/AGENTS.md`) and switches heavy UI/audit skills to manual on-demand loading. |
| **Bloated, over-engineered code** | Enforces `skills/human-coding` — stdlib-first, anti-YAGNI, flat minimal diffs, zero comments, and banned legacy packages. |
| **Verbose chat output** | Hard-limits replies to ~1 sentence (~15 words) unless detail is asked, never re-pastes code already written to files. |
| **Accidental cross-layer edits** | Explicit zero-unrelated-edits guardrail (e.g., never touch UI while fixing backend code). |
| **Blind agreement (sycophancy)** | Anti-sycophancy rule pushes back in 1 sentence on flawed, insecure, or over-engineered requests before executing. |
| **Wasted failed runs** | Pre-run review checks syntax, edge cases, security boundaries, and shell compatibility (e.g., PowerShell 5.1 `;` vs bash `&&`). |
| **Leaked credentials** | Excludes `config.json`, live `mcp_config.json`, tokens, and databases via `.gitignore`; ships `mcp_config.example.json` only. |

---

## Measured Impact

| Metric | Before | After |
| --- | --- | --- |
| Static customization overhead (rules + skills) | ~80,000 tokens | ~9,000 tokens (~88% reduction) |
| Core coding skill (`human-coding` + `anti-overengineering`) | ~31 KB (2 files) | ~3.2 KB (1 merged file) |
| Global rules (`AGENTS.md`, English-compressed) | ~2,173 tokens (duplicate + 69 KB legacy rules) | ~1,100 tokens (single source of truth) |
| Output tokens per routine reply | Multi-paragraph + repeated code | 1 sentence (~50–80% fewer output tokens) |
| Pre-invocation hook injection | Multi-step reminder | Single English line |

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
  C --> E["Minimal, Verified File Edits"]
  E --> S["1-Sentence Response"]
```

### Repository Layout

```text
.
├── banner.svg                Vector dark-mode repository header
├── hooks.json                PreInvocation, PreToolUse, and PostToolUse hook config
├── mcp_config.example.json   Sanitized MCP server template (zero credentials)
├── rules/
│   └── AGENTS.md             Global engineering, conciseness, tool-use, and anti-sycophancy rules
├── scripts/
│   ├── pre-invocation-guard.js
│   ├── safety-guard.js
│   └── post-tool-audit.js
├── skills/                   32 curated SKILL.md modules (core loaded only when relevant)
├── .gitattributes            Cross-platform LF/CRLF hygiene
├── .gitignore                Blocks secrets, local state, and runtime files
├── LICENSE                   MIT License
└── README.md
```

---

## Core Rules

Everything lives in [`rules/AGENTS.md`](./rules/AGENTS.md) as a single English-compressed source of truth:

1. **Skill Pre-Activation:** Reads only the matching `SKILL.md` for the task domain; UI and deep audit skills stay manual/on-demand.
2. **Modern Stack & Banned Legacy:** Bans `axios`/`node-fetch` (use `fetch()` + `AbortSignal.timeout()`), `uuid` (use `crypto.randomUUID()`), `useEffect` data fetching, `forwardRef`, legacy `tailwind.config.js`, and heavy JS modal libs.
3. **Strict Anti-Slop:** 100% comment-free code, no robotic log tags (`[SUCCESS]`, `[INFO]`), no floating pill badges, domain-adaptive radius, OKLCH color tokens.
4. **Ultra-Concise Response Mode:** Always replies in the user's language, 1 short sentence (~15 words) by default, never dumps full logs or re-pastes written code, and sends 1 short action line while waiting on background tasks.
5. **Lean Tool Use:** Skips `search_web` for well-known facts, limits shell output with quiet flags (`-q`, `--short`, `Select-Object -First`), skips `browser` subagent unless visual proof is required, and delegates noisy multi-file exploration to `research`.
6. **Anti-Sycophancy:** Pushes back bluntly in 1 sentence when a request is flawed, insecure, or over-engineered, offering a better alternative before proceeding.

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
- Keep `rules/AGENTS.md` lean; avoid duplicating skill rules directly inside `AGENTS.md`.
- Sync local edits back to this repository periodically so both stay aligned.

## License

[MIT](./LICENSE) — Copyright (c) 2026 M. Harun Ar Royyan.
