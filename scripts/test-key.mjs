#!/usr/bin/env node
// One small read-only call that proves a key in .env works, before anything is registered.
//   node scripts/test-key.mjs <kie|nanobanana>
// Prints OK or FAIL plus the HTTP status. Never prints the key. Nothing here creates,
// sends, runs or generates anything, and both calls are free.
import { TOOLS, loadEnv, missingKeys } from './lib.mjs';

const id = process.argv[2];
const t = TOOLS[id];
if (!t) { console.log(`FAIL ${id}: unknown tool`); process.exit(2); }
if (!t.test) { console.log(`No key test for "${id}": it needs no key. Claude checks it live after you connect it.`); process.exit(0); }
const env = loadEnv();
const miss = missingKeys(id, env);
if (miss.length) { console.log(`FAIL ${id}: ${miss.join(', ')} empty in .env`); process.exit(1); }

const UA = { 'User-Agent': 'solnest-mcp-kit' };
const get = (url, headers) => fetch(url, { headers: { ...UA, ...headers } });

const TESTS = {
  gemini: async () => {
    const res = await get('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { 'x-goog-api-key': env.GEMINI_API_KEY });
    if (res.ok) { const j = await res.json(); const n = (j.models || []).filter((m) => /image/i.test(m.name)).length; return [res, `Gemini key works (${n} image models visible)`]; }
    return [res, ''];
  },
  kie: async () => {
    // Kie answers HTTP 200 even for a bad key. The real answer is "code" in the body.
    const res = await get('https://api.kie.ai/api/v1/chat/credit', { Authorization: `Bearer ${env.KIE_API_KEY}` });
    let j = {};
    try { j = await res.json(); } catch { /* not json */ }
    if (res.ok && j.code === 200) return [res, `Kie key works (credit balance: ${j.data})`];
    return [{ ok: false, status: j.code || res.status }, ''];
  },
};

async function main() {
  const [res, okMsg] = await TESTS[t.test]();
  if (res.ok) { console.log(`OK ${id}: ${okMsg}`); return 0; }
  const s = res.status;
  console.log(`FAIL ${id}: HTTP ${s}. ${[400, 401, 403].includes(s) ? 'The key was rejected. Re-copy it into .env (no spaces, no quotes) and save.'
    : s === 402 || s === 429 ? 'Out of credits or rate limited. Check your plan on that site.' : 'Unexpected answer from the service. Try again in a minute.'}`);
  return 1;
}
main().then((c) => process.exit(c)).catch((e) => { console.log(`FAIL ${id}: ${e.cause?.code || e.code || e.message} (no internet, or the service is down)`); process.exit(1); });
