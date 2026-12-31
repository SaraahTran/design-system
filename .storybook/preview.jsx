import React, { useEffect, useState } from 'react';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { addons } from 'storybook/preview-api';
import { DARK_MODE_EVENT_NAME } from 'storybook-dark-mode';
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
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const channel = addons.getChannel();
    const onDark = (value) => setDark(Boolean(value));
    channel.on(DARK_MODE_EVENT_NAME, onDark);
    return () => channel.off(DARK_MODE_EVENT_NAME, onDark);
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-mode-source', 'saved');
    if (!document.documentElement.getAttribute('data-main-theme')) {
      document.documentElement.setAttribute('data-main-theme', themes[0].id);
    }
    window.__dsSyncModeUI?.();
  }, [dark]);
  useEffect(() => {
    const obs = new MutationObserver(() => window.__dsSyncModeUI?.());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-main-theme'] });
    return () => obs.disconnect();
  }, []);
  return <div className="ds-root" data-mode={dark ? 'dark' : 'light'}>{children}</div>;
}
const themeDecorator = withThemeByDataAttribute({
  themes: Object.fromEntries(themes.map((t) => [t.name, t.id])),
  defaultTheme: 'Purple',
  attributeName: 'data-main-theme',
});
const preview = {
  decorators: [
    // addon-themes calls Storybook preview hooks, which Docs
    // pages do not provide. Skip it in Docs view; SectionPage
    // listens to the globals channel and sets the attribute.
    (Story, context) => (context.viewMode === 'docs' ? <Story /> : themeDecorator(Story, context)),
    (Story) => (<ModeWrapper><Story /></ModeWrapper>),
  ],
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        tablet: { name: 'Tablet', styles: { width: '820px', height: '1180px' }, type: 'tablet' },
        tabletLandscape: { name: 'Tablet landscape', styles: { width: '1180px', height: '820px' }, type: 'tablet' },
        desktop: { name: 'Desktop', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
      },
    },
    docs: { theme: lightTheme },
    a11y: { test: 'todo' },
    darkMode: { current: 'light', light: lightTheme, dark: darkTheme, stylePreview: true },
    options: { storySort: { order: ['Colours','Gradients','Backgrounds','Typography','Patterns','Buttons','Search','Tags','Components','Cards','Menus','Background Animations','Text Animations','Spaces'] } },
  },
};
export default preview;
