// Generates src/tokens.css (CSS variables per colour theme) from
// src/tokens.js, the single source of truth. Run before build/dev.
import { writeFileSync } from 'fs';
import { themes, typographyTokens, shape, motion } from '../src/tokens.js';

const blocks = themes.map((t) => {
  const wash = t.id === 'white'
    ? 'linear-gradient(180deg,#F6F6F8 0%,#FAFAFB 45%,#FFFFFF 100%)'
    : `linear-gradient(180deg,${t.light} 0%,${t.lightWashMid} 45%,#FFFFFF 100%)`;
  const inner = t.id === 'purple' ? '#F6F6FB' : t.id === 'white' ? '#F6F6F8'
    : `color-mix(in srgb,${t.light} 38%,#FFFFFF)`;
  const raised = t.id === 'purple' ? '#F1F0F6' : t.id === 'white' ? '#F6F6F8'
    : `color-mix(in srgb,${t.light} 62%,#FFFFFF)`;
  const frame = t.id === 'purple' ? '#D9D6EC' : t.id === 'white'
    ? 'color-mix(in srgb,#5F6566 32%,#FFFFFF)'
    : `color-mix(in srgb,${t.medium} 55%,#FFFFFF)`;
  return `:root[data-main-theme='${t.id}'] .ds-root {
  --main-light:${t.light}; --main-medium:${t.medium}; --main-dark:${t.dark}; --main-deep:${t.deep};
  --dark-heading:${t.darkHeading}; --dark-accent:${t.darkAccent}; --dark-accent-text:${t.darkAccentText}; --dark-accent-2:${t.darkAccent2};
  --light-gradient:${wash};
  --primary-light:${t.primary}; --secondary-light:${t.secondary};
  --inner-light:${inner};
  --raised-light:${raised};
  --frame-light:${frame};
}`;
});

// Typography tokens: one token per style, Web size on :root,
// Mobile size on the same token below 900px (Sarah, 1 Jan 2027).
const typeTokens = typographyTokens.filter((t) => t.web);
const typeBlock = `:root {\n${typeTokens.map((t) => `  --${t.token}: ${t.web.fontSize}; --${t.token}-line-height: ${t.web.lineHeight};`).join('\n')}\n}\n@media (max-width: 899px) {\n  :root {\n${typeTokens.map((t) => `    --${t.token}: ${t.mobile.fontSize}; --${t.token}-line-height: ${t.mobile.lineHeight};`).join('\n')}\n  }\n}`;

// Radius + dropdown motion tokens (Sarah, 1 Jan 2027): the
// CSS-valued shape/motion tokens, emitted as custom
// properties so component CSS can use var(--radius-pill),
// var(--radius-squarish), var(--motion-dropdown-duration)
// and var(--motion-dropdown-easing) exactly as the space does.
const cssVarTokens = [
  ...shape.filter(([name]) => name.startsWith('radius-')),
  ...motion.filter(([name]) => name.startsWith('motion-dropdown-')),
];
const varBlock = `:root {\n${cssVarTokens.map(([name, value]) => `  --${name}: ${value};`).join('\n')}\n}`;

writeFileSync(
  new URL('../src/tokens.css', import.meta.url),
  `/* GENERATED from src/tokens.js by scripts/generate-tokens-css.mjs. Do not edit. */\n${typeBlock}\n${varBlock}\n${blocks.join('\n')}\n`
);
console.log('src/tokens.css generated from src/tokens.js');
