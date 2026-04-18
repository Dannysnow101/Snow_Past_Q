import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const pdfParseModule = require('pdf-parse');
// Works for both export styles:
// - module.exports = function
// - module.exports = { default: function }
const pdfParse = typeof pdfParseModule === 'function' ? pdfParseModule : pdfParseModule?.default;

if (typeof pdfParse !== 'function') {
  throw new Error(
    `pdf-parse import failed. Got: ${Object.prototype.toString.call(pdfParseModule)}. ` +
      `Try reinstall: npm i -D pdf-parse@1.1.1`
  );
}

const OUT_FILE = path.resolve('questionBank.json');

// Headers
const ECON_HEADER_RE = /UTME\s+(20\d{2})\s+ECONOMICS\s+QUESTIONS/gi;
const LIT_HEADER_RE = /UTME\s+(20\d{2})\s+LITERATURE(?:-|\s)IN(?:-|\s)ENGLISH\s+QUESTIONS/gi;
const MATH_HEADER_RE = /Mathematics\s+(19\d{2}|20\d{2})/gi;

const normalize = (s) =>
  (s || '')
    .replace(/\r/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function resolveInputDir() {
  const candidates = [path.resolve('input'), path.resolve('src', 'input')];

  for (const dir of candidates) {
    const ok =
      (await exists(path.join(dir, 'mathematics.pdf'))) &&
      (await exists(path.join(dir, 'economics.pdf'))) &&
      (await exists(path.join(dir, 'literature.pdf')));

    if (ok) return dir;
  }

  throw new Error(
    `Cannot find PDFs. Put them in either:\n` +
      `- /input (project root)\n` +
      `- /src/input\n\n` +
      `Expected filenames:\n` +
      `- mathematics.pdf\n- economics.pdf\n- literature.pdf`
  );
}

async function pdfToText(filePath) {
  const buf = await fs.readFile(filePath);
  const data = await pdfParse(buf);
  return normalize(data.text);
}

function splitYearBlocks(text, headerRegex) {
  const blocks = [];
  const matches = [];

  let m;
  while ((m = headerRegex.exec(text)) !== null) {
    matches.push({ year: m[1], index: m.index });
  }

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    blocks.push({ year: String(matches[i].year), body: text.slice(start, end) });
  }

  return blocks;
}

function parseAnswerKeyMap(yearBlock) {
  const map = new Map();

  const keyStart = yearBlock.search(/ANSWER\s+KEYS?/i);
  if (keyStart === -1) return map;

  const keyText = yearBlock.slice(keyStart);

  // matches: "1. C" / "1.C"
  const re = /(^|\s)(\d{1,3})\s*\.\s*([ABCD])(\s|$)/g;
  let m;
  while ((m = re.exec(keyText)) !== null) {
    map.set(Number(m[2]), m[3]);
  }

  return map;
}

function extractQuestionBlocks(yearBlock) {
  const re = /^\s*(\d{1,3})\.\s*([\s\S]*?)(?=^\s*\d{1,3}\.\s+|^\s*ANSWER\s+KEYS?|\s*\Z)/gm;

  const blocks = [];
  let m;
  while ((m = re.exec(yearBlock)) !== null) {
    blocks.push({ num: Number(m[1]), raw: m[2].trim() });
  }
  return blocks;
}

function extractStemAndOptions(raw) {
  const aIndex = raw.search(/\bA\.\s*/);
  if (aIndex === -1) return null;

  const stem = normalize(raw.slice(0, aIndex));
  const optionsPart = raw.slice(aIndex);

  const tokenRe = /\b([ABCD])\.\s*/g;
  const tokens = [];
  let m;
  while ((m = tokenRe.exec(optionsPart)) !== null) {
    tokens.push({ id: m[1], index: m.index + m[0].length });
  }
  if (tokens.length < 4) return null;

  const options = tokens.map((t, idx) => {
    const start = t.index;
    const end = idx + 1 < tokens.length ? tokens[idx + 1].index - 3 : optionsPart.length;
    return { id: t.id, text: normalize(optionsPart.slice(start, end)) };
  });

  const seen = new Set();
  const clean = [];
  for (const o of options) {
    if (!['A', 'B', 'C', 'D'].includes(o.id)) continue;
    if (seen.has(o.id)) continue;
    seen.add(o.id);
    clean.push(o);
  }

  if (clean.length !== 4) return null;
  return { stem, options: clean };
}

function buildQuestionsFromText({ text, subject, headerRegex, idPrefix, requireAnswerKey }) {
  const questions = [];
  const blocks = splitYearBlocks(text, headerRegex);

  for (const b of blocks) {
    const year = b.year;
    const body = b.body;

    const answerKey = parseAnswerKeyMap(body);
    const qBlocks = extractQuestionBlocks(body);

    for (const qb of qBlocks) {
      const parsed = extractStemAndOptions(qb.raw);
      if (!parsed) continue;

      const correct = answerKey.get(qb.num);

      if (requireAnswerKey && !correct) {
        throw new Error(`${subject} ${year}: missing ANSWER KEY for question ${qb.num}.`);
      }

      questions.push({
        id: `${idPrefix}-${year}-${String(qb.num).padStart(3, '0')}`,
        year: String(year),
        subject,
        topic: correct ? 'Past Questions' : 'Past Questions (Answer key missing)',
        text: parsed.stem,
        options: parsed.options,
        correctOptionId: correct || 'A',
        explanation: correct ? '' : 'Answer key not provided in source PDF.',
      });
    }
  }

  return questions;
}

async function main() {
  const inputDir = await resolveInputDir();

  const mathPdf = path.join(inputDir, 'mathematics.pdf');
  const econPdf = path.join(inputDir, 'economics.pdf');
  const litPdf = path.join(inputDir, 'literature.pdf');

  const [mathText, econText, litText] = await Promise.all([
    pdfToText(mathPdf),
    pdfToText(econPdf),
    pdfToText(litPdf),
  ]);

  const math = buildQuestionsFromText({
    text: mathText,
    subject: 'Mathematics',
    headerRegex: MATH_HEADER_RE,
    idPrefix: 'mth',
    requireAnswerKey: false, // because your maths PDF likely has no ANSWER KEYS
  });

  const econ = buildQuestionsFromText({
    text: econText,
    subject: 'Economics',
    headerRegex: ECON_HEADER_RE,
    idPrefix: 'eco',
    requireAnswerKey: true,
  });

  const lit = buildQuestionsFromText({
    text: litText,
    subject: 'Literature in English',
    headerRegex: LIT_HEADER_RE,
    idPrefix: 'lit',
    requireAnswerKey: true,
  });

  const bank = [...math, ...econ, ...lit];

  await fs.writeFile(OUT_FILE, JSON.stringify(bank, null, 2), 'utf8');

  console.log(`Done -> ${OUT_FILE}`);
  console.log(`Input dir: ${inputDir}`);
  console.log(`Mathematics: ${math.length}`);
  console.log(`Economics: ${econ.length}`);
  console.log(`Literature: ${lit.length}`);
  console.log(`TOTAL: ${bank.length}`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});