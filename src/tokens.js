// SINGLE SOURCE OF TRUTH for Sarah's design tokens.
// Exact values from her Design System space source
// (client/src/theme.css + pageMarkup.ts), synced 1 Jan 2027.
// Never estimated. Component HTML/CSS/JS exact from the space
// Code dropdowns lives in src/component-code/ (see its README
// and manifest.json); sizes in that code use these tokens.
// Every story imports from here; CSS variables in src/tokens.css are
// generated from this file by scripts/generate-tokens-css.mjs, and the
// Foundations/Tokens visual is rendered from this file, so neither can drift.
export const themes = [
  { id: 'purple', primary: '#BCB9E0', secondary: '#D3CEE8', darkGradientMid: '#383B5B', name: 'Purple', light: '#EAE2EF', medium: '#D3CEE8', dark: '#BCB9E0', deep: '#494B76',
    darkHeading: '#EAE2EF', darkAccent: '#C6A0F6', darkAccentText: '#C6A0F6', darkAccent2: '#F5BDE6',
    darkSecondary: '#D3CEE8', darkSelected: '#806AA5', lightWashMid: '#F6F6FB' },
  { id: 'lime', primary: '#D5DA6D', secondary: '#E8EBAF', darkGradientMid: '#434C2E', name: 'Lime', light: '#E8EBAF', medium: '#D5DA6D', dark: '#A9B73C', deep: '#5C6B24',
    darkHeading: '#E8EBAF', darkAccent: '#A9B73C', darkAccentText: '#E8EBAF', darkAccent2: '#E8EBAF',
    darkSecondary: '#434C2E', darkSelected: '#6F7835', lightWashMid: '#F6F7E1' },
  { id: 'green', primary: '#77C69C', secondary: '#CDEEDD', darkGradientMid: '#213C38', name: 'Green', light: '#CDEEDD', medium: '#77C69C', dark: '#3F9E6F', deep: '#1E4D36',
    darkHeading: '#CDEEDD', darkAccent: '#3F9E6F', darkAccentText: '#CDEEDD', darkAccent2: '#CDEEDD',
    darkSecondary: '#213C38', darkSelected: '#2F6954', lightWashMid: '#EFF9F3' },
  { id: 'pink', primary: '#F1A9C1', secondary: '#F7CBD9', darkGradientMid: '#533149', name: 'Pink', light: '#F7CBD9', medium: '#F1A9C1', dark: '#D96A94', deep: '#7A3A56',
    darkHeading: '#F7CBD9', darkAccent: '#D96A94', darkAccentText: '#F7CBD9', darkAccent2: '#F7CBD9',
    darkSecondary: '#533149', darkSelected: '#8B4A6A', lightWashMid: '#FCEBF1' },
  { id: 'orange', primary: '#FD9E65', secondary: '#FECAAA', darkGradientMid: '#5C3A2D', name: 'Orange', light: '#FECAAA', medium: '#FD9E65', dark: '#F47F43', deep: '#8A4A22',
    darkHeading: '#FECAAA', darkAccent: '#F47F43', darkAccentText: '#FECAAA', darkAccent2: '#FECAAA',
    darkSecondary: '#5C3A2D', darkSelected: '#9C5739', lightWashMid: '#FFEBDF' },
  { id: 'yellow', primary: '#FFD37D', secondary: '#FEEABA', darkGradientMid: '#433D2D', name: 'Yellow', light: '#FEEABA', medium: '#FFD37D', dark: '#F0C040', deep: '#5D4F23',
    darkHeading: '#FEEABA', darkAccent: '#F0C040', darkAccentText: '#FEEABA', darkAccent2: '#FEEABA',
    darkSecondary: '#433D2D', darkSelected: '#997E38', lightWashMid: '#FFF7E5' },
  { id: 'blue', primary: '#9ED0FF', secondary: '#D9EEFF', darkGradientMid: '#2B3346', name: 'Blue', light: '#D9EEFF', medium: '#9ED0FF', dark: '#7E93E0', deep: '#303C4F',
    darkHeading: '#E6E8F5', darkAccent: '#7E93E0', darkAccentText: '#E6E8F5', darkAccent2: '#E6E8F5',
    darkSecondary: '#2B3346', darkSelected: '#556398', lightWashMid: '#EDF6FF' },
  { id: 'red', primary: '#F28B8B', secondary: '#FAD1D1', darkGradientMid: '#532F39', name: 'Red', light: '#FAD1D1', medium: '#F28B8B', dark: '#E06565', deep: '#7A3538',
    darkHeading: '#FAD1D1', darkAccent: '#E06565', darkAccentText: '#FAD1D1', darkAccent2: '#FAD1D1',
    darkSecondary: '#532F39', darkSelected: '#90474E', lightWashMid: '#FDEEEE' },
  { id: 'beige', primary: '#D8BFA0', secondary: '#EFE0CB', darkGradientMid: '#4B413C', name: 'Beige', light: '#EFE0CB', medium: '#D8BFA0', dark: '#B08D67', deep: '#6B563E',
    darkHeading: '#EFE0CB', darkAccent: '#B08D67', darkAccentText: '#EFE0CB', darkAccent2: '#EFE0CB',
    darkSecondary: '#4B413C', darkSelected: '#735F4F', lightWashMid: '#F9F3EB' },
  { id: 'brown', primary: '#BFAE9F', secondary: '#F9F7F0', darkGradientMid: '#332E34', name: 'Brown', light: '#F9F7F0', medium: '#BFAE9F', dark: '#8A6F5C', deep: '#3F342F',
    darkHeading: '#F9F7F0', darkAccent: '#8A6F5C', darkAccentText: '#F9F7F0', darkAccent2: '#F9F7F0',
    darkSecondary: '#332E34', darkSelected: '#5C4D48', lightWashMid: '#FDFBF7' },
  { id: 'white', primary: '#1C1F24', secondary: '#FFFFFF', darkGradientMid: '#20232E', name: 'White and black', light: '#FFFFFF', medium: '#FFFFFF', dark: '#1C1F24', deep: '#1C1F24',
    darkHeading: '#FFFFFF', darkAccent: '#FFFFFF', darkAccentText: '#FFFFFF', darkAccent2: '#FFFFFF',
    darkSecondary: '#2F3148', darkSelected: '#FFFFFF', lightWashMid: '#FAFAFB' },
];

