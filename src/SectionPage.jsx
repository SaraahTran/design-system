import React, { useEffect, useState } from 'react';
import { addons } from 'storybook/preview-api';
import { DARK_MODE_EVENT_NAME } from 'storybook-dark-mode';
import { SpaceHtml } from './SpaceSection.jsx';
import { spaceData } from './space/sections.js';
import { Snippet } from './Snippet.jsx';
import { themes } from './tokens.js';

const buttonNotes = {
  'Medium purple button': { use: 'Main action in a space, colour follows the main colour theme.', dos: ['solid theme colour', 'radius 8, min-height 48', 'wrap or long'], donts: ['gradient', 'black except white/black theme', 'blue text'] },
  'Light purple button': { use: 'Second action beside primary.', dos: ['solid light theme colour', 'radius 8, min-height 48'], donts: ['gradient', 'competing with primary'] },
  'Gradient button': { use: 'Restaurants map List / Filters floating chrome only.', dos: ['map chrome only'], donts: ['general buttons'] },
  'Small grey outline button': { use: 'Quiet utility actions like Pull, Push, Expand all.', dos: ['small utility actions'], donts: ['main actions', 'small grey text elsewhere'] },
  'Filter tabs': { use: 'Filtering a list, gradient outline or solid per space.', dos: ['one selected state clear', 'Poppins in filter tabs'], donts: ['caps or letter-spacing'] },
};
const tagNotes = {
  'Sale tag': { use: 'Sale and discount labels only.', dos: ['red fill, white text', 'pill shape'], donts: ['general labels'] },
  'Status tag': { use: 'Service and subscription status, colour is the status.', dos: ['Geist Bold 12px', 'padding 4px 12px'], donts: ['decorative labels'] },
  'Info tag': { use: 'Rating, time, difficulty and price facts on a card.', dos: ['soft colour fill', 'Geist SemiBold 13px'], donts: ['tappable actions'] },
  'Filter tag': { use: 'Selectable filters, one selected state clear.', dos: ['selected solid or gradient fill', 'Geist SemiBold 14px'], donts: ['caps or letter-spacing'] },
};

// One flat page per section: whole section, all types on the page,
// copyable snippet per type for Buttons and Tags. No All entry.
export function SectionPage({ id }) {
  const [dark, setDark] = useState(false);
  const [themeName, setThemeName] = useState('Purple');
  useEffect(() => {
    const channel = addons.getChannel();
    const onDark = (value) => setDark(Boolean(value));
    const onGlobals = (payload) => {
      const globals = payload?.globals || payload || {};
      if (globals.theme) setThemeName(globals.theme);
    };
    channel.on(DARK_MODE_EVENT_NAME, onDark);
    channel.on('globalsUpdated', onGlobals);
    channel.on('setGlobals', onGlobals);
    channel.on('updateGlobals', onGlobals);
    return () => {
      channel.off(DARK_MODE_EVENT_NAME, onDark);
      channel.off('globalsUpdated', onGlobals);
      channel.off('setGlobals', onGlobals);
      channel.off('updateGlobals', onGlobals);
    };
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const theme = themes.find((t) => t.name === themeName) || themes[0];
    document.documentElement.setAttribute('data-main-theme', theme.id);
    window.__dsSyncModeUI?.();
  }, [dark, themeName]);
  const cards = id === 'buttons' ? spaceData.buttonCards : id === 'tags' ? (spaceData.tagCards || []) : [];
  const notes = id === 'buttons' ? buttonNotes : tagNotes;
  return (
    <div className="ds-root" data-mode={dark ? 'dark' : 'light'}>
      <SpaceHtml html={spaceData.sections[id]} />
      {cards.map((c) => (
        <div key={c.name} className="sb-space-wrap" style={{ paddingTop: 0 }}>
          <h2 className="ds-h2">{c.name}</h2>
          <Snippet code={c.html} {...(notes[c.name] || { use: c.name, dos: [], donts: [] })} />
        </div>
      ))}
    </div>
  );
}
