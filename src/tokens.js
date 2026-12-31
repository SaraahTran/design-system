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
  { id: 'yellow', primary: '#FDD982', secondary: '#FEEABA', darkGradientMid: '#53452B', name: 'Yellow', light: '#FEEABA', medium: '#FDD982', dark: '#E0AC3A', deep: '#7A5E1E',
    darkHeading: '#FEEABA', darkAccent: '#E0AC3A', darkAccentText: '#FEEABA', darkAccent2: '#FEEABA',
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