export const neutrals = [
  ['near-black', '#1C1F24'], ['dark-grey', '#333333'], ['mid-grey', '#6B6B6B'],
  ['grey', '#5F6566'], ['white', '#FFFFFF'], ['lavender-white', '#F6F6FB'],
  ['light-cool-grey', '#F6F6F8'],
];

export const darkSurfaces = [
  ['dark-panel', '#24273A'], ['dark-inner', '#1E2030'], ['dark-raised', '#2F3148'],
  ['dark-base', '#171A2B'], ['purple-accent-dark', '#C6A0F6'], ['pink-accent-dark', '#F5BDE6'],
];

// Mixed gradients exact from the space Gradients specimens
// (Purple to Pink/Blue start at purple-medium #D3CEE8 in the space).
export const mixedGradients = [
  ['gradient-purple-pink', 'Purple to Pink', ['#D3CEE8', '#F1A9C1']],
  ['gradient-purple-blue', 'Purple to Blue', ['#D3CEE8', '#9ED0FF']],
  ['gradient-violet', 'Violet to Purple to Violet', ['#6D5BD0', '#D3CEE8', '#8B7FD4']],
  ['gradient-darkgreen-green', 'Dark Green to Green', ['#A9B73C', '#D5DA6D']],
  ['gradient-pink-light', 'Pink to Light Pink', ['#F1A9C1', '#F7CBD9']],
  ['gradient-orange-yellow', 'Orange to Yellow', ['#FD9E65', '#FFD37D']],
  ['gradient-navy-blue', 'Navy to Blue', ['#001666', '#3556C9']],
  ['gradient-red-pink', 'Red to Pink', ['#F28B8B', '#F1A9C1']],
  ['gradient-beige', 'Beige', ['#EFE0CB', '#D8BFA0', '#B08D67']],
];

