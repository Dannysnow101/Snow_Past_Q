type OptionId = 'A' | 'B' | 'C' | 'D';

interface BodyPayload {
  subject: string;
  year: string;
  text: string;
  options: { id: OptionId; text: string }[];
}

function json(statusCode: number, data: any) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify(data),
  };
}

function normalizeBaseUrl(raw: string) {
  const s = (raw || '').trim();
  return s.endsWith('/') ? s.slice(0, -1) : s;
}

function extractJsonFromText(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    const m = text.match(/\{[\s\S]*\}/);
    if (m?.[0]) {
      try {
        return JSON.parse(m[0]);
      } catch {
        return null;
      }
    }
    return null;
  }
}

export const handler = async (event: any) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const baseUrl = normalizeBaseUrl(process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434');
  const model = (process.env.OLLAMA_MODEL || 'llama3.1:8b').trim();

  let body: BodyPayload | null = null;

  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return json(400, { error: 'Invalid JSON body.' });
  }

  if (!body?.text || !Array.isArray(body.options) || body.options.length !== 4) {
    return json(400, { error: 'Invalid payload. Required: text + 4 options.' });
  }

  const optionLines = body.options
    .map((o) => `${o.id}. ${String(o.text || '').slice(0, 300)}`)
    .join('\n');

  const prompt = `
Subject: ${body.subject || 'Unknown'}
Year: ${body.year || 'Unknown'}

Question:
${String(body.text || '').slice(0, 2000)}

Options:
${optionLines}

Task:
Pick the single best correct option (A, B, C, or D) and explain briefly in a clear exam-tutor style.

Return STRICT JSON only with this shape:
{
  "suggestedOptionId": "A|B|C|D",
  "confidence": 0.0,
  "explanation": "..."
}
Rules:
- confidence must be between 0 and 1
- explanation must be plain text (no markdown)
- do not include extra keys
`.trim();

  try {
    const resp = await fetch(`${baseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        prompt,
        stream: false,
        format: 'json',
        options: {
          temperature: 0.2,
        },
      }),
    });

    const rawText = await resp.text().catch(() => '');

    if (!resp.ok) {
      return json(500, {
        error:
          `Ollama error (${resp.status}). Make sure Ollama is running at ${baseUrl} and model "${model}" exists.\n` +
          rawText,
      });
    }

    const data = JSON.parse(rawText);
    const content = String(data?.response || '').trim();

    if (!content) {
      return json(500, { error: 'Ollama returned empty response.' });
    }

    const parsed = extractJsonFromText(content);
    const fallbackLetter = (content.match(/\b([ABCD])\b/)?.[1] || 'A') as OptionId;

    const suggested = String(parsed?.suggestedOptionId || fallbackLetter).toUpperCase();
    const confidenceRaw = Number(parsed?.confidence);
    const explanation = String(parsed?.explanation || '').trim() || content;

    if (!['A', 'B', 'C', 'D'].includes(suggested) || !explanation) {
      return json(500, { error: 'AI returned invalid format.' });
    }

    return json(200, {
      suggestedOptionId: suggested,
      confidence: Number.isFinite(confidenceRaw) ? Math.min(1, Math.max(0, confidenceRaw)) : 0.55,
      explanation: explanation.slice(0, 2500),
      model,
      createdAt: Date.now(),
    });
  } catch (e: any) {
    return json(500, { error: e?.message || 'Server error' });
  }
};