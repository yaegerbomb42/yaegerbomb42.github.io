/**
 * Fast LLM pool (mirrors ~/config.yaml my-fast-pool):
 * Groq → Cerebras → NVIDIA → Azure APIM
 */

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface PoolEndpoint {
  name: string;
  url: string;
  model: string;
  keys: string[];
  headerName: 'Authorization' | 'api-key';
}

function splitKeys(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/[,;\s]+/)
    .map((k) => k.trim())
    .filter(Boolean);
}

function buildPool(): PoolEndpoint[] {
  const groqKeys = splitKeys(process.env.GROQ_API_KEYS || process.env.GROQ_API_KEY);
  const cerebrasKeys = splitKeys(process.env.CEREBRAS_API_KEYS || process.env.CEREBRAS_API_KEY);
  const nvidiaKeys = splitKeys(process.env.NVIDIA_API_KEYS || process.env.NVIDIA_API_KEY);
  const azureKey = process.env.AZURE_OPENAI_API_KEY || '';
  const azureBase = (process.env.AZURE_OPENAI_ENDPOINT || '').replace(/\/$/, '');
  const azureModel = process.env.AZURE_OPENAI_DEPLOYMENT || 'DeepSeek-V4-Flash-batch';

  const pool: PoolEndpoint[] = [];

  if (groqKeys.length) {
    pool.push({
      name: 'groq',
      url: 'https://api.groq.com/openai/v1/chat/completions',
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-specdec',
      keys: groqKeys,
      headerName: 'Authorization',
    });
  }

  if (cerebrasKeys.length) {
    pool.push({
      name: 'cerebras',
      url: 'https://api.cerebras.ai/v1/chat/completions',
      model: process.env.CEREBRAS_MODEL || 'gpt-oss-120b',
      keys: cerebrasKeys,
      headerName: 'Authorization',
    });
  }

  if (nvidiaKeys.length) {
    pool.push({
      name: 'nvidia',
      url: 'https://integrate.api.nvidia.com/v1/chat/completions',
      model: process.env.NVIDIA_MODEL || 'deepseek-ai/deepseek-v4-flash',
      keys: nvidiaKeys,
      headerName: 'Authorization',
    });
  }

  if (azureKey && azureBase) {
    const url = azureBase.includes('/chat/completions')
      ? azureBase
      : `${azureBase}/chat/completions`;
    pool.push({
      name: 'azure',
      url,
      model: azureModel,
      keys: [azureKey],
      headerName: 'api-key',
    });
  }

  return pool;
}

let keyCursor = 0;

function nextKey(keys: string[]): string {
  const key = keys[keyCursor % keys.length];
  keyCursor += 1;
  return key;
}

export function poolConfigured(): boolean {
  return buildPool().length > 0;
}

async function callEndpoint(
  endpoint: PoolEndpoint,
  opts: {
    messages: ChatMessage[];
    temperature?: number;
    max_tokens?: number;
    timeoutMs?: number;
  },
): Promise<{ content: string; provider: string }> {
  const key = nextKey(endpoint.keys);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (endpoint.headerName === 'Authorization') {
    headers.Authorization = `Bearer ${key}`;
  } else {
    headers['api-key'] = key;
  }

  const res = await fetch(endpoint.url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: endpoint.model,
      messages: opts.messages,
      temperature: opts.temperature ?? 0.7,
      max_tokens: opts.max_tokens ?? 6000,
    }),
    signal: AbortSignal.timeout(opts.timeoutMs ?? 45_000),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`${endpoint.name}:${res.status}:${err.slice(0, 120)}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content || '';
  if (!content.trim()) {
    throw new Error(`${endpoint.name}:empty`);
  }
  return { content, provider: endpoint.name };
}

export async function chatCompletion(opts: {
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
  timeoutMs?: number;
  /** Race the first few providers; first valid response wins. */
  race?: boolean;
}): Promise<{ content: string; provider: string }> {
  const pool = buildPool();
  if (!pool.length) {
    throw new Error('No LLM providers configured');
  }

  // Prefer DeepSeek Flash endpoints when racing (NVIDIA + Azure), plus Groq & Cerebras.
  const racePool = opts.race
    ? (() => {
        const preferred = pool.filter((p) =>
          p.name === 'groq' || p.name === 'nvidia' || p.name === 'azure' || p.name === 'cerebras',
        );
        const rest = pool.filter((p) => !preferred.includes(p));
        return [...preferred, ...rest].slice(0, 3);
      })()
    : null;

  if (racePool && racePool.length >= 2) {
    const errors: string[] = [];
    const result = await Promise.any(
      racePool.map(async (endpoint) => {
        try {
          return await callEndpoint(endpoint, opts);
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'error';
          errors.push(msg);
          console.warn(`[LLM] race miss:`, msg.slice(0, 160));
          throw err;
        }
      }),
    ).catch(() => null);

    if (result) return result;

    // Fall through to sequential full pool if race failed
    console.warn(`[LLM] race failed (${errors.join(', ')}); trying full pool`);
  }

  const errors: string[] = [];

  for (const endpoint of pool) {
    try {
      return await callEndpoint(endpoint, opts);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'error';
      errors.push(msg);
      console.warn(`[LLM] ${endpoint.name}:`, msg.slice(0, 160));
    }
  }

  throw new Error(`All LLM providers failed (${errors.join(', ')})`);
}