// Typography: ONE token per style (Sarah, 1 Jan 2027). Each
// token carries both sizes: the Web size, and the Mobile
// size below 900px on the same token (type-h1 is 33px on
// both, matching the Design System header; the rest are
// smaller on Mobile). In CSS the token
// is the custom property --type-<style> (line height rides
// with it as --type-<style>-line-height); specimens and page
// headings are sized by var(--type-...), never a hard-coded
// size. PP Neue Montreal trial throughout (Regular 400 body,
// SemiBold 600 headings/card titles/buttons/labels/nav;
// weights stop at 600), except Poppins in filter tabs and
// search, and Calendar day numbers, which keep Dashboard
// Geist Sans Medium 500 (today SemiBold 600, 16px phone).
// Headings letter-spacing -0.03em; body and labels -0.01em.
export const typographyTokens = [
  { token: 'type-h1', font: 'PP Neue Montreal', weight: 600, letterSpacing: '-0.03em',
    web: { fontSize: '33px', lineHeight: '48px' }, mobile: { fontSize: '33px', lineHeight: '40px' },
    note: 'centred, just the space/page name' },
  { token: 'type-h2', font: 'PP Neue Montreal', weight: 600, letterSpacing: '-0.03em',
    web: { fontSize: '25px', lineHeight: '1.2' }, mobile: { fontSize: '21px', lineHeight: '1.25' } },
  { token: 'type-h3', font: 'PP Neue Montreal', weight: 600, letterSpacing: '-0.03em',
    web: { fontSize: '16px', lineHeight: '1.25' }, mobile: { fontSize: '15px', lineHeight: '1.25' } },
  { token: 'type-h4', font: 'PP Neue Montreal', weight: 600, letterSpacing: '-0.03em',
    web: { fontSize: '15px', lineHeight: '1.3' }, mobile: { fontSize: '14px', lineHeight: '1.3' } },
  { token: 'type-card-title', font: 'PP Neue Montreal', weight: 600, letterSpacing: '-0.03em',
    web: { fontSize: '20px', lineHeight: '1.25' }, mobile: { fontSize: '17px', lineHeight: '1.25' } },
  { token: 'type-subhead', font: 'PP Neue Montreal', weight: 400, letterSpacing: '-0.01em',
    web: { fontSize: '19px', lineHeight: '1.45' }, mobile: { fontSize: '16.5px', lineHeight: '1.4' } },
  { token: 'type-body', font: 'PP Neue Montreal', weight: 400, letterSpacing: '-0.01em',
    web: { fontSize: '17px', lineHeight: '1.65' }, mobile: { fontSize: '15.5px', lineHeight: '1.55' } },
  { token: 'type-stat', font: 'PP Neue Montreal', weight: 600, letterSpacing: '-0.03em',
    web: { fontSize: '36px', lineHeight: '1' }, mobile: { fontSize: '30px', lineHeight: '1' },
    note: '24px upcoming day numbers, 20px unit by use' },
  { token: 'type-link', font: 'PP Neue Montreal', weight: 600, letterSpacing: '-0.01em',
    web: { fontSize: '14px', lineHeight: '20px' }, mobile: { fontSize: '13.5px', lineHeight: '19px' },
    note: '#1C1F24, no underline, inline-flex gap 6px, padding 4px 0, 16px right arrow' },
  { token: 'font-main', font: 'PP Neue Montreal', weight: '400/600',
    note: 'personal trial, Regular body / SemiBold headings, menu and buttons' },
  { token: 'font-search', font: 'Poppins', weight: '400/600',
    note: 'search/filter specimens only' },
  { token: 'font-calendar', font: 'Geist Sans', weight: '500 (today 600)',
    note: 'Calendar day numbers only, 16px phone / 18px from 640px' },
];

// Pair form of the same tokens, for token lists.
export const typography = typographyTokens.map((t) => [
  t.token,
  t.web
    ? `${t.font} ${t.weight}, Web ${t.web.fontSize}/${t.web.lineHeight}, Mobile ${t.mobile.fontSize}/${t.mobile.lineHeight}, letter-spacing ${t.letterSpacing}${t.note ? ', ' + t.note : ''}`
    : `${t.font} ${t.weight}${t.note ? ', ' + t.note : ''}`,
]);

export const shape = [
  ['radius-button', '8px'], ['button-min-height', '48px'],
  ['radius-tile', '16px'], ['radius-card', '20px'],
  ['radius-pill', '999px'], ['radius-search', '16px'],
  ['radius-squarish', '12px'], ['radius-squarish-container', '16px'],
  ['search-height', '60px'], ['search-padding', '16px'],
  ['radius-rectangle-menu', '16px'], ['radius-rectangle-menu-item', '12px'],
  ['border-gradient-tile', '8px'],
];

export const motion = [
  ['motion-dropdown-duration', '300ms'],
  ['motion-dropdown-easing', 'cubic-bezier(.22,1,.36,1)'],
  ['press-scale', '0.97'],
  ['motion-entrance', 'fade + rise, stagger 40-60ms, under 600ms'],
  ['motion-rubber', '0.56s cubic-bezier(.34,1.4,.64,1), stretch scaleX 1.18 / scaleY 0.84, settle 190ms'],
  ['motion-rubber-duration', '560ms'],
  ['motion-rubber-easing', 'cubic-bezier(.34,1.4,.64,1)'],
  ['motion-slide-duration', '380ms'],
  ['motion-slide-easing', 'cubic-bezier(.22,1,.36,1)'],
  ['motion-press-duration', '150ms'],
  ['motion-press-easing', 'ease'],
];

