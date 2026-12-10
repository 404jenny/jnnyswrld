// AI answers for the "Ask about Jenny" chat, using Groq's free tier.
// The key stays on the server (GROQ_API_KEY in Vercel). If there's no key, the free
// limit is reached, or anything fails, the browser falls back to the scripted answers.
import { buildSystem } from '@/lib/knowledge';

export const runtime = 'nodejs';

// Each model has its own free quota, so busy models hand off to the next one.
const MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'llama-3.1-8b-instant'];
const MAX_TURNS = 6; // recent messages sent for context
const MAX_CHARS = 400; // per message
const PER_VISITOR = 15; // questions per visitor per hour
const hits = new Map(); // best effort: resets when the server instance restarts

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  if (recent.length >= PER_VISITOR) return true;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

// Logs only the outcome (never the visitor's words) so the setup can be checked in Vercel's logs.
const fallback = (status, reason) => {
  console.log(JSON.stringify({ chat: 'fallback', reason }));
  return Response.json({ fallback: true, reason }, { status });
};

export async function POST(req) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return fallback(503, 'not_configured');

  const ip = (req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  if (limited(ip)) return fallback(429, 'visitor_limit');

  let body;
  try { body = await req.json(); } catch { return fallback(400, 'bad_request'); }
  const msgs = Array.isArray(body?.messages) ? body.messages : [];
  const clean = msgs
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  if (!clean.length || clean[clean.length - 1].role !== 'user') return fallback(400, 'bad_request');

  const users = clean.filter((m) => m.role === 'user').map((m) => m.content);
  const system = buildSystem(users[users.length - 1], users[users.length - 2]);

  for (const model of MODELS) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 12000);
    try {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages: [{ role: 'system', content: system }, ...clean],
          temperature: 0.4,
          max_tokens: 280,
          ...(model.startsWith('openai/') ? { reasoning_effort: 'low', max_tokens: 600 } : {})
        }),
        signal: ctrl.signal
      });
      clearTimeout(t);
      if (r.status === 429 || r.status >= 500) { console.log(JSON.stringify({ chat: 'busy', model, status: r.status })); continue; } // try the next model
      if (!r.ok) { console.log(JSON.stringify({ chat: 'error', model, status: r.status })); continue; } // try the next model
      const data = await r.json();
      const answer = data?.choices?.[0]?.message?.content?.trim();
      if (!answer) { console.log(JSON.stringify({ chat: 'empty', model })); continue; }
      console.log(JSON.stringify({ chat: 'ok', model }));
      return Response.json({ answer });
    } catch {
      clearTimeout(t);
    }
  }
  return fallback(503, 'unavailable');
}
