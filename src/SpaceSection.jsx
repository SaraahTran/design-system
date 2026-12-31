import React, { useEffect, useRef } from 'react';
import { spaceData } from './space/sections.js';
import { runSpaceScript } from './space/pageScript.js';
import { Snippet } from './Snippet.jsx';

// Renders one exact section (or one exact card) from Sarah's Design
// System space markup, then runs the space's own script so every
// specimen stays interactive. Tokens are combined in each section
// (token labels + long-spec dropdowns are in the markup itself);
// there is no separate Tokens story. src/tokens.js stays the
// behind-the-scenes single source for CSS variables.
export function SpaceHtml({ html, snippet }) {
  const ref = useRef(null);
  useEffect(() => {
    try { runSpaceScript(); } catch (e) { console.error('space script', e); }
    window.__dsSyncModeUI?.();
  }, [html]);
  return (
    <div className="sb-space-wrap" ref={ref}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {snippet ? <Snippet {...snippet} /> : null}
      <div dangerouslySetInnerHTML={{ __html: spaceData.overlays }} />
    </div>
  );
}
export const section = (id) => () => <SpaceHtml html={spaceData.sections[id]} />;
export const card = (cards, name, snippet) => () => {
  const c = cards.find((x) => x.name === name);
  // Wrap card in its section shell so section-scoped CSS/JS hooks apply.
  const secId = cards === spaceData.buttonCards ? 'buttons' : 'components';
  const html = `<section id="${secId}"><div class="${secId === 'buttons' ? 'btn-grid' : ''}">${c.html}</div></section>`;
  return <SpaceHtml html={html} snippet={snippet && { ...snippet, code: snippet.code || c.html }} />;
};
