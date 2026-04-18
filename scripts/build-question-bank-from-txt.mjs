import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_FILE_ROOT = path.resolve('questionBank.json');
const OUT_FILE_PUBLIC = path.resolve('public', 'questionBank.json');

const MAX_Q_NUM = 500;

// ===== Subject Headers =====
const ECON_HEADER_RE =
  /\b(?:(?:UTME\s+(?<year>20\d{2})\s+ECONOMICS(?:\s+QUESTIONS)?)|(?:(?<yearAlt>20\d{2})\s+UTME\s+ECONOMICS(?:\s+QUESTIONS)?))\b/gi;

const LIT_HEADER_RE =
  /\b(?:(?:UTME\s+(?<year>20\d{2})\s+LITERATURE(?:-|\s)IN(?:-|\s)ENGLISH(?:\s+QUESTIONS)?)|(?:(?<yearAlt>20\d{2})\s+UTME\s+LITERATURE(?:-|\s)IN(?:-|\s)ENGLISH(?:\s+QUESTIONS)?))\b/gi;

const MATH_HEADER_RE =
  /\b(?:(?:(?<yearAlt>19\d{2}|20\d{2})\s+UTME\s+MATHEMATICS(?:\s+QUESTIONS)?)|(?:UTME\s+(?<year>19\d{2}|20\d{2})\s+MATHEMATICS(?:\s+QUESTIONS)?)|(?:MATHEMATICS\s+(?<year3>19\d{2}|20\d{2})(?:\s*-\s*(?<year2>19\d{2}|20\d{2}))?))\b/gi;

const PHYS_HEADER_RE =
  /\b(?:(?:UTME\s+(?<year>19\d{2}|20\d{2})\s+PHYSICS(?:\s+QUESTIONS)?)|(?:(?<yearAlt>19\d{2}|20\d{2})\s+UTME\s+PHYSICS(?:\s+QUESTIONS)?))\b/gi;

const CHEM_HEADER_RE =
  /\b(?:(?:UTME\s+(?<year>19\d{2}|20\d{2})\s+CHEMISTRY(?:\s+QUESTIONS)?)|(?:(?<yearAlt>19\d{2}|20\d{2})\s+UTME\s+CHEMISTRY(?:\s+QUESTIONS)?))\b/gi;

const ENGLISH_HEADER_RE =
  /\b(?:(?:JAMB\s+)?(?:USE\s+OF\s+)?(?:ENGLISH|ENLISH)\s+(?<year>19\d{2}|20\d{2})(?:\s+QUESTIONS?)?|(?:UTME|JAMB)\s+(?<yearAlt>19\d{2}|20\d{2})\s+(?:USE\s+OF\s+)?ENGLISH(?:\s+QUESTIONS?)?|(?<year3>19\d{2}|20\d{2})\s+(?:UTME|JAMB)\s+(?:USE\s+OF\s+)?ENGLISH(?:\s+QUESTIONS?)?)\b/gi;

function toYearRangeFromMatch(match) {
  const g = match?.groups || {};
  const y1 = g.year || g.yearAlt || g.year3 || null;
  const y2 = g.year2 || null;

  if (!y1) return null;

  const a = String(y1).trim();
  const b = y2 ? String(y2).trim() : null;

  if (b && /^\d{4}$/.test(a) && /^\d{4}$/.test(b)) return `${a} - ${b}`;

  const n = Number(a);
  if (Number.isFinite(n)) return `${n} - ${n + 1}`;

  return a;
}

