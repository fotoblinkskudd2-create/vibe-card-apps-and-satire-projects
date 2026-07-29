/**
 * Minimal Anthropic-klient for berikelse av agentresultater.
 *
 * Bevisst uten SDK-avhengighet: én fetch, eksplisitt feilhåndtering, og aldri
 * kast oppover. Kallende agent får `null` og bruker sitt deterministiske svar.
 */

const API_URL = 'https://api.anthropic.com/v1/messages';
const API_VERSION = '2023-06-01';

const DEFAULT_MODEL = 'claude-sonnet-5';
const RETRYABLE = new Set([408, 409, 429, 500, 502, 503, 504]);

export function createAnthropicProvider(env = process.env) {
  const apiKey = env.ANTHROPIC_API_KEY;
  const model = env.HERMES_MODEL || DEFAULT_MODEL;
  const maxRetries = Number(env.HERMES_MAX_RETRIES ?? 3);
  const timeoutMs = Number(env.HERMES_TIMEOUT_MS ?? 60000);

  const stats = { calls: 0, failures: 0, tokensIn: 0, tokensOut: 0 };

  async function complete({ system, prompt, maxTokens = 2048, temperature = 1, json = false }) {
    stats.calls++;

    const body = {
      model,
      max_tokens: maxTokens,
      temperature,
      messages: [{ role: 'user', content: prompt }]
    };
    if (system) body.system = system;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': API_VERSION
          },
          body: JSON.stringify(body),
          signal: controller.signal
        });

        if (!res.ok) {
          if (RETRYABLE.has(res.status) && attempt < maxRetries) {
            await sleep(backoffMs(attempt));
            continue;
          }
          stats.failures++;
          return null;
        }

        const data = await res.json();
        stats.tokensIn += data?.usage?.input_tokens ?? 0;
        stats.tokensOut += data?.usage?.output_tokens ?? 0;

        const text = (data?.content ?? [])
          .filter((block) => block.type === 'text')
          .map((block) => block.text)
          .join('')
          .trim();

        if (!text) {
          stats.failures++;
          return null;
        }
        return json ? parseJson(text) : text;
      } catch {
        if (attempt < maxRetries) {
          await sleep(backoffMs(attempt));
          continue;
        }
        stats.failures++;
        return null;
      } finally {
        clearTimeout(timer);
      }
    }
    stats.failures++;
    return null;
  }

  return { name: `anthropic:${model}`, enabled: true, complete, stats };
}

/** Modeller pakker gjerne JSON i kodeblokk eller omgir det med prosa. */
function parseJson(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidate = fenced ? fenced[1] : text;
  try {
    return JSON.parse(candidate.trim());
  } catch {
    const start = candidate.search(/[[{]/);
    const end = Math.max(candidate.lastIndexOf(']'), candidate.lastIndexOf('}'));
    if (start === -1 || end <= start) return null;
    try {
      return JSON.parse(candidate.slice(start, end + 1));
    } catch {
      return null;
    }
  }
}

function backoffMs(attempt) {
  return Math.min(2000 * 2 ** attempt, 16000);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
