import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEC_02_03_SPECS } from './specs/sec02_03.mjs';
import { SEC_04_05_SPECS } from './specs/sec04_05.mjs';
import { SEC_06_07_SPECS } from './specs/sec06_07.mjs';
import { SEC_08_10_SPECS } from './specs/sec08_10.mjs';
import { CODE_OUTPUTS } from './specs/codeOutputs.mjs';
import { loadAndEncryptHrSection } from './parseHrQuestions.mjs';
import { buildPublicHrTemplatesTopic } from './hrTemplates.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const SECTIONS_DIR = path.resolve(__dirname, '../../sections');
const OUT_FILE = path.resolve(__dirname, '../src/data/deckData.json');

const TOPIC_META = {
  '02': { id: '02', shortTitle: 'Fundamentals', fullTitle: 'Data Analytics Fundamentals', seal: '基礎', accent: '#355070' },
  '03': { id: '03', shortTitle: 'AI & GenAI', fullTitle: 'Artificial Intelligence & GenAI', seal: '知能', accent: '#C84B31' },
  '04': { id: '04', shortTitle: 'Machine Learning', fullTitle: 'Machine Learning', seal: '機械', accent: '#4F775A' },
  '05': { id: '05', shortTitle: 'Python', fullTitle: 'Python Programming', seal: '蛇', accent: '#355070' },
  '06': { id: '06', shortTitle: 'SQL', fullTitle: 'SQL & Relational Databases', seal: '検索', accent: '#B45309' },
  '07': { id: '07', shortTitle: 'Excel', fullTitle: 'Microsoft Excel', seal: '表計算', accent: '#4F775A' },
  '08': { id: '08', shortTitle: 'Power BI', fullTitle: 'Microsoft Power BI & DAX', seal: '可視', accent: '#C84B31' },
  '09': { id: '09', shortTitle: 'Tableau', fullTitle: 'Tableau Analytics', seal: '図表', accent: '#355070' },
  '10': { id: '10', shortTitle: 'R', fullTitle: 'R Programming & Stats', seal: '統計', accent: '#4F775A' }
};

const ALL_VISUALS = {
  ...SEC_02_03_SPECS,
  ...SEC_04_05_SPECS,
  ...SEC_06_07_SPECS,
  ...SEC_08_10_SPECS
};

const files = fs
  .readdirSync(SECTIONS_DIR)
  .filter((f) => f.endsWith('.md') && !f.startsWith('01_'))
  .sort();

const questions = [];
const topics = [];

for (const file of files) {
  const topicId = file.slice(0, 2);
  const meta = TOPIC_META[topicId];
  if (!meta) throw new Error(`Unknown topic id in filename: ${file}`);

  const raw = fs.readFileSync(path.join(SECTIONS_DIR, file), 'utf8');
  const lines = raw.split(/\r?\n/);

  let tier = '';
  let subtopic = '';
  const secQuestions = [];
  let cur = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^##\s+/.test(line)) {
      tier = line.replace(/^##\s+/, '').trim();
      continue;
    }
    if (/^###\s+/.test(line)) {
      subtopic = line.replace(/^###\s+/, '').trim();
      continue;
    }
    const qm = line.match(/^- \[[x ]\] \*\*(\d+)\.\*\*\s+(.+)$/);
    if (qm) {
      if (cur) secQuestions.push(cur);
      cur = {
        num: Number(qm[1]),
        topicId,
        topicShort: meta.shortTitle,
        topicFull: meta.fullTitle,
        tier,
        subtopic: subtopic.replace(/^[A-Z]\.\s+/, ''),
        title: qm[2].trim(),
        spoken: '',
        example: '',
        snippetLabel: '',
        snippetLang: '',
        snippetCode: ''
      };
      continue;
    }
    if (!cur) continue;

    const sm = line.match(/^\s{2,}-\s+\*\*Spoken Answer:\*\*\s*(.*)$/);
    if (sm) {
      cur.spoken = sm[1].trim();
      continue;
    }
    const em = line.match(/^\s{2,}-\s+\*\*Easy Example:\*\*\s*(.*)$/);
    if (em) {
      cur.example = em[1].trim();
      continue;
    }
    const nm = line.match(/^\s{2,}-\s+\*\*([^:*]+):\*\*\s*(.*)$/);
    if (nm) {
      cur.snippetLabel = nm[1].trim();
      let j = i + 1;
      while (j < lines.length && lines[j].trim() === '') j++;
      if (j < lines.length && /^\s*```(.*)$/.test(lines[j])) {
        cur.snippetLang = lines[j].replace(/^\s*```/, '').trim();
        j++;
        const codeLines = [];
        while (j < lines.length && !/^\s*```\s*$/.test(lines[j])) {
          codeLines.push(lines[j].replace(/^\s{4}/, ''));
          j++;
        }
        cur.snippetCode = codeLines.join('\n');
        i = j;
      }
      continue;
    }
  }
  if (cur) secQuestions.push(cur);

  topics.push({
    ...meta,
    count: secQuestions.length,
    firstNum: secQuestions[0]?.num,
    lastNum: secQuestions[secQuestions.length - 1]?.num
  });
  questions.push(...secQuestions);
}

// Attach bespoke visual specs / code outputs and assert 100% coverage
const missingVisuals = [];
const missingCode = [];
let diagramCount = 0;
let codeCount = 0;

for (const q of questions) {
  const isCodeSlide = Boolean(q.snippetCode && q.snippetLang !== 'text');
  if (isCodeSlide) {
    codeCount++;
    const co = CODE_OUTPUTS[q.num];
    if (!co || !co.svgSpec) missingCode.push(q.num);
    q.slideType = 'code';
    q.codeMeta = co || null;
  } else {
    diagramCount++;
    const vis = ALL_VISUALS[q.num];
    if (!vis) missingVisuals.push(q.num);
    q.slideType = 'diagram';
    q.visual = vis || null;
  }
}

if (missingVisuals.length > 0 || missingCode.length > 0) {
  console.error('Missing visual specs:', missingVisuals);
  console.error('Missing code outputs:', missingCode);
  process.exit(1);
}

const publicHrTemplates = buildPublicHrTemplatesTopic();
topics.push(publicHrTemplates.topic);
questions.push(...publicHrTemplates.questions);

const hrUser = process.env.HR_VAULT_USER;
const hrPass = process.env.HR_VAULT_PASS;
if (!hrUser || !hrPass) {
  throw new Error('Set HR_VAULT_USER and HR_VAULT_PASS environment variables before regenerating deckData.json.');
}
const hrVault = loadAndEncryptHrSection(ROOT_DIR, hrUser, hrPass);

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(
  OUT_FILE,
  JSON.stringify(
    {
      topics,
      questions,
      hrVault: {
        topic: hrVault.hrMeta,
        authHash: hrVault.hrAuthHash,
        encryptedBlob: hrVault.hrEncryptedBlob
      }
    },
    null,
    2
  )
);
console.log(
  `Generated deckData.json cleanly: ${topics.length} public topics (${questions.length} public slides = ${diagramCount} visual stories + ${codeCount} code terminals + ${publicHrTemplates.questions.length} HR templates) + 1 encrypted HR vault (${hrVault.count} private HR Qs)`
);
