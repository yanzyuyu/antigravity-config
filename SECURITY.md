# Security Policy

## Supported Versions

Security fixes are applied only to the latest commit on `main`.

| Version | Supported |
| :--- | :--- |
| `main` (latest) | Yes |
| Older commits / tags | No |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report privately via [GitHub Security Advisories](https://github.com/yanzyuyu/antigravity-config/security/advisories/new) with:

- Affected file(s) and line(s) (e.g., `scripts/safety-guard.js`, `scripts/post-tool-audit.js`, `rules/AGENTS.md`, or a specific skill)
- Reproduction steps or payload demonstrating the bypass / leak / flaw
- Impact assessment and suggested fix, if any

You can expect an initial response as soon as the report is reviewed.

## Scope & Built-in Guardrails

In scope for this repository:

- **`scripts/safety-guard.js`** (`PreToolUse` on `run_command`) — prompts (`decision: "ask"`) on destructive shell/git/SQL/Windows commands, remote script piping (`curl|sh`, `irm|iex`), secret exfiltration patterns, and flagged bloat package installs. Fails closed (`ask`) on missing, invalid, or unexpected payloads.
- **`scripts/post-tool-audit.js`** (`PostToolUse` on file writes/edits) — warns on stderr when `.env` is modified, invalid JSON is written, or common secret patterns (AWS keys, GitHub tokens, OpenAI/Stripe keys, Google API keys, private key headers) appear in files up to 1 MB.
- **`hooks.json` & `mcp_config.example.json`** — hook wiring and example MCP configuration (must never contain real tokens or credentials).
- **`rules/` & `skills/`** — prompt-injection resistance, secret hygiene, and safe coding instructions.

## Known Limitations

- Guardrail hooks rely on heuristic regex matching and are **defense-in-depth**, not a sandbox or hard security boundary. Obfuscated shell commands, indirection, or binaries outside the matched patterns can bypass them.
- `post-tool-audit.js` only emits warnings after a write/edit occurs and skips files larger than 1 MB.
- This config runs locally with your user account's permissions; always review `hooks.json`, `scripts/`, and copied skills before installing into `~/.gemini/config/`.

## Best Practices for Users

- Copy `mcp_config.example.json` to your local config and keep real API keys out of git.
- Never commit `.env` files, private keys, or personal tokens.
- Keep git pre-commit / secret scanning enabled when contributing back to this repository.
