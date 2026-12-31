import React, { useEffect } from 'react';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { useDarkMode } from 'storybook-dark-mode';
import { lightTheme, darkTheme } from './theme.js';
import '../src/tokens.css';
import '../src/design-system.css';
import '../src/space/space.css';
import { themes } from '../src/tokens.js';

// Sidebar mirrors Sarah's Design System space 11 sections in order.
// No Light/Dark story entries and no Tokens section: mode is the
// dark-mode toolbar toggle, colour is the addon-themes toolbar,
// tokens are combined into each section with each specimen.
function ModeWrapper({ children }) {
  const dark = useDarkMode();
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-mode-source', 'saved');
    window.__dsSyncModeUI?.();
  }, [dark]);
  useEffect(() => {
    const obs = new MutationObserver(() => window.__dsSyncModeUI?.());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-main-theme'] });
    return () => obs.disconnect();
  }, []);
  return <div className="ds-root" data-mode={dark ? 'dark' : 'light'}>{children}</div>;
}
const preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: Object.fromEntries(themes.map((t) => [t.name, t.id])),
      defaultTheme: 'Purple',
      attributeName: 'data-main-theme',
    }),
    (Story) => (<ModeWrapper><Story /></ModeWrapper>),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: { theme: lightTheme },
    a11y: { test: 'todo' },
    darkMode: { current: 'light', light: lightTheme, dark: darkTheme, stylePreview: true },
    options: { storySort: { order: ['Colours','Gradients','Backgrounds','Typography','Patterns','Buttons','Search','Tags','Components','Cards','Menus','Animations','Spaces'] } },
  },
};
export default preview;
