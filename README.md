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

## Audit fix (1 Jan 2027)

One Weather only (Dashboard box look, Melbourne header/tabs/curve/day
squares, one consistent week scale so each day square visibly changes
the graph; specimen week data, not live). Widget tag removed from
Tags and tokens. Header matches the space (H1, GitHub tokens link,
theme squares, background picker, nav pills). Cards specimens full
width. Carousels swipe/drag/scroll/keys plus prev/next. Search and
text inputs have no focus outline/box-shadow/border ring, and touch
search text is 16px scaled to the exact 13px specimen size so pressing
search does not zoom the page. Viewport toolbar presets: Mobile,
Tablet, Tablet landscape, Desktop.

Exact from source: colours/gradients/backgrounds/typography tokens,
Buttons, Search (placeholder/clear #5F6566), Sale/Status/Info/Filter
tags, Event list, Dropdown, Tabs, Calendar, Material specimens to
published Material specs, Journal mood faces (Dashboard SVG), Rating
stars (Travel SVG), day slider (Travel CSS), Glass Card, Gradient
Border Card, Rectangle/Rounded Menus, Weather header/curve/day-square
values (Melbourne) in the Dashboard frame.

Cannot be byte-exact here, plainly: Skills Library React Bits/Bencho/
Mewo/Portfolio/Memories/Restaurants/Travel mini tiles (Carousels, Card
versions, Background/Text animations, compare slider), Travel globe
(canvas dotted globe), stamp/trip/flight/daily-log photo specimens
(sample content, no real photos), Material values Material does not
publish in text specs (scroll field row height, bottom sheet corner/
handle size, snackbar padding, removed), dark heading tints beyond
purple, card shadow token and spacing scale (not specified in the
specimens, not invented), Weather specimen week data and derived
precipitation/wind hours.

Storybook chrome differences that remain: Storybook sidebar and top
toolbar (viewport, theme, dark mode, a11y/designs panels) sit around
the preview, docs pages add copyable snippet blocks under Buttons/
Tags, Components are nested stories, and the space moon/sun toggle is
the Storybook dark-mode toolbar instead of the floating space toggle.

## Audit fix continued (1 Jan 2027)

- Header links in the space and Storybook: Storybook, GitHub tokens, GitHub repo, all labelled.
- Sticky Note added to Cards full width, exact final portfolio cascade: blue #BBC8FC live fill, grey #D8DBE0 NAB variant. Earlier pastel, orange and peach layers in the portfolio stylesheet are superseded overrides and do not render, so they are not shown as variants.
- Browser variants inventoried from the portfolio and added to Cards full width: Browser Window (Better Connected, telstra.com.au/connected, manual scroll inside, auto-scroll after a 2 second top hold, pause on hover or touch, reload restarts; the portfolio stylesheet currently overrides auto-scroll off), Browser Tab Fan, Browser Tab Card and Browser Frame. The campaign composite reuses Browser Window beside a phone frame, and the old browser bar/tab styles are unused, so neither is a separate variant. Page and window bodies are specimen content, not screenshots.
- Polaroid Carousel in Components Carousels, exact Memories stacked pile poses and dots, placeholder gradient photos. Not in Cards.
- Background Animations and Text Animations are separate sections in the space and separate pages in Storybook.
- Every component has a collapsed Code dropdown with no arrow and a Copy button on the right of its header; tapping Copy does not expand it. Code is constrained to the card width and wraps inside. HTML is the live specimen markup, CSS is the exact matched rules from the page stylesheet, JS is the exact behaviour block from the page script where the component has one.
- Spec/details dropdowns removed entirely. Token labels stay.
- Cannot be exact, plainly: Skills Library and Travel mini tiles, Travel globe, photo specimens with sample content, Material values not published in text specs, dark heading tints beyond purple, card shadow token, spacing scale, Weather specimen week data, browser page content, Polaroid photos and tape image.
- Remaining Storybook chrome differences: sidebar, top toolbar, viewport/theme/dark-mode/a11y/designs controls, docs snippet blocks under Buttons and Tags, nested Components stories, and the dark-mode toolbar instead of the space floating toggle.

## Audit fix latest (1 Jan 2027)

- Section filter in the space: nav pills switch one section at a time,
  the selected section is remembered per person server-side, pill
  switches push hash history so swipe-back walks back through sections
  and out of the space. Animations run only in the visible section and
  on screen; hidden sections pause.
- Weather is one specimen, in Components. An extra closing div before
  the Weather card implicitly closed the Components section, so Weather
  showed under every pill (Colours, Text Animations); fixed and
  probe-verified. Day squares change the graph on one consistent scale:
  Fri 1 Jan 27 Sunny 0%, Sat 2 Jan 24, Sun 3 Jan 21 showers 60%,
  Mon 4 Jan 20, Tue 5 Jan 28 clear 31 high, Wed 6 Jan 26,
  Thu 7 Jan 19 rain 80% 21 high, Fri 8 Jan 25.
- Date Picker is the full Dashboard Select date sheet centred in its
  own card, no calendar behind it, separate code dropdown. Calendar
  keeps its exact Dashboard behaviour including its own picker sheet.
- Flip Card in Cards, tap flips front to boarding pass and back, exact
  Travel flip values; front photo is a gradient, passenger and flight
  data are generic.
- Rating stars are the Restaurants ten-star control: half stars, tap
  cycle full to half to clear, peek lift and commit pop, value beside
  the stars.
- Text Animations labels sit above their specimens. Underline
  Highlight uses the exact Skills Library Monospace values and the
  sentence "This underline can be highlighted" with "highlighted"
  underlined; typing text is "I am typing". Generic example text
  everywhere, no personal or placeholder names.
- Storybook: the Design System space header is removed from stories;
  Storybook keeps its own themed sidebar and toolbar. The Docs hooks
  error ("preview hooks can only be called inside decorators and story
  functions") came from useGlobals/useDarkMode in Docs components and
  the addon-themes decorator running in Docs view; both now use the
  addons channel and the decorator is skipped in Docs. Every Storybook
  page was verified at phone width locally with no errors. Dark mode
  docs canvas is dark so text is readable, and docs content is kept
  inside phone width.
- Code dropdown CSS is matched live stylesheet rules serialised by the
  browser, not byte-exact authored CSS text. HTML is live specimen
  markup and JS is the behaviour block from the page script.
