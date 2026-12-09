import React from 'react';

function renderInlineItalic(text, keyPrefix) {
  const parts = [];
  const regex = /(\*[^*]+\*)/g;
  let last = 0;
  let m;
  let k = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(<em key={`${keyPrefix}-i-${k++}`}>{m[0].slice(1, -1)}</em>);
    last = regex.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function restoreCodeTokens(node, codeMap, keyPrefix) {
  if (typeof node === 'string') {
    const segs = node.split(/(\u0000CODE\d+\u0000)/g);
    if (segs.length === 1) return node;
    return segs.map((seg, idx) => {
      const m = seg.match(/^\u0000CODE(\d+)\u0000$/);
      if (!m) return seg;
      return (
        <code key={`${keyPrefix}-c-${idx}`} className="inline-code">
          {codeMap[Number(m[1])]}
        </code>
      );
    });
  }
  if (Array.isArray(node)) {
    return node.map((child, idx) => restoreCodeTokens(child, codeMap, `${keyPrefix}-${idx}`));
  }
  if (React.isValidElement(node) && node.props?.children) {
    return React.cloneElement(node, {
      children: restoreCodeTokens(node.props.children, codeMap, `${keyPrefix}-el`)
    });
  }
  return node;
}

/**
 * Parses markdown **bold**, *italic*, and `inline code` safely so asterisks inside
 * inline code (like `SQL*Plus` or `COUNT(*)`) never break bold/italic delimiters.
 */
export function RichText({ text }) {
  if (!text) return null;

  const codeMap = [];
  const safeText = String(text).replace(/`([^`]+)`/g, (_, inner) => {
    const idx = codeMap.push(inner) - 1;
    return `\u0000CODE${idx}\u0000`;
  });

  const nodes = [];
  const boldRegex = /\*\*([^*]+)\*\*/g;
  let lastIdx = 0;
  let match;
  let bKey = 0;

  while ((match = boldRegex.exec(safeText)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(...renderInlineItalic(safeText.slice(lastIdx, match.index), `p-${bKey}`));
    }
    nodes.push(
      <strong key={`b-${bKey}`}>
        {renderInlineItalic(match[1], `bi-${bKey}`)}
      </strong>
    );
    bKey++;
    lastIdx = boldRegex.lastIndex;
  }

  if (lastIdx < safeText.length) {
    nodes.push(...renderInlineItalic(safeText.slice(lastIdx), 'tail'));
  }

  return <>{restoreCodeTokens(nodes, codeMap, 'rt')}</>;
}
