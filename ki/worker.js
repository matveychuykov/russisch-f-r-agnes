// Cloudflare Worker for „Russisch ok“: writes a short reading text with the user's words via the Gemini API.
// Setup (Cloudflare dashboard): Workers & Pages → Create → Worker → paste this file → Deploy,
// then Settings → Variables and Secrets → add a Secret named GEMINI_KEY with the Google AI Studio key.
// Only logged-in users of the site (Supabase accounts) can use it, so the key cannot be used by strangers.

const SB = 'https://kpwncoazmhrzrsuqnodo.supabase.co';
const SBK = 'sb_publishable_w2egZiwDuWc-GY_reKtEoQ_I2Ij-q1P';
// tried in this order; a model that does not exist (404) is skipped
const MODELS = ['gemini-flash-latest', 'gemini-3.5-flash', 'gemini-flash-lite-latest', 'gemini-2.5-flash'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
    if (!env.GEMINI_KEY) return json({ error: 'GEMINI_KEY fehlt im Worker' }, 500);

    // only logged-in users of the site
    const auth = req.headers.get('Authorization') || '';
    const u = await fetch(SB + '/auth/v1/user', { headers: { apikey: SBK, Authorization: auth } });
    if (!u.ok) return json({ error: 'Bitte anmelden' }, 401);

    let body;
    try { body = await req.json(); } catch { return json({ error: 'kein JSON' }, 400); }
    const words = (Array.isArray(body.words) ? body.words : []).map(String).map(w => w.trim()).filter(w => /^[а-яё -]{1,30}$/i.test(w)).slice(0, 10);
    const level = LEVELS.includes(body.level) ? body.level : 'A2';
    if (!words.length) return json({ error: 'keine Wörter' }, 400);

    const prompt = `Du schreibst kurze Lesetexte für eine Österreicherin, die Russisch lernt (Niveau ${level}).
Schreibe einen zusammenhängenden, natürlichen Text auf Russisch mit 6 bis 8 Sätzen – eine kleine Geschichte oder Alltagsszene, kein Wörterbuchbeispiel.
Benutze möglichst viele dieser Wörter, in passender grammatischer Form: ${words.join(', ')}.
Grammatik und Wortschatz müssen zum Niveau ${level} passen. Schreibe korrektes, natürliches Russisch, ohne Betonungszeichen.
Markiere jedes verwendete Wort aus der Liste mit doppelten Sternchen, z. B. **кошку**.
Gib zu jedem Satz eine natürliche deutsche Übersetzung (österreichisches Deutsch ist gut).
Antworte nur mit JSON: {"title": "kurzer deutscher Titel", "sentences": [{"ru": "...", "de": "..."}]}`;

    // 404 = model unknown, 500/503 = model busy: try the next model (and each busy one a second time)
    let last = '';
    for (const model of MODELS) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.9 } }),
        });
        if (r.status === 404) { last = `${model}: 404`; break; }
        if (r.status === 500 || r.status === 503) { last = `${model}: ${r.status}`; await new Promise(ok => setTimeout(ok, 800)); continue; }
        if (r.status === 429) return json({ error: 'Gerade zu viele Anfragen – bitte in einer Minute nochmal.' }, 429);
        if (!r.ok) {
          const msg = (await r.json().catch(() => ({})))?.error?.message || '';
          return json({ error: `Gemini-Fehler ${r.status}${msg ? ': ' + msg.slice(0, 160) : ''}` }, 502);
        }
        const g = await r.json();
        try {
          const t = JSON.parse(g.candidates[0].content.parts.map(p => p.text || '').join(''));
          const s = (t.sentences || []).filter(x => x && x.ru && x.de).slice(0, 10).map(x => [String(x.ru), String(x.de)]);
          if (s.length < 3) throw 0;
          return json({ title: String(t.title || 'Dein Text').slice(0, 80), lvl: level, s, model });
        } catch { last = `${model}: Antwort nicht lesbar`; break; }
      }
    }
    return json({ error: `Gemini gerade nicht erreichbar – bitte gleich nochmal (${last}).` }, 503);
  },
};