function toIdYear(yearRange) {
  return String(yearRange).replace(/\s+/g, '').replace(/–/g, '-');
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function resolveSubjectTxtFile(dir, subjectKey) {
  const exact = path.join(dir, `${subjectKey}.txt`);
  if (await exists(exact)) return exact;

  const entries = await fs.readdir(dir).catch(() => []);
  const hit = entries.find((f) => {
    const name = f.toLowerCase();
    return name.endsWith('.txt') && name.includes(subjectKey);
  });

  return hit ? path.join(dir, hit) : null;
}

async function resolveEnglishOcrTxtFile(dir) {
  const candidates = [path.join(dir, 'english-ocr.txt'), path.join(dir, 'english_ocr.txt')];
  for (const p of candidates) {
    if (await exists(p)) return p;
  }
  return null;
}

async function resolveInputDir() {
  const candidates = [path.resolve('input'), path.resolve('src', 'input')];

  for (const dir of candidates) {
    if (!(await exists(dir))) continue;

    const hasMath = await resolveSubjectTxtFile(dir, 'mathematics');
    const hasEcon = await resolveSubjectTxtFile(dir, 'economics');
    const hasLit = await resolveSubjectTxtFile(dir, 'literature');

    if (hasMath && hasEcon && hasLit) return dir;
  }

  throw new Error(
    `Cannot find inputs.\n\n` +
      `Put them in either:\n` +
      `- /input (project root)\n` +
      `- /src/input\n\n` +
      `Required (minimum):\n` +
      `- mathematics.txt\n` +
      `- economics.txt\n` +
      `- literature.txt\n\n` +
      `Optional:\n` +
      `- english-ocr.txt\n` +
      `- physics.txt\n` +
      `- chemistry.txt\n`
  );
}

function stripNoiseLines(text) {
  const badSnippets = [
    'download myschoolgist',
    'myschoolgist.com',
    'cbt software',
    'www.',
    'http://',
    'https://',
    'gist.co',
    'ysc',
    'school',
    'gis',
    't.co',
  ];

  const lines = (text || '')
    .replace(/\r/g, '')
    .replace(/\f/g, '\n')
    .split('\n');

  const cleaned = lines.filter((line) => {
    const s = line.trim();
    if (!s) return true;

    const low = s.toLowerCase();
    if (badSnippets.some((x) => low.includes(x))) return false;

    if (/^\s*page\s*\d+\s*$/i.test(s)) return false;

    return true;
  });

  return cleaned.join('\n');
}

function normalizeBlockText(text) {
  return stripNoiseLines(text)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function normalizeInline(text) {
  return (text || '').replace(/\r/g, '').replace(/\f/g, ' ').replace(/\s+/g, ' ').trim();
}

async function readTxt(filePath) {
  const raw = await fs.readFile(filePath, 'utf8');
  return normalizeBlockText(raw);
}

// --- Split year blocks, but merge duplicates (OCR repeats headers on new pages)
function splitYearBlocksMerged(text, headerRegex) {
  const matches = [];
  headerRegex.lastIndex = 0;

  let m;
  while ((m = headerRegex.exec(text)) !== null) {
    const yearRange = toYearRangeFromMatch(m);
    if (!yearRange) continue;
    matches.push({ yearRange, index: m.index });
  }

  const rawBlocks = [];
  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    rawBlocks.push({ yearRange: matches[i].yearRange, body: text.slice(start, end) });
  }

  const merged = [];
  const map = new Map();

  for (const b of rawBlocks) {
    if (!map.has(b.yearRange)) {
      const obj = { yearRange: b.yearRange, body: b.body };
      map.set(b.yearRange, obj);
      merged.push(obj);
    } else {
      map.get(b.yearRange).body += '\n' + b.body;
    }
  }

  return merged;
}

// ---------- Answer Key Parsing (density-based + strict markers) ----------
function parseAnswerPairs(text) {
  const map = new Map();

  // Handles:
  // 1 A
  // 1. A
  // 1)A
  // 1-A
  // 1A  (OCR sometimes joins them)
  const re = /\b(\d{1,3})\s*[\.\)\-:]?\s*([ABCD])\b/gi;

  let m;
  while ((m = re.exec(text)) !== null) {
    const num = Number(m[1]);
    const ans = String(m[2]).toUpperCase();
    if (!Number.isFinite(num) || num < 1 || num > MAX_Q_NUM) continue;
    if (!map.has(num)) map.set(num, ans);
  }

  return map;
}

function findStrictAnswerMarkerIndex(yearBlock) {
  // IMPORTANT: only line-start markers to avoid English passages like
  // "answer the questions..."
  const reYearAnswers = /^\s*\d{4}\s+ANSWERS?\b/im;
  const m1 = yearBlock.match(reYearAnswers);
  if (m1?.index != null) return m1.index;

  const reAnswers = /^\s*ANSWERS?\b/im;
  const m2 = yearBlock.match(reAnswers);
  if (m2?.index != null) return m2.index;

  const reKeys = /^\s*ANSWER\s+KEYS?\b/im;
  const m3 = yearBlock.match(reKeys);
  if (m3?.index != null) return m3.index;

  return -1;
}

