# Turning on the live AI for Maple (optional)

Maple already works without this: it answers from its built-in knowledge base and collects volunteer, partner and funder details.
Turn on the live AI only if you want Maple to answer questions outside that knowledge base.

1. Create a free Cloudflare account and a new Worker. Paste in `assistant-worker.js`.
2. Add a secret named `ANTHROPIC_API_KEY` (from console.anthropic.com). Never put this key in the website files.
3. Check `ALLOWED_ORIGINS` in the Worker matches your real domain.
4. Add a rate limit in Cloudflare so one visitor cannot run up your bill.
5. Copy the Worker URL into `chat.js`: `AI_ENDPOINT:'https://your-worker.workers.dev'`.
6. Test by asking Maple something unusual, such as "Do you have anything for seniors?"

Usage is billed by Anthropic per message (small amounts for a site like this).
The assistant is told never to invent programs, give legal/tax advice, or ask for sensitive details. Review its answers now and then.
