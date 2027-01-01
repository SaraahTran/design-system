// SINGLE SOURCE OF TRUTH for Sarah's design tokens in this Storybook.
// Exact values from her Design System space source
// (~/workspace/design-system-rebuild-source/index.html theme blocks,
//  design-system.md, design-tokens-draft.md). Never estimated.
// Every story imports from here; CSS variables in src/tokens.css are
// generated from this file by scripts/generate-tokens-css.mjs, and the
// Foundations/Tokens visual is rendered from this file, so neither can drift.
export const themes = [
  { id: 'purple', primary: '#BCB9E0', secondary: '#D3CEE8', darkGradientMid: '#383B5B', name: 'Purple', light: '#EAE2EF', medium: '#D3CEE8', dark: '#BCB9E0', deep: '#494B76',
    darkHeading: '#EAE2EF', darkAccent: '#C6A0F6', darkAccentText: '#C6A0F6', darkAccent2: '#F5BDE6',
    darkSecondary: '#D3CEE8', darkSelected: '#806AA5', lightWashMid: '#F6F6FB' },
  { id: 'green', primary: '#D5DA6D', secondary: '#E8EBAF', darkGradientMid: '#434C2E', name: 'Green', light: '#E8EBAF', medium: '#D5DA6D', dark: '#A9B73C', deep: '#5C6B24',
    darkHeading: '#E8EBAF', darkAccent: '#A9B73C', darkAccentText: '#E8EBAF', darkAccent2: '#E8EBAF',
    darkSecondary: '#434C2E', darkSelected: '#6F7835', lightWashMid: '#F6F7E1' },
  { id: 'pink', primary: '#F1A9C1', secondary: '#F7CBD9', darkGradientMid: '#533149', name: 'Pink', light: '#F7CBD9', medium: '#F1A9C1', dark: '#D96A94', deep: '#7A3A56',
    darkHeading: '#F7CBD9', darkAccent: '#D96A94', darkAccentText: '#F7CBD9', darkAccent2: '#F7CBD9',
    darkSecondary: '#533149', darkSelected: '#8B4A6A', lightWashMid: '#FCEBF1' },
  { id: 'orange', primary: '#FD9E65', secondary: '#FECAAA', darkGradientMid: '#5C3A2D', name: 'Orange', light: '#FECAAA', medium: '#FD9E65', dark: '#E07B39', deep: '#8A4A22',
    darkHeading: '#FECAAA', darkAccent: '#E07B39', darkAccentText: '#FECAAA', darkAccent2: '#FECAAA',
    darkSecondary: '#5C3A2D', darkSelected: '#905433', lightWashMid: '#FFEBDF' },
  { id: 'yellow', primary: '#FDD982', secondary: '#FEEABA', darkGradientMid: '#53452B', name: 'Yellow', light: '#FEEABA', medium: '#FDD982', dark: '#F0C040', deep: '#7A5E1E',
    darkHeading: '#FEEABA', darkAccent: '#F0C040', darkAccentText: '#FEEABA', darkAccent2: '#FEEABA',
    darkSecondary: '#53452B', darkSelected: '#907234', lightWashMid: '#FFF7E5' },
  { id: 'blue', primary: '#BBC8FC', secondary: '#DAE1FD', darkGradientMid: '#2D3A5F', name: 'Blue', light: '#DAE1FD', medium: '#BBC8FC', dark: '#7E93E0', deep: '#35497E',
    darkHeading: '#E6E8F5', darkAccent: '#7E93E0', darkAccentText: '#E6E8F5', darkAccent2: '#E6E8F5',
    darkSecondary: '#2D3A5F', darkSelected: '#556398', lightWashMid: '#F1F4FE' },
  { id: 'red', primary: '#F28B8B', secondary: '#FAD1D1', darkGradientMid: '#532F39', name: 'Red', light: '#FAD1D1', medium: '#F28B8B', dark: '#E06565', deep: '#7A3538',
    darkHeading: '#FAD1D1', darkAccent: '#E06565', darkAccentText: '#FAD1D1', darkAccent2: '#FAD1D1',
    darkSecondary: '#532F39', darkSelected: '#90474E', lightWashMid: '#FDEEEE' },
  { id: 'beige', primary: '#D8BFA0', secondary: '#EFE0CB', darkGradientMid: '#4B413C', name: 'Beige', light: '#EFE0CB', medium: '#D8BFA0', dark: '#B08D67', deep: '#6B563E',
    darkHeading: '#EFE0CB', darkAccent: '#B08D67', darkAccentText: '#EFE0CB', darkAccent2: '#EFE0CB',
    darkSecondary: '#4B413C', darkSelected: '#735F4F', lightWashMid: '#F9F3EB' },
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
  ['gradient-purple-blue', 'Purple to Blue', ['#D3CEE8', '#BBC8FC']],
  ['gradient-violet', 'Violet to Purple to Violet', ['#6D5BD0', '#D3CEE8', '#8B7FD4']],
  ['gradient-darkgreen-green', 'Dark Green to Green', ['#A9B73C', '#D5DA6D']],
  ['gradient-pink-light', 'Pink to Light Pink', ['#F1A9C1', '#F7CBD9']],
  ['gradient-orange-yellow', 'Orange to Yellow', ['#FD9E65', '#FDD982']],
  ['gradient-navy-blue', 'Navy to Blue', ['#001666', '#3556C9']],
  ['gradient-red-pink', 'Red to Pink', ['#F28B8B', '#F1A9C1']],
  ['gradient-beige', 'Beige', ['#EFE0CB', '#D8BFA0', '#B08D67']],
];