export const systemTokens = [
  ['primary', 'theme dark tone (purple #BCB9E0), solid, never gradient'],
  ['secondary', 'theme medium tone (purple #D3CEE8)'],
  ['selected', 'light primary / dark theme selected'],
  ['on-selected', 'light #1C1F24 / dark #1E2030'],
  ['heading', 'light #1C1F24 / dark light theme tint'],
  ['subhead', 'light #333333 / dark theme accent-2'],
  ['body-text', 'light #6B6B6B specimen / dark #FFFFFF'],
  ['background', 'light theme wash / dark theme gradient to #171A2B'],
  ['surface', 'light #FFFFFF, shadow, no grey outline / dark #24273A'],
  ['surface-inner', 'dark #1E2030'],
  ['surface-raised', 'dark #2F3148'],
];

export const componentTokens = [
  ['button-primary', 'bg primary, radius 8, min-height 48'],
  ['button-secondary', 'bg secondary'],
  ['rectangle-menu', 'container r16, padding 4, gap 4, blur 8; item PP Neue Montreal 600 14px, padding 8x22, min-height 40, r12'],
  ['rectangle-menu-thumb', 'theme fill, motion-rubber'],
  ['search-bar', 'white, r16, height 60, padding 16, Poppins 400 13px'],
  ['tag-sale', '#E06565 pill, white text, sale only'],
  ['tag-status', 'pill, PP Neue Montreal 600 12px, padding 4px 12px, colour is the status'],
  ['tag-info', 'pill, PP Neue Montreal 600 13px, padding 10px 4px, soft colour fill'],
  ['tag-filter', 'selectable pill, PP Neue Montreal 600 14px, padding 14px 6px, selected solid/gradient'],
  ['dropdown', 'panel only, dividers, no chevron, drops down on motion-dropdown-duration 300ms / motion-dropdown-easing cubic-bezier(.22,1,.36,1)'],
  ['select-dropdown', 'label above, full-width squarish trigger radius-squarish 12px min-height 52px padding 12px 16px, PP Neue Montreal 400 16px, down arrow right, panel radius-squarish, options min-height 48px with dividers scrolling past five rows (max-height 240px), first/selected option light theme highlight with 3px left accent bar, selected tick + SemiBold 600, clear x in trigger, opens/closes on motion-dropdown-duration 300ms / motion-dropdown-easing cubic-bezier(.22,1,.36,1)'],
  ['button-gradient-outline', 'transparent, no fill, 4px family gradient outline only (masked ring), radius-pill, height 60px, padding 0 16px, PP Neue Montreal 600 15px'],
  ['button-solid-outline', 'transparent, 3px solid theme outline (main-dark light, main-dark-accent dark), radius-pill, min-height 48px, padding 10px 22px, PP Neue Montreal 600 14.5px, selected solid fill, toggle one selected'],
  ['button-squarish', 'Pill Menu squarish shape, container radius-squarish-container 16px / buttons radius-squarish 12px, centred, transparent 3px solid theme outline, min-height 44px, padding 8px 20px, PP Neue Montreal 600 14.5px, selected solid fill'],
  ['button-header-circle', 'header circles minimise/expand and moon/sun: 36px circle / 18px icon mobile, 44px / 20px web, 3px solid theme outline (main-dark light, main-dark-accent dark), radius-pill, white card fill light / #24273A dark, minus/plus stroke 2.5, moon/sun stroke 2, press scale .97 on motion-press-duration 150ms / motion-press-easing ease'],
  ['sticky-note', 'square aspect-ratio 1/1, three in a row on web, blue #9ED0FF / NAB grey #D8DBE0 / pink #F1A9C1, dark #1C1F24 title and body, r8, padding 36/20/20, top strip 24px, rotate .3deg'],
  ['browser-window', 'chrome #EAE2EF / dark #2F3148, r16, address pill, manual scroll, 2s top hold'],
  ['browser-tab-fan', 'tab windows r16, poses 90/160px, 5/9deg, scale .92/.84'],
  ['browser-tab-card', 'tab bar 12/16 weight 700, card r16, hook 16px'],
  ['browser-frame', 'transparent frame, body white r20 padding 36/28, dark #2F3148'],
];

