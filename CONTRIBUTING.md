# Contributing

Contributions that keep this configuration lean, reliable, and safe are welcome.

## Before You Start

- **Zero dependencies** — hook scripts under `scripts/` must use Node.js built-ins (ESM) only.
- **Stay token-lean** — keep `rules/AGENTS.md` and skill frontmatter descriptions compact; every added token is paid across turns.
- **Fail closed** — `PreToolUse` safety hooks must return `{ "decision": "ask" }` on missing, malformed, or unexpected input.
- **No secrets or real configs** — never commit API keys, tokens, `.env` files, or a real `mcp_config.json` (edit `mcp_config.example.json` with placeholders only).
- **Security bugs** — do not open public issues; follow [SECURITY.md](./SECURITY.md).

## Making Changes

1. Fork the repository and create a branch from `main`.
2. Make focused, minimal edits:
   - `rules/AGENTS.md` — global protocol rules
   - `skills/<name>/SKILL.md` — curated skills (include concise YAML frontmatter)
   - `scripts/` — lifecycle hook scripts (`safety-guard.js`, `post-tool-audit.js`, `pre-invocation-guard.js`)
   - `hooks.json` — hook wiring
   - `tests/hooks.test.mjs` — tests covering hook behavior and edge cases
3. Add or update tests in `tests/hooks.test.mjs` whenever changing hooks, rules validation, or patterns.

## Local Checks

CI runs on Node.js 22 across Ubuntu and Windows. Run the same checks locally before opening a PR:

```bash
node --test tests/hooks.test.mjs
node scripts/measure-tokens.mjs
```

If you edit `rules/AGENTS.md` or add/modify skills, include the token footprint delta from `node scripts/measure-tokens.mjs` in your PR description.

## Pull Requests

- Use short, descriptive commit messages (e.g., `add curl pipe guard pattern`).
- Keep PRs scoped to a single change or related set of changes.
- Explain what changed, why, and confirm tests pass locally.