export const typography = [
  ['type-h1', 'Geist 700, 33px, letter-spacing -2, centred'],
  ['type-h2', 'Geist 700, 25px, letter-spacing -1.5, line-height 1.2'],
  ['type-card-title', 'Geist 800, 20px, line-height 1.25'],
  ['type-subhead', 'Geist 500, 19px'],
  ['type-body', 'Geist 400, 17px, letter-spacing -0.1'],
  ['type-h3', 'Geist 600, 16px, line-height 1.25, letter-spacing -0.01em'],
  ['type-h4', 'Geist 600, 15px, line-height 1.3'],
  ['type-stat', 'Geist 700, line-height 1 (36 / 24 / 20 by use)'],
  ['font-main', 'Geist 400/500/600/700, 800 card titles'],
  ['font-search', 'Poppins 400 (search/filter specimens only)'],
];

export const shape = [
  ['radius-button', '8px'], ['button-min-height', '48px'],
  ['radius-tile', '16px'], ['radius-card', '20px'],
  ['radius-pill', '999px'], ['radius-search', '16px'],
  ['search-height', '60px'], ['search-padding', '16px'],
  ['radius-rectangle-menu', '16px'], ['radius-rectangle-menu-item', '12px'],
  ['border-gradient-tile', '8px'],
];

