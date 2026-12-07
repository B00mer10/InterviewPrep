import fs from 'node:fs';
import path from 'node:path';
import { bytesToHex, deriveKeyBytes, sha256Bytes, xorWithKeystream } from '../src/utils/hrVault.js';

function cleanBlockquote(lines) {
  return lines
    .map((l) => l.replace(/^\s*>\s?/, '').trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .replace(/^"|"$/g, '')
    .trim();
}

function buildDeliveryProofPills(spoken) {
  const tags = [];
  if (/9\.46|rank|topp/i.test(spoken)) tags.push('9.46 CGPA · 3x Rank 1');
  if (/BlinkIt|500\+/i.test(spoken)) tags.push('BlinkIt HR (500+ Rows)');
  if (/Praneta|51,520|24.?hour/i.test(spoken)) tags.push('Praneta Live Survey Data');
  if (/Power BI|two clean|10 charts/i.test(spoken)) tags.push('Power BI Simplicity');
  if (/NACSC CASAS/i.test(spoken)) tags.push('NACSC CASAS Portal');
  if (/Firebase/i.test(spoken)) tags.push('Firebase + AI Build');
  if (/VBA|Claude|NotebookLM|AI/i.test(spoken)) tags.push('AI & VBA Automation');
  if (/\[Company Name\]/i.test(spoken)) tags.push('Swap [Company Name] Pre-Call');
  if (tags.length === 0) tags.push('Calm, Authentic & Concise');
  return tags.slice(0, 4);
}

export function loadAndEncryptHrSection(rootDir, username, password) {
  const hrFile = path.resolve(rootDir, 'HR_Interview_Answers.md');
  const raw = fs.readFileSync(hrFile, 'utf8');
  const lines = raw.split(/\r?\n/);

  const hrQuestions = [];
  let cur = null;
  let sectionMode = null;

  const flush = () => {
    if (!cur) return;

    let spoken = '';
    let example = '';

    if (cur.qIndex === 19 && cur.optionBLines.length > 0) {
      const optA = cleanBlockquote(cur.spokenLines);
      const optB = cleanBlockquote(cur.optionBLines);
      spoken = `Option A — Try First: "${optA}" ... Option B — If pressed for a number: "${optB}"`;
      example =
        cur.notes.join(' ') ||
        'Lead with Option A to learn their budget band first; share Option B flexibly if HR insists on a number.';
    } else if (cur.qIndex === 20 && cur.askQuestions.length > 0) {
      spoken = cur.askQuestions
        .map((q, idx) => `Question ${idx + 1}: ${q.replace(/^"|"$/g, '')}`)
        .join(' ');
      example =
        'Pick 2–3 questions at the end that show curiosity about business impact, tools, and first-90-day success.';
    } else {
      spoken = cleanBlockquote(cur.spokenLines);
      example =
        cur.notes.join(' ').trim() ||
        cleanBlockquote(cur.strategyBullets).slice(0, 220) ||
        'Keep delivery relaxed and conversational (~25–45 seconds), landing clearly on your real numbers.';
    }

    const proofPills = buildDeliveryProofPills(`${spoken} ${cur.notes.join(' ')}`);
    const cues =
      cur.strategyBullets.length > 0
        ? cur.strategyBullets
        : [
            ...(cur.notes.length > 0 ? cur.notes : []),
            'Speak plainly with real project proof instead of generic buzzwords.',
            'Pause cleanly after each point so the interviewer follows effortlessly.'
          ];

    hrQuestions.push({
      num: 1000 + cur.qIndex,
      hrNum: cur.qIndex,
      isTemplate: false,
      topicId: '01',
      topicShort: 'HR Round',
      topicFull: 'HR Round Interview (Private)',
      tier: cur.qIndex <= 20 ? 'Tier 1 — Core 20 HR Questions' : 'Tier 2 — Role Fit & Logistics',
      subtopic: `HR Q${cur.qIndex}`,
      title: cur.title,
      spoken,
      example,
      slideType: 'hr',
      hrMeta: {
        strategyHeading: cur.strategyLabel || 'Delivery Strategy & Key Anchors',
        cues,
        proofPills
      }
    });
  };

  for (const line of lines) {
    const hMatch = line.match(/^#{2,3}\s+(\d+)\.\s+(.+?)(?:\s+\(#\d+\))?\s*$/);
    if (hMatch) {
      flush();
      cur = {
        qIndex: Number(hMatch[1]),
        title: hMatch[2].trim(),
        strategyLabel: '',
        strategyBullets: [],
        spokenLines: [],
        optionBLines: [],
        askQuestions: [],
        notes: []
      };
      sectionMode = null;
      continue;
    }
    if (!cur) continue;
    if (/^##\s+Quick 2-Minute Prep/i.test(line)) {
      flush();
      cur = null;
      break;
    }

    if (/^\s*-\s+\*\*Richard McMunn/.test(line)) {
      sectionMode = 'strategy';
      cur.strategyLabel = line
        .replace(/^\s*-\s+\*\*/, '')
        .replace(/\*\*.*$/, '')
        .replace(/:$/, '')
        .trim();
      continue;
    }
    if (/^\s*-\s+\*\*Model Spoken Answer\s+—\s+Option B/i.test(line)) {
      sectionMode = 'optionB';
      continue;
    }
    if (/^\s*-\s+\*\*Model Spoken Answer/i.test(line)) {
      sectionMode = 'spoken';
      continue;
    }
    if (/^\s*-\s+\*\*Top 3 Sharp/i.test(line)) {
      sectionMode = 'askList';
      continue;
    }
    if (/^\s*-\s+\*\*Quick (?:Note|Example):\*\*/i.test(line)) {
      sectionMode = 'note';
      const txt = line.replace(/^\s*-\s+\*\*Quick (?:Note|Example):\*\*\s*/i, '').trim();
      if (txt) cur.notes.push(txt);
      continue;
    }
    if (/^>\s*\*\*24-Hour Prep Checklist/i.test(line)) {
      cur.notes.push(line.replace(/^>\s*/, '').trim());
      sectionMode = null;
      continue;
    }
    if (line.trim() === '---') {
      sectionMode = null;
      continue;
    }

    if (sectionMode === 'strategy' && /^\s*-\s+/.test(line)) {
      cur.strategyBullets.push(line.replace(/^\s*-\s+/, '').trim());
    } else if (sectionMode === 'spoken' && /^\s*>/.test(line)) {
      cur.spokenLines.push(line);
    } else if (sectionMode === 'optionB' && /^\s*>/.test(line)) {
      cur.optionBLines.push(line);
    } else if (sectionMode === 'askList' && /^\s*\d+\.\s+/.test(line)) {
      cur.askQuestions.push(line.replace(/^\s*\d+\.\s+/, '').trim());
    }
  }
  flush();

  if (hrQuestions.length !== 40) {
    throw new Error(`Expected 40 HR questions from HR_Interview_Answers.md, got ${hrQuestions.length}`);
  }

  const verifyBytes = sha256Bytes(new TextEncoder().encode(`verify::${username}::${password}`));
  const hrAuthHash = bytesToHex(verifyBytes);
  const keyBytes = deriveKeyBytes(username, password);
  const plainBytes = new TextEncoder().encode(JSON.stringify(hrQuestions));
  const cipherBytes = xorWithKeystream(plainBytes, keyBytes);
  const hrEncryptedBlob = Buffer.from(cipherBytes).toString('base64');

  return {
    hrMeta: {
      id: '01',
      shortTitle: 'HR Round',
      fullTitle: 'HR Round Interview',
      seal: '面接',
      accent: '#C84B31',
      count: hrQuestions.length,
      firstNum: hrQuestions[0].num,
      lastNum: hrQuestions[hrQuestions.length - 1].num,
      locked: true
    },
    hrAuthHash,
    hrEncryptedBlob,
    count: hrQuestions.length
  };
}
