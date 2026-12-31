# Sarah Tran Design System

Live Storybook: https://design-system-storybook-orpin.vercel.app
Test/showcase only, `noindex`, not linked from the portfolio yet.

## Workflow (approved by Sarah, 1 Jan 2027)

1. **Token file is the single source**: [`src/tokens.js`](src/tokens.js).
   Every exact colour/theme/gradient/type value lives there once.
   `src/tokens.css` CSS variables are generated from it
   (`scripts/generate-tokens-css.mjs`, runs on build/dev). Never edit
   generated CSS, never retype a hex from memory.
2. **Design System space is the visual check**: Sarah's space specimens
   are the reference look. Storybook sections are extracted exact from
   the space source (`scripts/extract-space.mjs` regenerates
   `src/space/sections.js`, `space.css`, `pageScript.js` from the live
   space client). Tokens are combined into each section, token
   name/value with each specimen, long specs in collapsed dropdowns.
   There is no separate Tokens section in the sidebar.
3. **Storybook is the showcase**: sidebar mirrors the space's 11
   sections in order (Colours, Gradients, Backgrounds, Typography,
   Patterns, Buttons, Search, Tags, Components, Animations, Spaces).
   Flat list, no folders and no All entry: each section is one
   clickable page with all its types on it (Buttons page has every
   button type, Tags page every tag type). Components is the only
   exception, with nested component pages under it. Tap the section
   name itself to open its page. No Light/Dark story entries:
   light/dark is the dark-mode toolbar
   toggle (storybook-dark-mode), colour theme is the addon-themes
   toolbar (9 themes: Purple, Green, Pink, Orange, Yellow, Blue, Red,
   Beige, White and black). Every theme works in both modes.
4. **Copyable code per component**: every Buttons and Tags type on their pages and every Components
   story has copyable plain HTML/CSS (exact space markup, token
   variables) plus when-to-use / do / don't, ready to drop into
   Sarah's HTML spaces. Websites (React, e.g. portfolio) can share
   components properly.
5. **QA**: check all 9 themes in light and dark, accessibility panel
   (addon-a11y) on every story, no contrast violations introduced.
   Exact specimens are never recoloured to pass a check without
   Sarah's say-so; known exact-specimen notes are reported plainly.

## Updating tokens

Edit `src/tokens.js`, commit and push to this repo, rebuild/redeploy
Storybook. Future token updates commit here so the file stays the
one place that changes.

## Addons

- `@storybook/addon-themes` — 9 colour themes (`data-main-theme`)
- `storybook-dark-mode` — light/dark toggle, manager + preview
  (needs Storybook ^10, hence Storybook 10.6.11)
- `@storybook/addon-designs` — Design panel; add a Figma link per
  story with `parameters: { design: { type: 'figma', url: '…' } }`
- `@storybook/addon-a11y` — accessibility checks on all stories

## Run

```sh
npm install
npm run storybook        # dev, port 6006
npm run build-storybook  # static build
npx vercel deploy --prod --yes
node scripts/extract-space.mjs  # re-extract exact space specimens
```