function findLikelyAnswerIndexByDensity(yearBlock) {
  // Look at tail only; answer tables are usually at the end
  const tailStart = Math.max(0, yearBlock.length - 25000);
  const tail = yearBlock.slice(tailStart);

  const map = parseAnswerPairs(tail);
  if (map.size >= 20) return tailStart;

  // If OCR put "2010 ANSWERS" somewhere near the end but not clean line-start,
  // use last occurrence of "answers" as a fallback, but only if it yields many pairs.
  const low = yearBlock.toLowerCase();
  const lastIdx = low.lastIndexOf('answers');
  if (lastIdx !== -1 && lastIdx > yearBlock.length * 0.4) {
    const seg = yearBlock.slice(lastIdx);
    const map2 = parseAnswerPairs(seg);
    if (map2.size >= 20) return lastIdx;
  }

  return -1;
}

function detectAnswerSectionStart(yearBlock) {
  const strict = findStrictAnswerMarkerIndex(yearBlock);
  if (strict !== -1) return strict;

  const dense = findLikelyAnswerIndexByDensity(yearBlock);
  if (dense !== -1) return dense;

  return -1;
}

function parseAnswerKeyMap(yearBlock) {
  const candidates = [];

  const strict = findStrictAnswerMarkerIndex(yearBlock);
  if (strict !== -1) candidates.push(yearBlock.slice(strict, strict + 30000));

  const dense = findLikelyAnswerIndexByDensity(yearBlock);
  if (dense !== -1) candidates.push(yearBlock.slice(dense));

  // Always include tail as a fallback
  candidates.push(yearBlock.slice(Math.max(0, yearBlock.length - 30000)));

  let best = new Map();
  for (const seg of candidates) {
    const m = parseAnswerPairs(seg);
    if (m.size > best.size) best = m;
  }

  return best;
}

// ---------- Question Extraction ----------
function extractQuestionBlocksLoose(yearBlock) {
  const stopAt = detectAnswerSectionStart(yearBlock);
  const body = stopAt === -1 ? yearBlock : yearBlock.slice(0, stopAt);

  const lines = normalizeBlockText(body).split('\n');

  const blocks = [];
  let currentNum = null;
  let buf = [];

  const pushCurrent = () => {
    if (currentNum === null) return;
    const raw = normalizeBlockText(buf.join('\n'));
    if (raw) blocks.push({ num: currentNum, raw });
  };

  for (const line of lines) {
    const m = line.match(/^\s*(\d{1,3})\s*(?:\.+|\)|\.)\s*(.*)\s*$/);
    if (m) {
      const n = Number(m[1]);
      if (Number.isFinite(n) && n >= 1 && n <= MAX_Q_NUM) {
        pushCurrent();
        currentNum = n;
        buf = [];
        const rest = (m[2] || '').trim();
        if (rest) buf.push(rest);
        continue;
      }
    }

    if (currentNum !== null) buf.push(line);
  }

  pushCurrent();
  return blocks;
}

function extractStemAndOptions(raw) {
  const cleaned = normalizeBlockText(raw);

  // Accept A. or A)
  const aIndex = cleaned.search(/\bA[\.\)]\s*/);
  if (aIndex === -1) return null;

  const stem = normalizeInline(cleaned.slice(0, aIndex));
  const optionsPart = cleaned.slice(aIndex);

  const tokenRe = /\b([ABCD])[\.\)]\s*/g;
  const tokens = [];
  let m;

  while ((m = tokenRe.exec(optionsPart)) !== null) {
    tokens.push({ id: m[1], tokenStart: m.index, contentStart: m.index + m[0].length });
  }

  if (tokens.length < 4) return null;

  const options = tokens.map((t, idx) => {
    const start = t.contentStart;
    const end = idx + 1 < tokens.length ? tokens[idx + 1].tokenStart : optionsPart.length;
    return { id: t.id, text: normalizeInline(optionsPart.slice(start, end)) };
  });

  const byId = new Map(options.map((o) => [o.id, o.text]));
  const final = ['A', 'B', 'C', 'D'].map((id) => ({ id, text: byId.get(id) || '' }));

  if (!stem) return null;
  if (final.some((o) => !o.text)) return null;

  return { stem, options: final };
}

