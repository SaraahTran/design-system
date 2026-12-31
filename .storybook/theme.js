import { create } from 'storybook/theming';

// Sarah Tran Design System — exact specimen values.
// Purple #EAE2EF / #D3CEE8 / #BCB9E0, dark panels #24273A / #1E2030 / #2F3148,
// headings #1C1F24, Geist.
const lightTheme = create({
  base: 'light',
  brandTitle: 'Sarah Tran Design System',
  brandUrl: './',
  // Text/SVG mark in her colours — no AI-generated logo image.
  brandImage:
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="44" viewBox="0 0 220 44">
        <rect x="2" y="6" width="32" height="32" rx="10" fill="#D3CEE8"/>
        <rect x="10" y="14" width="16" height="16" rx="5" fill="#BCB9E0"/>
        <text x="44" y="21" font-family="Geist, sans-serif" font-size="15" font-weight="700" fill="#1C1F24">Sarah Tran</text>
        <text x="44" y="37" font-family="Geist, sans-serif" font-size="13" font-weight="600" fill="#494B76">Design System</text>
      </svg>`
    ),
  brandTarget: '_self',

  colorPrimary: '#BCB9E0',
  colorSecondary: '#494B76',

  appBg: '#EAE2EF',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#D3CEE8',
  appBorderRadius: 16,

  fontBase: '"Geist", sans-serif',
  fontCode: '"Geist", monospace',

  textColor: '#1C1F24',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#494B76',

  barTextColor: '#494B76',
  barSelectedColor: '#1C1F24',
  barHoverColor: '#1C1F24',
  barBg: '#FFFFFF',

  buttonBg: '#D3CEE8',
  buttonBorder: '#BCB9E0',
  booleanBg: '#EAE2EF',
  booleanSelectedBg: '#D3CEE8',
  inputBg: '#FFFFFF',
  inputBorder: '#D3CEE8',
  inputTextColor: '#1C1F24',
  inputBorderRadius: 12,
});

const darkTheme = create({
  base: 'dark',
  brandTitle: 'Sarah Tran Design System',
  brandUrl: './',
  brandImage:
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="44" viewBox="0 0 220 44">
        <rect x="2" y="6" width="32" height="32" rx="10" fill="#D3CEE8"/>
        <rect x="10" y="14" width="16" height="16" rx="5" fill="#C6A0F6"/>
        <text x="44" y="21" font-family="Geist, sans-serif" font-size="15" font-weight="700" fill="#EAE2EF">Sarah Tran</text>
        <text x="44" y="37" font-family="Geist, sans-serif" font-size="13" font-weight="600" fill="#D3CEE8">Design System</text>
      </svg>`
    ),
  brandTarget: '_self',
  colorPrimary: '#C6A0F6',
  colorSecondary: '#D3CEE8',
  appBg: '#1E2030',
  appContentBg: '#24273A',
  appPreviewBg: '#1E2030',
  appBorderColor: '#2F3148',
  appBorderRadius: 16,
  fontBase: '"Geist", sans-serif',
  fontCode: '"Geist", monospace',
  textColor: '#EAE2EF',
  textInverseColor: '#1E2030',
  textMutedColor: '#D3CEE8',
  barTextColor: '#D3CEE8',
  barSelectedColor: '#EAE2EF',
  barHoverColor: '#EAE2EF',
  barBg: '#24273A',
  buttonBg: '#2F3148',
  buttonBorder: '#494B76',
  booleanBg: '#1E2030',
  booleanSelectedBg: '#494B76',
  inputBg: '#1E2030',
  inputBorder: '#2F3148',
  inputTextColor: '#EAE2EF',
  inputBorderRadius: 12,
});

export { lightTheme, darkTheme };
export default lightTheme;
