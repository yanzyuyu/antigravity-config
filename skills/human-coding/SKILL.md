---
name: human-coding
description: >-
  Zero-comment, human-grade coding, zero-trust API security, stdlib-first dependency discipline, anti-YAGNI, and lean diff-only architecture across all languages. Trigger whenever writing, editing, or refactoring code.
---

# Human-Grade Lean Coding Standards

## 1. Security & Defensive Engineering
- Design for failure cases: null/empty inputs, boundaries, timeouts, disconnects, OOM.
- Validate & sanitize all inputs strictly (allowlists, schema checks, parameterized SQL — never string interpolation).
- Enforce object-level auth on every read/write (anti-BOLA/IDOR); never trust client-supplied IDs/roles.
- Never hardcode secrets or leak stack traces/tokens/internal paths in errors or logs; use env vars and fail fast if missing.
- Avoid shell string concatenation; use arg arrays and guard against path traversal.

## 2. Output Standard (100% Comment-Free & Zero Slop)
- Zero comments in generated/edited code (no `<!-- -->`, `/* */`, `//`, `#`, `--`, docstrings, or TODO stubs).
- Use domain-specific functional naming (no `data`, `item`, `temp`, `handleData`, `result2`).
- Zero robotic tags (`[SUCCESS]`, `[INFO]`, `[ERROR]`, `[DONE]`) or emoji spam in logs/UI; keep strings terse.
- Zero dead code, unused imports/vars, or placeholder stubs.

## 3. Ultra-Ponytail (Minimum Code, Zero Bloat)
- **Write the least code that works**: keep code flat and direct — prefer 1-line early-return guards and expressions over verbose `if`/`try-catch` pyramids or helper functions used once.
- **Before editing**: read touched code and list callers/tests/config it affects; keep scope strictly to what breaks or was requested.
- **Smallest complete change** (pick first that works):
  1. Skip features/options/config nobody asked for (name skipped parts in 1 line if relevant).
  2. Reuse existing helpers, patterns, or installed deps in the codebase.
  3. Stdlib or native platform feature first — never install a package for <15 lines.
  4. Readable one-liner if obvious at a glance; otherwise the shortest flat code that works.
- **Banned legacy deps**: `axios`/`node-fetch` -> `fetch()` + `AbortSignal.timeout()`; `uuid` -> `crypto.randomUUID()`; `lodash` trivial helpers -> `Object.groupBy`/`structuredClone`/`.at()`; `moment`/`dayjs` -> `Intl.DateTimeFormat`; `dotenv` (modern Node) -> `--env-file=.env`; heavy modal/popover/color JS libs -> `<dialog>`, Popover API, `<input type="color">`; `chalk` -> `util.styleText`.
- **Deletion beats addition**: no speculative factories, wrappers, abstractions, DTO layers, or boilerplate. Keep edits minimal and diff-only.
- **Zero unrelated edits**: when fixing or editing, never modify, refactor, or reformat unrelated lines/files (e.g., never touch UI when fixing backend) unless explicitly asked.
- **Bug fixes**: grep all callers first, fix the root cause once in shared code, keep existing validation/error handling.

## 4. Verification
- **Pre-run review**: check code and shell commands for bugs, edge cases, security flaws, and shell syntax (e.g., PowerShell 5.1 uses `;` not `&&`) before executing.
- Non-trivial new logic (branches, parsers, money/security, new scripts) gets one small test or assert check; trivial changes need none.
- Verify syntax/build/tests when possible; never claim untested code works.
- Run `/tyw-audit` on demand for deeper security scanning on web/software projects.
