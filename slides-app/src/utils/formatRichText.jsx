import React from 'react';

function renderInlineCodeAndItalic(text, keyPrefix) {
  const parts = [];
  const regex = /(`[^`]+`|\*[^*]+\*)/g;
  let last = 0;
  let m;
  let k = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('`') && tok.endsWith('`')) {
      parts.push(
        <code key={`${keyPrefix}-c-${k++}`} className="inline-code">
          {tok.slice(1, -1)}
        </code>
      );
    } else {
      parts.push(<em key={`${keyPrefix}-i-${k++}`}>{tok.slice(1, -1)}</em>);
    }
    last = regex.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/**
 * Recursively parses markdown bold (**...**), inline code (`...`), and italic (*...*)
 * so nested combinations like **`ON`** or **`FIXED` LOD** render cleanly.
 */
export function RichText({ text }) {
  if (!text) return null;
  const nodes = [];
  const boldRegex = /\*\*([^*]+)\*\*/g;
  let lastIdx = 0;
  let match;
  let bKey = 0;

  while ((match = boldRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(...renderInlineCodeAndItalic(text.slice(lastIdx, match.index), `p-${bKey}`));
    }
    nodes.push(
      <strong key={`b-${bKey}`}>
        {renderInlineCodeAndItalic(match[1], `bi-${bKey}`)}
      </strong>
    );
    bKey++;
    lastIdx = boldRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    nodes.push(...renderInlineCodeAndItalic(text.slice(lastIdx), 'tail'));
  }

  return <>{nodes}</>;
}