function buildQuestionsFromSubjectText({ text, subject, headerRegex, idPrefix, requireAnswerKey }) {
  const questions = [];
  const blocks = splitYearBlocksMerged(text, headerRegex);

  for (const b of blocks) {
    const year = b.yearRange;
    const yearId = toIdYear(year);
    const body = b.body;

    const answerKey = parseAnswerKeyMap(body);
    const qBlocks = extractQuestionBlocksLoose(body);

    const seenIds = new Set();
    let missingKeys = 0;

    for (const qb of qBlocks) {
      const parsed = extractStemAndOptions(qb.raw);
      if (!parsed) continue;

      const id = `${idPrefix}-${yearId}-${String(qb.num).padStart(3, '0')}`;
      if (seenIds.has(id)) continue;
      seenIds.add(id);

      const correct = answerKey.get(qb.num);
      if (requireAnswerKey && !correct) missingKeys++;

      questions.push({
        id,
        year,
        subject,
        topic: correct ? 'Past Questions' : 'Past Questions (Answer key missing)',
        text: parsed.stem,
        options: parsed.options,
        correctOptionId: correct || 'A',
        explanation: correct ? '' : 'Answer key not provided in source file.',
      });
    }

    if (requireAnswerKey && missingKeys > 0) {
      console.log(`[WARN] ${subject} ${year}: missing answer keys for ${missingKeys} question(s).`);
    }
  }

  return questions;
}

async function main() {
  const inputDir = await resolveInputDir();

  const mathTxt = await resolveSubjectTxtFile(inputDir, 'mathematics');
  const econTxt = await resolveSubjectTxtFile(inputDir, 'economics');
  const litTxt = await resolveSubjectTxtFile(inputDir, 'literature');
  const physTxt = await resolveSubjectTxtFile(inputDir, 'physics');
  const chemTxt = await resolveSubjectTxtFile(inputDir, 'chemistry');

  const engOcrTxt = await resolveEnglishOcrTxtFile(inputDir);

  const [mathText, econText, litText, physText, chemText, englishText] = await Promise.all([
    readTxt(mathTxt),
    readTxt(econTxt),
    readTxt(litTxt),
    physTxt ? readTxt(physTxt) : Promise.resolve(''),
    chemTxt ? readTxt(chemTxt) : Promise.resolve(''),
    engOcrTxt ? readTxt(engOcrTxt) : Promise.resolve(''),
  ]);

  const math = buildQuestionsFromSubjectText({
    text: mathText,
    subject: 'Mathematics',
    headerRegex: MATH_HEADER_RE,
    idPrefix: 'mth',
    requireAnswerKey: true,
  });

  const econ = buildQuestionsFromSubjectText({
    text: econText,
    subject: 'Economics',
    headerRegex: ECON_HEADER_RE,
    idPrefix: 'eco',
    requireAnswerKey: true,
  });

  const lit = buildQuestionsFromSubjectText({
    text: litText,
    subject: 'Literature in English',
    headerRegex: LIT_HEADER_RE,
    idPrefix: 'lit',
    requireAnswerKey: true,
  });

  const physics = physText
    ? buildQuestionsFromSubjectText({
        text: physText,
        subject: 'Physics',
        headerRegex: PHYS_HEADER_RE,
        idPrefix: 'phy',
        requireAnswerKey: true,
      })
    : [];

  const chemistry = chemText
    ? buildQuestionsFromSubjectText({
        text: chemText,
        subject: 'Chemistry',
        headerRegex: CHEM_HEADER_RE,
        idPrefix: 'chm',
        requireAnswerKey: true,
      })
    : [];

  const english = englishText
    ? buildQuestionsFromSubjectText({
        text: englishText,
        subject: 'English',
        headerRegex: ENGLISH_HEADER_RE,
        idPrefix: 'eng',
        requireAnswerKey: true,
      })
    : [];

  const bank = [...math, ...econ, ...lit, ...physics, ...chemistry, ...english];

  await fs.mkdir(path.dirname(OUT_FILE_PUBLIC), { recursive: true });
  await fs.writeFile(OUT_FILE_ROOT, JSON.stringify(bank, null, 2), 'utf8');
  await fs.writeFile(OUT_FILE_PUBLIC, JSON.stringify(bank, null, 2), 'utf8');

  console.log(`Done -> ${OUT_FILE_ROOT}`);
  console.log(`Done -> ${OUT_FILE_PUBLIC}`);
  console.log(`Input dir: ${inputDir}`);
  console.log(`Mathematics: ${math.length}`);
  console.log(`Economics: ${econ.length}`);
  console.log(`Literature: ${lit.length}`);
  console.log(`Physics: ${physics.length}`);
  console.log(`Chemistry: ${chemistry.length}`);
  console.log(`English: ${english.length} (source: ${engOcrTxt ? 'txt:english-ocr.txt' : 'none'})`);
  console.log(`TOTAL: ${bank.length}`);

  // Optional debug dump for English OCR text if you want to inspect
  if (englishText) {
    await fs.writeFile(DEBUG_ENGLISH_EXTRACT, englishText, 'utf8');
    console.log(`English OCR dump -> ${DEBUG_ENGLISH_EXTRACT}`);
  }
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});