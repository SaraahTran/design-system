import React, { useState } from 'react';

// Copyable plain HTML/CSS snippet + when-to-use / do-don't, so exact
// component code can be copied into HTML spaces. Structure ready for
// every future component story: pass code, use, dos, donts.
export function Snippet({ code, use, dos = [], donts = [] }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch { /* clipboard unavailable */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div>
      <h2 className="ds-h2">When to use</h2>
      <p className="ds-notes" style={{ paddingLeft: 0 }}>{use}</p>
      <ul className="ds-notes">
        {dos.map((d) => <li key={d}>Do: {d}</li>)}
        {donts.map((d) => <li key={d}>Don't: {d}</li>)}
      </ul>
      <div className="ds-snippet">
        <button className="ds-copy" onClick={copy}>{copied ? 'Copied' : 'Copy HTML/CSS'}</button>
        <pre>{code}</pre>
      </div>
    </div>
  );
}
