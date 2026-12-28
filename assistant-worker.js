// Optional: lets Maple answer open questions with a real AI model (Claude).
// Deploy as a Cloudflare Worker, add a secret ANTHROPIC_API_KEY, then put the Worker URL in chat.js (CONFIG.AI_ENDPOINT).
// The key stays on the server. Never put it in the website files.
const ALLOWED_ORIGINS = ['https://www.landbridgeic.ca', 'https://landbridgeic.ca'];
const MODEL = 'claude-sonnet-5-5';
const SYSTEM = `You are Maple, the automated website assistant for Landbridge Innovation Centre, a not-for-profit corporation in the Greater Toronto Area (Scarborough, Ontario).
Facts you may use:
- Helps newcomers (including the Afghan community), Indigenous peoples, women, youth, marginalized groups and small businesses.
- Six focus areas: Education; Health & Wellbeing; Sports & Youth Development; Research & Innovation; Social Services & Community Engagement; Technology & IT Solutions.
- Four pilot programs, all IN PLANNING with no dates or locations: small-business survival clinic, job-transition support, financial literacy series, youth tech and AI pilot.
- NOT a registered charity. It cannot issue official donation receipts for income tax purposes.
- Contact: info@landbridgeic.ca, +1 416-939-0201.
Rules: Be warm, plain and brief (under 120 words). Say you are an automated assistant if asked. Never invent programs, dates, prices, staff, statistics or partners. Never give legal, tax, immigration or medical advice; suggest a qualified professional. If you do not know, say so and point to the email address. Reply in the user's language when you can. Do not ask for sensitive personal information.`;
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0], 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || !ALLOWED_ORIGINS.includes(origin)) return new Response('Forbidden', { status: 403, headers: cors });
    let body; try { body = await req.json(); } catch { return new Response('Bad request', { status: 400, headers: cors }); }
    const messages = (body.messages || []).slice(-8).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '').slice(0, 800) }));
    if (!messages.length || messages[messages.length - 1].role !== 'user') return new Response('Bad request', { status: 400, headers: cors });
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model: MODEL, max_tokens: 400, system: SYSTEM, messages }) });
    if (!r.ok) return new Response(JSON.stringify({ reply: '' }), { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } });
    const j = await r.json();
    const reply = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n');
    return new Response(JSON.stringify({ reply }), { headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
// Tip: add Cloudflare rate limiting (for example 20 requests per minute per IP) so nobody can run up your bill.
