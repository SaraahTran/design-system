# Component code (exact from the Design System space)

Every Code dropdown in Sarah's Design System space, published
here so a builder can copy a component verbatim instead of
rebuilding it from specs (approved by Sarah, 1 Jan 2027).

- One folder per component, grouped by section:
  `src/component-code/<section>/<component>/`
- `code.txt` is the exact Code dropdown text (Tokens / HTML /
  CSS / JS as shown in the space, with Copy).
- The same code split for direct use: `<component>.html`,
  `<component>.css`, `<component>.js` (only the parts that
  component has), plus `tokens.css` where the dropdown carries
  token definitions (Typography, Dropdown motion,
  Select Dropdown motion/radius, Gradient/Solid Outline
  and Squarish radius, Header Circle Icons radius/press).
- `manifest.json` indexes every component: section, title,
  path and files. 137 components across 16 sections at this
  sync (2 Jan 2027).

Tokens live in [`../tokens.js`](../tokens.js) (single source;
`../tokens.css` is generated from it). Typography is one token
per style with both sizes on the same token: Web size, and the
Mobile size below 900px (`--type-h1` 33px/48px Web,
33px/40px Mobile, matching the Design System header, and
so on). `tokens.css` also carries the radius tokens
(`--radius-pill` 999px, `--radius-squarish` 12px,
`--radius-squarish-container` 16px) and the dropdown motion
tokens (`--motion-dropdown-duration` 300ms,
`--motion-dropdown-easing` cubic-bezier(.22,1,.36,1)).
Component CSS sizes text with
`var(--type-...)`, never hard-coded sizes, so include
`tokens.css` (or the token definitions from the Typography
dropdowns) alongside any component CSS you copy.

Re-sync after space changes:
`python3 scripts/extract-component-code.py` regenerates this
folder from the space source (pageMarkup.ts / theme.css /
pageScript.ts), replicating the Code dropdown generation.