// Every item/component token shown in the Design System space
// (audit 1 Jan 2027): each specimen's visible token label has
// exactly one entry here or in the arrays above, values exact
// from the space code (pageMarkup/theme.css/App.tsx), never
// estimated. No separate Tokens section in the space.
export const itemTokens = [
  // Colours
  ['main-colours', 'light / medium / dark / deep per family; medium is the standard, deep is the dark mode tone'],
  ['text-colours', 'light: near-black #1C1F24, dark-grey #333333, mid-grey #6B6B6B; dark: purple-light #EAE2EF, white #FFFFFF, purple-accent-dark #C6A0F6, pink-accent-dark #F5BDE6'],
  ['purple-light', '#EAE2EF'], ['purple-medium', '#D3CEE8'], ['purple-dark', '#BCB9E0'], ['purple-deep', '#494B76'],
  ['lime-light', '#E8EBAF'], ['lime-medium', '#D5DA6D'], ['lime-dark', '#A9B73C'], ['lime-deep', '#5C6B24'],
  ['green-light', '#CDEEDD'], ['green-medium', '#77C69C'], ['green-dark', '#3F9E6F'], ['green-deep', '#1E4D36'],
  ['pink-light', '#F7CBD9'], ['pink-medium', '#F1A9C1'], ['pink-dark', '#D96A94'], ['pink-deep', '#7A3A56'],
  ['orange-light', '#FECAAA'], ['orange-medium', '#FD9E65'], ['orange-dark', '#F47F43'], ['orange-deep', '#8A4A22'],
  ['yellow-light', '#FEEABA'], ['yellow-medium', '#FFD37D'], ['yellow-dark', '#F0C040'], ['yellow-deep', '#5D4F23'],
  ['blue-light', '#D9EEFF'], ['blue-medium', '#9ED0FF'], ['blue-dark', '#7E93E0'], ['blue-deep', '#303C4F'],
  ['red-light', '#FAD1D1'], ['red-medium', '#F28B8B'], ['red-dark', '#E06565'], ['red-deep', '#7A3538'],
  ['beige-light', '#EFE0CB'], ['beige-medium', '#D8BFA0'], ['beige-dark', '#B08D67'], ['beige-deep', '#6B563E'],
  ['brown-light', '#F9F7F0'], ['brown-medium', '#BFAE9F'], ['brown-dark', '#8A6F5C'], ['brown-deep', '#3F342F'],
  // Gradients (light family, 135deg light/medium/dark; mixed in mixedGradients above)
  ['gradient-purple', 'linear-gradient(135deg, #EAE2EF, #D3CEE8, #BCB9E0)'],
  ['gradient-lime', 'linear-gradient(135deg, #E8EBAF, #D5DA6D, #A9B73C)'],
  ['gradient-green', 'linear-gradient(135deg, #CDEEDD, #77C69C, #3F9E6F)'],
  ['gradient-pink', 'linear-gradient(135deg, #F7CBD9, #F1A9C1, #D96A94)'],
  ['gradient-orange', 'linear-gradient(135deg, #FECAAA, #FD9E65, #F47F43)'],
  ['gradient-yellow', 'linear-gradient(135deg, #FEEABA, #FFD37D, #F0C040)'],
  ['gradient-blue', 'linear-gradient(135deg, #D9EEFF, #9ED0FF, #7E93E0)'],
  ['gradient-red', 'linear-gradient(135deg, #FAD1D1, #F28B8B, #E06565)'],
  ['gradient-beige', 'linear-gradient(135deg, #EFE0CB, #D8BFA0, #B08D67)'],
  ['gradient-brown', 'linear-gradient(135deg, #F9F7F0, #BFAE9F, #8A6F5C)'],
  ['dark-mode-gradients', 'linear-gradient(180deg, deep, darkGradientMid 55%, #171A2B) per family; white and black solid #101216'],
  ['gradient-dark-purple', 'linear-gradient(180deg, #494B76, #383B5B 55%, #171A2B)'],
  ['gradient-dark-lime', 'linear-gradient(180deg, #5C6B24, #434C2E 55%, #171A2B)'],
  ['gradient-dark-green', 'linear-gradient(180deg, #1E4D36, #213C38 55%, #171A2B)'],
  ['gradient-dark-pink', 'linear-gradient(180deg, #7A3A56, #533149 55%, #171A2B)'],
  ['gradient-dark-orange', 'linear-gradient(180deg, #8A4A22, #5C3A2D 55%, #171A2B)'],
  ['gradient-dark-yellow', 'linear-gradient(180deg, #5D4F23, #53452B 55%, #171A2B)'],
  ['gradient-dark-blue', 'linear-gradient(180deg, #303C4F, #2B3346 55%, #171A2B)'],
  ['gradient-dark-red', 'linear-gradient(180deg, #7A3538, #532F39 55%, #171A2B)'],
  ['gradient-dark-beige', 'linear-gradient(180deg, #6B563E, #4B413C 55%, #171A2B)'],
  ['gradient-dark-brown', 'linear-gradient(180deg, #3F342F, #332E34 55%, #171A2B)'],
  ['gradient-dark-white-black', 'solid #101216'],
  // Backgrounds (order: Solid, Theme gradient, Light/Dark gradient,
  // Palette wash, Lavender-white, Light cool grey, White/Black)
  ['solid', 'theme light in light mode (purple-light #EAE2EF), deep base #171A2B in dark mode (white and black #101216)'],
  ['theme-gradient', 'light: linear-gradient(165deg, theme-light 0%, theme-medium 52%, theme-dark 100%) (purple #EAE2EF, #D3CEE8, #BCB9E0); dark: radial glows of theme dark-accent/heading/medium over linear-gradient(180deg, dark-frame 0%, color-mix(dark-frame 55%, #24273A) 55%, dark-deep 100%)'],
  ['light-gradient', 'linear-gradient(180deg, theme-light, lavender-white #F6F6FB, white #FFFFFF) (purple-light #EAE2EF default)'],
  ['dark-gradient', 'linear-gradient(180deg, deep, color-mix(deep 55%, #24273A) 55%, #171A2B), tinted by the theme colour'],
  ['palette-wash', 'radial glows rgba(188,185,224,0.55) 8% 0%, rgba(187,200,252,0.6) 96% 6%, rgba(241,169,193,0.38) 88% 58%, rgba(253,217,130,0.4) 4% 68%, rgba(213,218,109,0.32) 55% 100%, over linear-gradient(180deg, #dbdbd3 0%, #f4f4f1 45%, #ffffff 100%)'],
  ['dark-palette-wash', 'radial glows rgba(166,136,209,.32), rgba(126,147,224,.32), rgba(241,169,193,.32), rgba(253,217,130,.32), rgba(213,218,109,.32) at the same positions, over linear-gradient(180deg, #252833 0%, #1D2029 55%, #14161D 100%)'],
  ['black', '#1C1F24'],
  ['panel', '#24273A'], ['inner', '#1E2030'], ['raised', '#2F3148'],
  // Spacing (exact most-used gaps)
  ['space-4', '4px'], ['space-8', '8px'], ['space-12', '12px'], ['space-16', '16px'],
  ['space-20', '20px'], ['space-24', '24px'], ['space-32', '32px'], ['space-40', '40px'], ['space-48', '48px'],
  // Typography
  ['type-link', 'PP Neue Montreal 600, Web 14px/20px, Mobile 13.5px/19px, #1C1F24, inline-flex gap 6px, padding 4px 0'],
  // Patterns
  ['corners', 'radius-button 8px, radius-tile 16px, radius-card 20px, radius-pill 999px, radius-squarish 12px, radius-squarish-container 16px'],
  // Buttons
  ['button-gradient-outline', 'Restaurants map List/Filters pair: transparent, no fill, height 60px, radius-pill, padding 0 16px, PP Neue Montreal 600 15px, 4px family gradient outline only (masked ring, main-gradient)'],
  ['button-solid-outline', 'transparent, 3px solid theme outline (main-dark light, main-dark-accent dark), radius-pill, min-height 48px, padding 10px 22px, PP Neue Montreal 600 14.5px, selected solid fill, toggle one selected'],
  ['button-squarish', 'Pill Menu squarish shape, container radius-squarish-container 16px / buttons radius-squarish 12px, centred, transparent 3px solid theme outline, min-height 44px, padding 8px 20px, PP Neue Montreal 600 14.5px, selected solid fill'],
  ['button-outline', 'white card-surface fill, 2px solid rgba(0,22,102,.1), radius 8px, padding 6px 12px, PP Neue Montreal 600 12px, min-height 32px, gap 6px'],
  ['filter-tabs', 'gradient outline pill: radius 999px, 3px gradient border, padding 8px 18px, PP Neue Montreal 600 14.5px, min-height 40px, selected fill; solid tab variant Poppins 600 14px, padding 8px 12px, min-height 32px'],
  ['button-header-circle', 'header circles minimise/expand and moon/sun: 36px circle / 18px icon mobile, 44px / 20px web, 3px solid theme outline (main-dark light, main-dark-accent dark), radius-pill, white card fill light / #24273A dark, minus/plus stroke 2.5, moon/sun stroke 2, press scale .97 on motion-press-duration 150ms / motion-press-easing ease'],
  // Menus
  ['rounded-menu', 'rounded pill menu, sliding thumb motion-rubber'],
  ['rounded-menu-toggle', 'two-option toggle variant of Rounded Menu, same pill style and sliding indicator motion-rubber, radius-pill, selected fill lighter purple #D3CEE8 in light mode'],
  // Components
  ['event-row', 'Dashboard event row: date square at start, category bar, title, location'],
  ['date-square', 'Dashboard date square at the start of the event row'],
  ['calendar', 'Dashboard calendar, her own calendar is the standard'],
  ['date-picker', 'Select date sheet, month/year lists scroll, centred row selected, Cancel/OK'],
  ['time-picker-scroll', 'Material Design 3 scroll time picker, Sarah colours/PP Neue Montreal'],
  ['time-picker-dial', 'Material Design 3 clock dial time picker, Sarah colours/PP Neue Montreal'],
  ['bottom-sheet', 'Material bottom sheet, drag handle, Save/Share/Delete actions'],
  ['switch', 'Material 3 switch, Sarah colours'],
  ['checkbox', 'Material 3 checkbox, Sarah colours'],
  ['slider', 'Material Slider, single Volume + range Price range variants together, Material 3, Sarah colours'],
  ['weather-scrub-slider', 'Weather Scrub Slider, hour scrub range 0-23, temperature + time head, 12 AM-11 PM hour labels, inner panel radius 16px padding 16px'],
  ['day-slider', 'Day Slider, trip day range 1-7, Day label + Daily Log head, gradient track #BCB9E0 to #9ED0FF (dark #303C4F to #6B7DBF), round #001666 thumb 30px white 3px border, inner panel radius 16px padding 16px'],
  ['journey-step-slider', 'Journey Step Slider, native range 0-3, Start/Meet/Date/Now labels, inner panel radius 16px padding 16px'],
  ['compare-slider', 'Before / After Compare Slider, height 180px radius 16px, Before grey gradient clipped to the split, After pink gradient #F7CBD9 to #F1A9C1, white 4px line + 44px round knob, drag to compare'],
  ['text-field', 'Material 3 text field, filled (inner) and outlined'],
  ['sticker-logo', 'logo 48px, radius 12px, die-cut white outline drop-shadows'],
  ['die-cut', 'drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff)'],
  ['subscription-row', 'subscription row with yearly spend'],
  ['yearly-spend', 'yearly spend figure on the subscription row'],
  ['note-card', 'white card, 1px divider border, radius 20px, padding 16px, shadow-sm'],
  ['tick-list', 'tick list inside the note card'],
  ['travel-globe', 'globe 210px circle in a 260px stage, radius 16px, pins #7E6FD0'],
  ['globe-chip', 'pill chip, background #001666, white text, padding 4px 11px'],
  ['rating-stars', 'rating stars row, gap 10px, heading PP Neue Montreal 600 18px'],
  ['weather', 'Melbourne weather specimen, specimen data, one consistent week scale'],
  // Carousels (exact Skills Library components, stage 340px)
  ['carousel', 'React Bits carousel, swipeable cards, five transitions, autoplay, stage min-height 340px'],
  ['film-strip-carousel', 'Memories film strip, sprocket holes, scale 1.28, stage 340px'],
  ['album-rail', 'Mewo fanned album rail, 3D turn-away sleeves, record slides out and spins, stage min-height 340px'],
  ['card-swap', 'Bencho 3D card stack, front card to the back, stage 340px'],
  ['polaroid-carousel', 'Memories stacked Polaroid pile, drag or tap a peeking frame, dots underneath, scale .74, stage 340px, pile aligns top in its stage, view padding 48px top / 24px bottom so rotated back frames are not clipped, centred horizontally'],
  // Cards
  ['glass-card', 'glass card specimen (journey card)'],
  ['gradient-border-card', 'card with gradient border frame'],
  ['flip-card', 'flip card, web max-width 420px centred'],
  ['card-versions', 'Folder, Cute Pills and Map Pin versions'],
  ['folder-card', 'Memories folder 210x140px, tab #EAE2EF radius 16px top, front radius 20px, paper opens translateY(-16px) rotate(-5deg)'],
  ['cute-pills', 'Portfolio pill cards radius 24px, min-height 150px (166/172px variants), tilt -2/1.6/-1.4/2deg, hover rotate(0) translateY(-6px)'],
  ['map-pin', 'Lucide MapPin icon filled Restaurants type colour (Restaurant #FD9E65, Cafe #7D97F2, Dessert #F1A9C1, Snack #A9B73C), white outline + centre dot, plain 28px, selected 44px white + purple #7E6FD0 ring 280ms, name/cuisine/price/address card pop 380ms'],
  ['tab-window', 'Browser Fan tab windows 170px, radius 16px, poses translateX(-52/0/52px) rotate(-9/0/9deg), top 26px'],
  ['up-card', 'Browser Tab Card: 1px #E3E0EC border, radius 16px, white, thumb aspect 2/1 gradient #BCB9E0 to #F1A9C1, dark #1C1F24'],
  // Background animations (exact Skills Library components and props)
  ['grainient', 'colors #494B76, #6D5BD0, #BCB9E0, #F1A9C1, #FFD37D'],
  ['side-rays', 'background #494B76, rayColor1 #FFD37D, rayColor2 #F1A9C1'],
  ['gradient-waves', 'background #EAE2EF, horizonColor #6D5BD0, waveColor #F1A9C1, crestColor #FFFFFF'],
  ['heatwave', 'background #FFF6EC, colors #9B93D6, #BCB9E0, #F1A9C1, #FD9E65, #FFD37D'],
  // Text animations (exact from the space CSS)
  ['highlight-text', 'marker swipe: padding 0 .18em, ::before top 12% bottom 6% radius 4px background var(--hl) (#FFD37D / #F1A9C1), scaleX 0 to 1, ph-swipe .7s cubic-bezier(.22,1,.36,1), second delay .25s'],
  ['underline-text', 'drawn SVG underline: stroke #A79FE0 (second #EE8FB0), stroke-width 5, round cap, dasharray 120, pu-draw .8s cubic-bezier(.22,1,.36,1), second delay .3s, bottom -.12em height .22em'],
  ['squiggly-underline', 'portfolio squiggle: 6px wave, 24x6px repeat-x SVG stroke #8B7FD4 width 2.4, padding-bottom .14em, squiggleDraw .7s ease-out, delay calc(var(--d,0ms) + 450ms)'],
  ['typing-text', 'types letter by letter, PP Neue Montreal 600 22px (25px from 700px), letter-spacing -0.01em, blinking cursor 1s step-end infinite'],
  ['underline-highlight', 'underline rises to highlight: linear-gradient(transparent 40%, #D5D9FC 5%), background-size auto 215%, transition background 500ms ease, hover background-position-y 100%, text #1C1F24'],
  ['gradient-text', 'PP Neue Montreal 600 32px, letter-spacing -0.015em, linear-gradient(90deg, #7E6FD0, #D95D8F, #E8763A, #7E6FD0), background-size 220% 100%, clip text, grad-text 4s linear infinite'],
  ['count-up', 'number counts up with formatting and decimals, PP Neue Montreal 600 52px, letter-spacing -0.02em, line-height 1, sub PP Neue Montreal 400 15px'],
  // Spaces (frame gradient per space, exact inline values)
  ['space-dashboard', '--space-frame: linear-gradient(135deg,#FD9E65,#FFD37D)'],
  ['space-melbourne', '--space-frame: linear-gradient(135deg,#BCB9E0,#9ED0FF)'],
  ['space-restaurants', '--space-frame: linear-gradient(135deg,#001666,#3556C9)'],
  ['space-recipes', '--space-frame: linear-gradient(135deg,#D5DA6D,#FFD37D)'],
  ['space-wishlist', '--space-frame: linear-gradient(135deg,#F1A9C1,#BCB9E0)'],
  ['space-watchlist', '--space-frame: linear-gradient(135deg,#494B76,#BCB9E0)'],
  ['space-memories', '--space-frame: linear-gradient(135deg,#EAE2EF,#F1A9C1)'],
  ['space-pokemon', '--space-frame: linear-gradient(135deg,#FFD37D,#F28B8B)'],
  ['space-stickers', '--space-frame: linear-gradient(135deg,#9ED0FF,#D5DA6D)'],
  ['space-korea-packing-list', '--space-frame: linear-gradient(135deg,#F1A9C1,#9ED0FF)'],
  ['space-travel-log', '--space-frame: linear-gradient(135deg,#001666,#9ED0FF)'],
  ['space-geoguessr', '--space-frame: linear-gradient(135deg,#303C4F,#BCB9E0)'],
  ['space-design-system', '--space-frame: linear-gradient(135deg,#D3CEE8,#F1A9C1)'],
];
