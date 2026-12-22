---
name: modern-web-guidance
description: >-
  Human-grade modern web architecture & UI/UX guidance. Enforces zero-slop design, native HTML/CSS/JS capabilities, soft drop shadow depth over heavy strokes (stroke max 1px), domain-adaptive border-radius, context-aware typography, and zero-comment code.
---

# Modern Web Guidance (Zero-Slop Native Web)

## 1. Visual Depth, Geometry & Color
- **Shadow > Stroke**: Use soft ambient drop shadows (`shadow-sm`, `shadow`, `shadow-md`; elevate on hover) instead of heavy boxes.
- **Border max `1px`**: Never use `border-2`/`border-4`. Use low-contrast hairline borders only when needed.
- **Domain-Adaptive Radius**:
  - Consumer / EdTech / Wellness: `12px–16px` (`rounded-xl` / `rounded-2xl`)
  - Modern SaaS / Fintech / Dashboards: `8px–12px` (`rounded-md` / `rounded-lg`)
  - Editorial / Heritage: `4px–6px` (`rounded-sm`) or `0`
  - DevTools / Terminal / Trading: `0–3px` (`rounded-none` / `rounded-xs`)
- **Concentric Radius**: `R_inner = R_outer - Padding`. Never put `rounded-full` on large cards/modals.
- **60-30-10 Native OKLCH (`light-dark()`)**:
  - 60% Canvas (`--bg-60`): `light-dark(oklch(0.975 0.008 H), oklch(0.12 0.012 H))`, `C <= 0.015`.
  - 30% Structural (`--card-30`, `--surface-30`, `--border-30`, `--text-30`, `--muted-30`, `--shadow-30` with `oklch(... / alpha)`).
  - 10% Accent (`--accent-10`): primary CTAs, critical status, or progress indicators only.
  - **Banned**: raw hex `#...`, `rgb()`/`rgba()` in new tokens, neon (`C > 0.22`), glowing shadows.

## 2. Anti-AI Design Slop
- **No Floating Pill Badges**: Never put a colored `rounded-full` capsule/dot above headings. Start with `<h1>` or an unboxed uppercase editorial kicker (`text-xs uppercase tracking-[0.2em]`).
- **Inline Vector SVGs Only**: Zero emojis in buttons/headers and zero runtime icon scripts (`data-lucide`). Use crisp inline `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">`.
- **Context-Aware Typography**: Match domain instead of blindly defaulting to `Inter` (Editorial: `Playfair Display`/`Instrument Serif`/`Fraunces` + `Lora`/`Source Serif 4`; SaaS/Dev: `Plus Jakarta Sans`/`Cabinet Grotesk`/`Satoshi` + `DM Sans` + `JetBrains Mono`; Studio: `Bricolage Grotesque`/`Syne` + `Outfit`).
- **Zero-Comment Markup**: No HTML/CSS comments; rely on semantic tags (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`).

## 3. Native Web Platform & CWV
- Use native `<dialog>` and Popover API instead of heavy modal/overlay JS libraries.
- Use CSS Grid / asymmetric Bento layouts, `:has()` for parent states, `@container` queries, and `:user-valid` / `:user-invalid` for forms.
- CWV: `fetchpriority="high"` (no `loading="lazy"`) on above-the-fold LCP images; `content-visibility: auto; contain-intrinsic-size: 1px 500px;` on long offscreen sections; `document.startViewTransition` where fitting.

## 4. Zero Browser-Default Chrome
Load and follow `~/.gemini/config/skills/html-control-kit/SKILL.md` so every native control (`<select>`, scrollbars, checkboxes, radios, toggles, range sliders, inputs, autofill, date/color/file pickers, `<dialog>`, `<details>`, `<progress>`, tables, links, tooltips, `:focus-visible`, `::selection`) is styled with active tokens.
