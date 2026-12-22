---
name: html-control-kit
description: >-
  Complete zero-default HTML/CSS control kit for styling every native browser element (select popups, scrollbars, checkboxes, radios, toggles, range sliders, inputs, autofill, date/color/file pickers, dialogs, details, progress, meter, tables, links, lists, media, tooltips, focus rings, selection, and states) using OKLCH design tokens without heavy JS libraries.
---

# HTML Control Kit (Zero Browser-Default Chrome)

Whenever building or editing HTML/CSS/UI, do NOT leave native elements with raw OS/browser-default appearance. Style every element using the active 60-30-10 `oklch()` / `light-dark()` tokens and domain-adaptive border-radius. Zero comments in generated code.

## 1. Root, Resets & Global Micro-Defaults
- `:root`: `color-scheme: light dark; accent-color: var(--accent-10);`
- `button`: `appearance: none; font: inherit; color: inherit; background: transparent; border: 0; cursor: pointer;` plus clear `:hover`, `:active`, `:disabled`, and `:focus-visible`.
- `input, select, textarea`: `font: inherit; color: inherit; caret-color: var(--accent-10);`
- `img, picture, svg, video, canvas`: `display: block; max-width: 100%;`
- `iframe`: `border: 0; border-radius: var(--radius);`
- `fieldset`: `border: 0; margin: 0; padding: 0; min-width: 0;` and styled `legend`.
- `hr`: `border: 0; border-top: 1px solid var(--border-30);`
- `address`: `font-style: normal;`

## 2. Dropdowns, `<select>`, `<optgroup>` & `<datalist>`
- Modern Chromium native `<select>`: apply `appearance: base-select;` on both `select` and `::picker(select)` to style surface (`--card-30`), `1px` border (`--border-30`), ambient shadow, radius, `::picker-icon`, `optgroup`, `option:hover`, `option:checked`, and `::checkmark`.
- Cross-browser guarantee (Firefox/Safari without `base-select`): build a custom button + `popover` listbox (`role="listbox"`, `role="option"`, `aria-selected`, keyboard `ArrowUp`/`ArrowDown`/`Enter`/`Escape`) synced to a hidden input so the open popup never renders as a raw white OS menu.
- `<datalist>`: replace with a custom accessible combobox (`role="combobox"` + `role="listbox"`) when strict theme parity is required.

## 3. Scrollbars & Scroll Physics
- Standard: `scrollbar-width: thin; scrollbar-color: var(--border-30) transparent; scrollbar-gutter: stable;`
- WebKit: style `::-webkit-scrollbar` (`6px–8px`), `::-webkit-scrollbar-track` (transparent), `::-webkit-scrollbar-thumb` (rounded `--border-30`, stronger on `:hover`), `::-webkit-scrollbar-corner` (transparent).
- Apply consistently to the page root, inner scroll panes, tables, `<textarea>`, and dropdown menus.
- Add `overscroll-behavior: contain;` on scrollable modals, drawers, and panes.

## 4. Checkboxes, Radios & Toggle Switches
- `appearance: none;` with `1px` border, domain-adaptive radius (small square for checkbox, `50%` for radio, rounded track for switch).
- Render checked glyph with crisp inline SVG checkmark or scaled inner dot.
- Provide smooth transitions and clear `:hover`, `:active`, `:disabled`, and `:focus-visible` states.

## 5. Range Sliders (`<input type="range">`)
- `appearance: none; background: transparent;`
- Style both `::-webkit-slider-runnable-track` / `::-webkit-slider-thumb` and `::-moz-range-track` / `::-moz-range-thumb` with domain tokens, subtle shadow, and `:focus-visible` ring.

## 6. Text, Search, Number, Password & Autofill
- Style `::placeholder` with `--muted-30`.
- Override `:-webkit-autofill` via `box-shadow: 0 0 0 1000px var(--surface-30) inset; -webkit-text-fill-color: var(--text-30);`.
- Hide/replace raw OS chrome: `::-webkit-inner-spin-button`, `::-webkit-outer-spin-button`, `::-webkit-search-cancel-button`, `::-ms-reveal`, `::-ms-clear`, `::-webkit-credentials-auto-fill-button`.
- `<textarea>`: `resize: vertical;` (or `none`) and style `::-webkit-resizer`.

## 7. Date, Time, Color & File Inputs
- Style `::file-selector-button`, `::-webkit-calendar-picker-indicator`, `::color-swatch-wrapper`, and `::color-swatch`.
- When native calendar/time/color popups clash with the app theme, build a lightweight custom `popover` picker synced to the input value.
- Browser boundary: the OS File Explorer/Finder chooser dialog opened by `<input type="file">` cannot be styled by CSS for security; style its trigger button and selected-file preview cleanly.

## 8. Validation Bubbles, Dialogs & Popovers
- Never use `window.alert()`, `window.confirm()`, or `window.prompt()` — use styled native `<dialog>` + `::backdrop` or inline toasts.
- Replace raw HTML5 validation bubbles by setting `novalidate` on `<form>` and rendering inline error messages linked via `aria-describedby` with `:user-invalid` / `:user-valid`.
- Prefer native `popover` styled tooltips over raw unstyled `title=""` OS tooltip boxes for interactive controls.

## 9. `<details>`, `<progress>` & `<meter>`
- `<details>` / `<summary>`: strip default marker (`summary::marker { content: ""; } summary::-webkit-details-marker { display: none; }`) and render a crisp inline SVG chevron rotated on `[open]`.
- `<progress>` & `<meter>`: reset `appearance: none;` and style bar + value via `::-webkit-progress-bar`, `::-webkit-progress-value`, `::-moz-progress-bar` (and meter equivalents).

## 10. Tables, Links, Lists & Typography Semantics
- `<table>`: `border-collapse: collapse`, hairline horizontal dividers only, `font-variant-numeric: tabular-nums` on numbers, sticky `<thead>`, subtle row hover, responsive overflow wrapper, styled `<caption>`, and empty-state row.
- Links & lists: override raw blue/purple `a` / `a:visited` defaults with theme tokens and crisp `text-underline-offset`; style `ul`/`ol`/`::marker` and `dl`/`dt`/`dd` spacing intentionally.
- Semantics: style `<blockquote>`, `<abbr>`, `<kbd>`, `<code>`/`<pre>`, `<mark>`, `<del>`/`<ins>`, `<output>`, `<samp>`, `<var>`, `<sup>`/`<sub>`; apply `text-wrap: balance` on headings and `text-wrap: pretty` on body copy (`max-width: 65ch`).

## 11. Media, Selection, Focus & UI States
- `<figure>` / `<figcaption>` with clean caption spacing; `<img>` with `object-fit` and soft fallback background; wrap `<audio>` / `<video>` with custom controls when browser players clash with the theme.
- Style `::selection` with `--accent-10` alpha tint, `:target` and `::target-text` highlights, and `::spelling-error` / `::grammar-error` subtly.
- Replace raw OS focus outlines with `:focus-visible { outline: 2px solid var(--accent-10); outline-offset: 2px; }` — never drop focus without a visible replacement.
- Explicitly design `:disabled`, `[readonly]`, empty states, loading skeletons, and toast notifications.
