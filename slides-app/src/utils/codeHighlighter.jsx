import React from 'react';

const SQL_KW_RE =
  /\b(CREATE|USER|IDENTIFIED|TABLESPACE|QUOTA|UNLIMITED|ALTER|SESSION|CONTAINER|GRANT|CONNECT|RESOURCE|TABLE|CONSTRAINT|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|NOT|NULL|CHECK|DEFAULT|ON|DELETE|SET|CASCADE|SELECT|FROM|WHERE|AND|OR|IN|BETWEEN|LIKE|IS|ORDER|BY|ASC|DESC|NULLS|LAST|FIRST|DISTINCT|FETCH|NEXT|ROWS|ONLY|OFFSET|PERCENT|INSERT|INTO|VALUES|UPDATE|TRUNCATE|DROP|ADD|MODIFY|RENAME|COLUMN|TO|FLASHBACK|BEFORE|PURGE|GROUP|HAVING|ROLLUP|CUBE|INNER|LEFT|RIGHT|FULL|OUTER|JOIN|CROSS|UNION|ALL|INTERSECT|MINUS|EXISTS|ANY|WITH|AS|OVER|PARTITION|CASE|WHEN|THEN|ELSE|END|MERGE|USING|MATCHED|COMMIT|ROLLBACK|SAVEPOINT|REVOKE|VIEW|SYNONYM|SEQUENCE|START|INCREMENT|MAXVALUE|INDEX|EXPLAIN|PLAN|FOR|DESC|SHOW|RECYCLEBIN|NOVALIDATE|DISABLE|ENABLE)\b/g;

const PY_KW_RE =
  /\b(import|from|as|def|return|yield|for|in|if|elif|else|with|True|False|None|and|or|not|print|list|zip|range|open|next|len|str|int|float|np|pd|plt|sns|df)\b/g;

const XL_KW_RE =
  /\b(XLOOKUP|XMATCH|VLOOKUP|HLOOKUP|LOOKUP|INDEX|MATCH|CHOOSE|ADDRESS|ROW|COLUMN|ROWS|COLUMNS|INDIRECT|OFFSET|GETPIVOTDATA|FILTER|SORTBY|SORT|UNIQUE|SEQUENCE|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|VSTACK|HSTACK|TOCOL|TOROW|WRAPROWS|WRAPCOLS|EXPAND|RANDARRAY|LET|LAMBDA|MAP|BYROW|BYCOL|REDUCE|SCAN|SUMPRODUCT|SUMIFS|SUMIF|SUM|PRODUCT|SUBTOTAL|AGGREGATE|AVERAGEIFS|AVERAGEIF|AVERAGE|COUNTIFS|COUNTIF|COUNTBLANK|COUNTA|COUNT|MAXIFS|MINIFS|MAX|MIN|LARGE|SMALL|RANK\.EQ|MEDIAN|MODE\.SNGL|STDEV\.S|STDEV\.P|CORREL|PERCENTILE\.INC|QUARTILE\.INC|FREQUENCY|ROUNDUP|ROUNDDOWN|MROUND|CEILING\.MATH|FLOOR\.MATH|ROUND|INT|TRUNC|ABS|SIGN|MOD|QUOTIENT|POWER|SQRT|PI|RANDBETWEEN|RAND|TEXTBEFORE|TEXTAFTER|TEXTSPLIT|TEXTJOIN|CONCATENATE|CONCAT|SUBSTITUTE|REPLACE|LEFT|RIGHT|MID|LEN|FIND|SEARCH|TRIM|CLEAN|UPPER|LOWER|PROPER|TEXT|VALUE|EXACT|CHAR|UNICHAR|REPT|IFERROR|IFNA|IFS|IF|SWITCH|AND|OR|NOT|XOR|ISBLANK|ISNUMBER|ISTEXT|ISERROR|ISERR|ISFORMULA|ERROR\.TYPE|NA|CELL|TYPE|NETWORKDAYS\.INTL|NETWORKDAYS|WORKDAY\.INTL|WORKDAY|WEEKDAY|WEEKNUM|ISOWEEKNUM|DATEDIF|DAYS|DATE|YEAR|MONTH|DAY|TODAY|NOW|EDATE|EOMONTH|TIME|HOUR|MINUTE|SECOND|PMT|PV|FV|RATE|NPER|XNPV|NPV|XIRR|IRR|DCOUNT|DCOUNTA|DSUM|DAVERAGE|DGET|TRUE|FALSE)\b/g;

function highlightChunkWithRegex(chunk, regex, clsName, lineKey, keyOffset, parts) {
  let last = 0;
  let match;
  let k = keyOffset;
  regex.lastIndex = 0;
  while ((match = regex.exec(chunk)) !== null) {
    if (match.index > last) parts.push(chunk.slice(last, match.index));
    parts.push(
      <span key={`${lineKey}-kw-${k++}`} className={clsName}>
        {match[0]}
      </span>
    );
    last = regex.lastIndex;
  }
  if (last < chunk.length) parts.push(chunk.slice(last));
  return k;
}

function renderCommentAndStrings(line, lineKey, commentMarker, stringRegex, kwRegex, kwClass) {
  if (!line) return ' ';
  const commentIdx = line.indexOf(commentMarker);
  const main = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const comment = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const strTokens = [];
  const withPlaceholders = main.replace(stringRegex, (m) => {
    const idx = strTokens.push(m) - 1;
    return `\u0000S${idx}\u0000`;
  });

  const parts = [];
  const tokenRe = /(\u0000S\d+\u0000)/g;
  let last = 0;
  let match;
  let k = 0;

  while ((match = tokenRe.exec(withPlaceholders)) !== null) {
    if (match.index > last) {
      k = highlightChunkWithRegex(withPlaceholders.slice(last, match.index), kwRegex, kwClass, lineKey, k, parts);
    }
    const idx = Number(match[0].slice(2, -1));
    parts.push(
      <span key={`${lineKey}-str-${k++}`} className="sql-hl-str">
        {strTokens[idx]}
      </span>
    );
    last = tokenRe.lastIndex;
  }
  if (last < withPlaceholders.length) {
    highlightChunkWithRegex(withPlaceholders.slice(last), kwRegex, kwClass, lineKey, k, parts);
  }

  if (comment) {
    parts.push(
      <span key={`${lineKey}-cmt`} className="sql-hl-cmt">
        {comment}
      </span>
    );
  }
  return parts;
}

export function renderSqlLine(line, lineKey) {
  return renderCommentAndStrings(line, lineKey, '--', /'([^']*)'/g, SQL_KW_RE, 'sql-hl-kw');
}

export function renderPythonLine(line, lineKey) {
  return renderCommentAndStrings(line, lineKey, '#', /("([^"\\]|\\.)*"|'([^'\\]|\\.)*')/g, PY_KW_RE, 'py-hl-kw');
}

export function renderExcelLine(line, lineKey) {
  return renderCommentAndStrings(line, lineKey, '# ', /"([^"\\]|\\.)*"/g, XL_KW_RE, 'xl-hl-kw');
}