export const motion = [
  ['press-scale', '0.97'],
  ['motion-entrance', 'fade + rise, stagger 40-60ms, under 600ms'],
  ['motion-rubber', '0.56s cubic-bezier(.34,1.4,.64,1), stretch scaleX 1.18 / scaleY 0.84, settle 190ms'],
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
  ['rectangle-menu', 'container r16, padding 4, gap 4, blur 8; item Geist 600 14px, padding 8x22, min-height 40, r12'],
  ['rectangle-menu-thumb', 'theme fill, motion-rubber'],
  ['search-bar', 'white, r16, height 60, padding 16, Poppins 400 13px'],
  ['tag-sale', '#E06565 pill, white text, sale only'],
  ['tag-status', 'pill, Geist Bold 12px, padding 4px 12px, colour is the status'],
  ['tag-info', 'pill, Geist SemiBold 13px, padding 10px 4px, soft colour fill'],
  ['tag-filter', 'selectable pill, Geist SemiBold 14px, padding 14px 6px, selected solid/gradient'],
  ['dropdown', 'panel only, dividers, no chevron'],
  ['sticky-note', 'blue #BBC8FC, NAB grey #D8DBE0, r8, padding 36/20/20, top strip 24px, rotate .3deg'],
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
  ['green-light', '#E8EBAF'], ['green-medium', '#D5DA6D'], ['green-dark', '#A9B73C'], ['green-deep', '#5C6B24'],
  ['pink-light', '#F7CBD9'], ['pink-medium', '#F1A9C1'], ['pink-dark', '#D96A94'], ['pink-deep', '#7A3A56'],
  ['orange-light', '#FECAAA'], ['orange-medium', '#FD9E65'], ['orange-dark', '#E07B39'], ['orange-deep', '#8A4A22'],
  ['yellow-light', '#FEEABA'], ['yellow-medium', '#FDD982'], ['yellow-dark', '#F0C040'], ['yellow-deep', '#7A5E1E'],
  ['blue-light', '#DAE1FD'], ['blue-medium', '#BBC8FC'], ['blue-dark', '#7E93E0'], ['blue-deep', '#35497E'],
  ['red-light', '#FAD1D1'], ['red-medium', '#F28B8B'], ['red-dark', '#E06565'], ['red-deep', '#7A3538'],
  ['beige-light', '#EFE0CB'], ['beige-medium', '#D8BFA0'], ['beige-dark', '#B08D67'], ['beige-deep', '#6B563E'],
  // Gradients (light family, 135deg light/medium/dark; mixed in mixedGradients above)
  ['gradient-purple', 'linear-gradient(135deg, #EAE2EF, #D3CEE8, #BCB9E0)'],
  ['gradient-green', 'linear-gradient(135deg, #E8EBAF, #D5DA6D, #A9B73C)'],
  ['gradient-pink', 'linear-gradient(135deg, #F7CBD9, #F1A9C1, #D96A94)'],
  ['gradient-orange', 'linear-gradient(135deg, #FECAAA, #FD9E65, #E07B39)'],
  ['gradient-yellow', 'linear-gradient(135deg, #FEEABA, #FDD982, #F0C040)'],
  ['gradient-blue', 'linear-gradient(135deg, #DAE1FD, #BBC8FC, #7E93E0)'],
  ['gradient-red', 'linear-gradient(135deg, #FAD1D1, #F28B8B, #E06565)'],
  ['dark-mode-gradients', 'linear-gradient(180deg, deep, darkGradientMid 55%, #171A2B) per family; white and black solid #101216'],
  ['gradient-dark-purple', 'linear-gradient(180deg, #494B76, #383B5B 55%, #171A2B)'],
  ['gradient-dark-green', 'linear-gradient(180deg, #5C6B24, #434C2E 55%, #171A2B)'],
  ['gradient-dark-pink', 'linear-gradient(180deg, #7A3A56, #533149 55%, #171A2B)'],
  ['gradient-dark-orange', 'linear-gradient(180deg, #8A4A22, #5C3A2D 55%, #171A2B)'],
  ['gradient-dark-yellow', 'linear-gradient(180deg, #7A5E1E, #53452B 55%, #171A2B)'],
  ['gradient-dark-blue', 'linear-gradient(180deg, #35497E, #2D3A5F 55%, #171A2B)'],
  ['gradient-dark-red', 'linear-gradient(180deg, #7A3538, #532F39 55%, #171A2B)'],
  ['gradient-dark-beige', 'linear-gradient(180deg, #6B563E, #4B413C 55%, #171A2B)'],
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
  ['type-link', 'Geist 600, 14px, line-height 20px, #1C1F24, inline-flex gap 6px, padding 4px 0'],
  // Patterns
  ['corners', 'radius-button 8px, radius-tile 16px, radius-card 20px'],
  // Buttons
  ['button-gradient', 'Restaurants map List/Filters only: height 60px, radius 16px, padding 0 16px, Geist 600 15px, 4px gradient border (card-surface padding-box, main-gradient border-box)'],
  ['button-outline', 'white card-surface fill, 2px solid rgba(0,22,102,.1), radius 8px, padding 6px 12px, Geist 600 12px, min-height 32px, gap 6px'],
  ['filter-tabs', 'gradient outline pill: radius 999px, 3px gradient border, padding 8px 18px, Geist 600 14.5px, min-height 40px, selected fill; solid tab variant Poppins 600 14px, padding 8px 12px, min-height 32px'],
  // Menus
  ['rounded-menu', 'rounded pill menu, sliding thumb motion-rubber'],
  ['rounded-menu-toggle', 'two-option toggle variant of Rounded Menu, same pill style and sliding indicator motion-rubber, radius-pill, selected fill lighter purple #D3CEE8 in light mode'],
  // Components
  ['event-row', 'Dashboard event row: date square at start, category bar, title, location'],
  ['date-square', 'Dashboard date square at the start of the event row'],
  ['calendar', 'Dashboard calendar, her own calendar is the standard'],
  ['date-picker', 'Select date sheet, month/year lists scroll, centred row selected, Cancel/OK'],
  ['time-picker-scroll', 'Material Design 3 scroll time picker, Sarah colours/Geist'],
  ['time-picker-dial', 'Material Design 3 clock dial time picker, Sarah colours/Geist'],
  ['bottom-sheet', 'Material bottom sheet, drag handle, Save/Share/Delete actions'],
  ['switch', 'Material 3 switch, Sarah colours'],
  ['checkbox', 'Material 3 checkbox, Sarah colours'],
  ['slider', 'Material 3 slider, Sarah colours'],
  ['text-field', 'Material 3 text field, filled (inner) and outlined'],
  ['sticker-logo', 'logo 48px, radius 12px, die-cut white outline drop-shadows'],
  ['die-cut', 'drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff)'],
  ['subscription-row', 'subscription row with yearly spend'],
  ['yearly-spend', 'yearly spend figure on the subscription row'],
  ['note-card', 'white card, 1px divider border, radius 20px, padding 16px, shadow-sm'],
  ['tick-list', 'tick list inside the note card'],
  ['travel-globe', 'globe 210px circle in a 260px stage, radius 16px, pins #7E6FD0'],
  ['globe-chip', 'pill chip, background #001666, white text, padding 4px 11px'],
  ['rating-stars', 'rating stars row, gap 10px, heading Geist 700 18px'],
  ['weather', 'Melbourne weather specimen, specimen data, one consistent week scale'],
  // Carousels (exact Skills Library components, stage 340px)
  ['carousel', 'React Bits carousel, swipeable cards, five transitions, autoplay, stage min-height 340px'],
  ['film-strip-carousel', 'Memories film strip, sprocket holes, scale 1.28, stage 340px'],
  ['album-rail', 'Mewo fanned album rail, 3D turn-away sleeves, record slides out and spins, stage min-height 340px'],
  ['card-swap', 'Bencho 3D card stack, front card to the back, stage 340px'],
  ['polaroid-carousel', 'Memories stacked Polaroid pile, drag or tap a peeking frame, dots underneath, scale .74, stage 340px'],
  // Cards
  ['glass-card', 'glass card specimen (journey card)'],
  ['gradient-border-card', 'card with gradient border frame'],
  ['flip-card', 'flip card, web max-width 420px centred'],
  ['card-versions', 'Folder, Cute Pills and Map Pin versions'],
  ['folder-card', 'Memories folder 210x140px, tab #EAE2EF radius 16px top, front radius 20px, paper opens translateY(-16px) rotate(-5deg)'],
  ['cute-pills', 'Portfolio pill cards radius 24px, min-height 150px (166/172px variants), tilt -2/1.6/-1.4/2deg, hover rotate(0) translateY(-6px)'],
  ['map-pin', 'Restaurants pins coloured by type, name/cuisine/price/address card'],
  ['tab-window', 'Browser Fan tab windows 170px, radius 16px, poses translateX(-52/0/52px) rotate(-9/0/9deg), top 26px'],
  ['up-card', 'Browser Tab Card: 1px #E3E0EC border, radius 16px, white, thumb aspect 2/1 gradient #BCB9E0 to #F1A9C1, dark #1C1F24'],
  // Background animations (exact Skills Library components and props)
  ['grainient', 'colors #494B76, #6D5BD0, #BCB9E0, #F1A9C1, #FDD982'],
  ['side-rays', 'background #494B76, rayColor1 #FDD982, rayColor2 #F1A9C1'],
  ['gradient-waves', 'background #EAE2EF, horizonColor #6D5BD0, waveColor #F1A9C1, crestColor #FFFFFF'],
  ['heatwave', 'background #FFF6EC, colors #9B93D6, #BCB9E0, #F1A9C1, #FD9E65, #FDD982'],
  // Text animations (exact from the space CSS)
  ['highlight-text', 'marker swipe: padding 0 .18em, ::before top 12% bottom 6% radius 4px background var(--hl) (#FDD982 / #F1A9C1), scaleX 0 to 1, ph-swipe .7s cubic-bezier(.22,1,.36,1), second delay .25s'],
  ['underline-text', 'drawn SVG underline: stroke #A79FE0 (second #EE8FB0), stroke-width 5, round cap, dasharray 120, pu-draw .8s cubic-bezier(.22,1,.36,1), second delay .3s, bottom -.12em height .22em'],
  ['squiggly-underline', 'portfolio squiggle: 6px wave, 24x6px repeat-x SVG stroke #8B7FD4 width 2.4, padding-bottom .14em, squiggleDraw .7s ease-out, delay calc(var(--d,0ms) + 450ms)'],
  ['typing-text', 'types letter by letter, Geist 600 22px (25px from 700px), letter-spacing -0.01em, blinking cursor 1s step-end infinite'],
  ['underline-highlight', 'underline rises to highlight: linear-gradient(transparent 40%, #D5D9FC 5%), background-size auto 215%, transition background 500ms ease, hover background-position-y 100%, text #1C1F24'],
  ['gradient-text', 'Geist 800 32px, letter-spacing -0.015em, linear-gradient(90deg, #7E6FD0, #D95D8F, #E8763A, #7E6FD0), background-size 220% 100%, clip text, grad-text 4s linear infinite'],
  ['count-up', 'number counts up with formatting and decimals, Geist 800 52px, letter-spacing -0.02em, line-height 1, sub Geist 500 15px'],
  // Spaces (frame gradient per space, exact inline values)
  ['space-dashboard', '--space-frame: linear-gradient(135deg,#FD9E65,#FDD982)'],
  ['space-melbourne', '--space-frame: linear-gradient(135deg,#BCB9E0,#BBC8FC)'],
  ['space-restaurants', '--space-frame: linear-gradient(135deg,#001666,#3556C9)'],
  ['space-recipes', '--space-frame: linear-gradient(135deg,#D5DA6D,#FDD982)'],
  ['space-wishlist', '--space-frame: linear-gradient(135deg,#F1A9C1,#BCB9E0)'],
  ['space-watchlist', '--space-frame: linear-gradient(135deg,#494B76,#BCB9E0)'],
  ['space-memories', '--space-frame: linear-gradient(135deg,#EAE2EF,#F1A9C1)'],
  ['space-pokemon', '--space-frame: linear-gradient(135deg,#FDD982,#F28B8B)'],
  ['space-stickers', '--space-frame: linear-gradient(135deg,#BBC8FC,#D5DA6D)'],
  ['space-korea-packing-list', '--space-frame: linear-gradient(135deg,#F1A9C1,#BBC8FC)'],
  ['space-travel-log', '--space-frame: linear-gradient(135deg,#001666,#BBC8FC)'],
  ['space-geoguessr', '--space-frame: linear-gradient(135deg,#35497E,#BCB9E0)'],
  ['space-design-system', '--space-frame: linear-gradient(135deg,#D3CEE8,#F1A9C1)'],
];
