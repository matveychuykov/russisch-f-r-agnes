// Cloudflare Worker for „Russisch ok“ (Gemini API):
//  - default: writes a short reading text with the user's words
//  - mode "explain": explains a mistake from an exercise
//  - mode "scan": reads the Russian words from a photo of a sheet (vocabulary list, notes)
//  - mode "chat": role-play with a person from the „Welt“ tab (café waitress, taxi driver …)
//  - mode "word": explains a dictionary word (usage, similar words, examples, typical mistakes), optional follow-up question
//  - mode "practice": new gap exercises for the rules the learner got wrong
//  - mode "translate": translates a short Russian message (from another account) into German
//  - GET /news: Russian headlines from the RSS feeds of DW and BBC News Russian, with German translations; cached 30 min, no login needed
// Setup (Cloudflare dashboard): Workers & Pages → Create → Worker → paste this file → Deploy,
// then Settings → Variables and Secrets → add a Secret named GEMINI_KEY with the Google AI Studio key.
// Only logged-in users of the site (Supabase accounts) can use it, so the key cannot be used by strangers.

const SB = 'https://kpwncoazmhrzrsuqnodo.supabase.co';
const SBK = 'sb_publishable_w2egZiwDuWc-GY_reKtEoQ_I2Ij-q1P';
// tried in this order; 404 (unknown) or 500/503 (busy) moves on to the next model
const MODELS = ['gemini-flash-latest', 'gemini-3.5-flash', 'gemini-flash-lite-latest', 'gemini-2.5-flash'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
const FEEDS = [['DW', 'https://rss.dw.com/rdf/rss-ru-all'], ['BBC', 'https://feeds.bbci.co.uk/russian/rss.xml']];
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });
const str = (x, n) => String(x ?? '').replace(/<[^>]+>/g, '').slice(0, n);

// asks Gemini for JSON; returns the parsed object or a Response with an error.
// Every attempt gets at most 25 s and the whole call about 70 s, so the site never runs into Cloudflare's timeout (524).
async function gemini(env, prompt, temperature, models = MODELS) {
  const parts = typeof prompt === 'string' ? [{ text: prompt }] : prompt;
  let last = '';
  const end = Date.now() + 70000;
  for (const model of models) {
    if (Date.now() > end - 5000) break;
    let r;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
        body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: 'application/json', temperature } }),
        signal: AbortSignal.timeout(Math.min(25000, end - Date.now())),
      });
    } catch { last = `${model}: zu langsam`; continue; }
    {
      if (r.status === 404) { last = `${model}: 404`; continue; }
      if (r.status >= 500) { last = `${model}: ${r.status}`; continue; }
      if (r.status === 429) { if (model !== models[models.length - 1]) { last = `${model}: 429`; continue; } return json({ error: 'Gerade zu viele Anfragen – bitte in einer Minute nochmal.' }, 429); }
      if (!r.ok) {
        const msg = (await r.json().catch(() => ({})))?.error?.message || '';
        return json({ error: `Gemini-Fehler ${r.status}${msg ? ': ' + msg.slice(0, 160) : ''}` }, 502);
      }
      const g = await r.json();
      try { return { ...JSON.parse(g.candidates[0].content.parts.map(p => p.text || '').join('')), model }; }
      catch { last = `${model}: Antwort nicht lesbar`; continue; }
    }
  }
  return json({ error: `Gemini gerade nicht erreichbar – bitte gleich nochmal (${last}).` }, 503);
}

// headlines for the TV in the „Welt“ room: one RSS fetch and one Gemini call per 30 minutes at most (Cloudflare cache)
const unxml = t => t.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); // entities first: descriptions carry escaped HTML
async function news(env, ctx) {
  const key = new Request('https://news.cache/v1'), hit = await caches.default.match(key);
  if (hit) return hit;
  const items = [];
  for (const [src, url] of FEEDS) {
    try {
      const x = await (await fetch(url, { signal: AbortSignal.timeout(8000) })).text();
      let n = 0;
      for (const m of x.matchAll(/<item\b[\s\S]*?<\/item>/g)) {
        const tag = t => unxml((m[0].match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || '');
        const title = tag('title'), link = tag('link');
        if (title && /^https:\/\/(www\.)?(dw\.com|bbc\.com|bbc\.co\.uk)\//.test(link)) { items.push({ src, title: title.slice(0, 200), link, desc: tag('description').slice(0, 300) }); if (++n === 8) break; }
      }
    } catch { /* one feed down: the other one still shows */ }
  }
  if (!items.length) return json({ error: 'Gerade keine Nachrichten erreichbar.' }, 502);
  if (env.GEMINI_KEY) {
    const t = await gemini(env, `Übersetze diese russischen Schlagzeilen ins Deutsche (kurz, sachlich, österreichisches Deutsch ist gut), in derselben Reihenfolge.
${items.map((x, i) => `${i + 1}. ${x.title}`).join('\n')}
Antworte nur mit JSON: {"de": ["...", "..."]}`, 0.2, ['gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-2.5-flash']);
    if (!(t instanceof Response) && Array.isArray(t.de)) items.forEach((x, i) => { x.de = str(t.de[i], 250); });
  }
  const res = json({ items, at: Date.now() });
  res.headers.set('Cache-Control', 'max-age=1800');
  ctx.waitUntil(caches.default.put(key, res.clone()));
  return res;
}

export default {
  async fetch(req, env, ctx) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method === 'GET' && new URL(req.url).pathname === '/news') return news(env, ctx);
    if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
    if (!env.GEMINI_KEY) return json({ error: 'GEMINI_KEY fehlt im Worker' }, 500);

    // only logged-in users of the site
    const u = await fetch(SB + '/auth/v1/user', { headers: { apikey: SBK, Authorization: req.headers.get('Authorization') || '' } });
    if (!u.ok) return json({ error: 'Bitte anmelden' }, 401);

    let body;
    try { body = await req.json(); } catch { return json({ error: 'kein JSON' }, 400); }

    if (body.mode === 'word') {
      const word = str(body.word, 60), de = str(body.de, 200), pos = str(body.pos, 40), q = str(body.question, 300), prev = str(body.prev, 2500);
      if (!word) return json({ error: 'kein Wort' }, 400);
      const prompt = q ? `Du bist eine Russischlehrerin für eine Österreicherin (Muttersprache Deutsch). Ihr habt über das russische Wort „${word}“ (${de}) gesprochen.
Deine bisherige Erklärung: ${prev}
Ihre Nachfrage: ${q}
Antworte auf Deutsch, kurz und konkret (höchstens 6 Sätze), mit russischen Beispielen in kyrillischer Schrift und deutscher Übersetzung. Keine Begrüßung, kein Schlusssatz.
Antworte nur mit JSON: {"text": "..."}`
      : `Du bist eine Russischlehrerin für eine Österreicherin (Muttersprache Deutsch). Erkläre das russische Wort „${word}“ (${pos ? pos + ', ' : ''}Bedeutung laut Wörterbuch: ${de}).
Schreib auf Deutsch, klar gegliedert, mit diesen kurzen Abschnitten (jeweils mit fett gesetzter Überschrift als **Überschrift**):
**Wann man es benutzt** – Bedeutung, Stil (neutral, umgangssprachlich, förmlich, derb), typische Situationen.
**Ähnliche Wörter** – womit man es verwechseln kann und worin der Unterschied liegt (nur wenn es solche gibt).
**Beispiele** – 3 kurze, natürliche russische Sätze, jeweils mit deutscher Übersetzung.
**Typische Fehler** – was Deutschsprachige mit diesem Wort oft falsch machen (Fall, Aspekt, Präposition, falsche Freunde).
Russische Wörter immer in kyrillischer Schrift. Keine Begrüßung, kein Schlusssatz. Insgesamt höchstens 180 Wörter.
Antworte nur mit JSON: {"text": "..."}`;
      const t = await gemini(env, prompt, 0.4, ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.5-flash', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      if (!t.text) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      return json({ text: String(t.text).slice(0, 3000), model: t.model });
    }

    if (body.mode === 'translate') {
      const text = str(body.text, 1000);
      if (!text) return json({ error: 'kein Text' }, 400);
      const t = await gemini(env, `Übersetze diese kurze russische Nachricht ins Deutsche (österreichisch, natürlich, gleicher Ton, Emojis behalten). Nur die Übersetzung.
Nachricht: ${text}
Antworte nur mit JSON: {"de": "..."}`, 0.2, ['gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      if (!t.de) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      return json({ de: String(t.de).slice(0, 1500), model: t.model });
    }

    if (body.mode === 'practice') {
      const errs = (Array.isArray(body.errors) ? body.errors : []).slice(0, 10)
        .map((e, i) => `${i + 1}. Aufgabe: ${str(e.task, 200)} | richtig: ${str(e.correct, 120)}${e.rule ? ' | Regel: ' + str(e.rule, 200) : ''}`).join('\n');
      if (!errs) return json({ error: 'keine Fehler' }, 400);
      const prompt = `Du bist eine Russischlehrerin. Eine Österreicherin, die Russisch lernt, hat bei diesen Übungen Fehler gemacht:
${errs}
Erstelle 10 NEUE Lückenübungen, die genau dieselben Regeln trainieren (andere Sätze und Wörter, gleiches Niveau, natürliches Russisch).
Jede Übung: ein russischer Satz mit genau einer Lücke, geschrieben als „_“ (ein Unterstrich), die richtige Lösung (ein Wort oder eine Wortform), drei falsche, aber plausible Formen (z. B. andere Fälle oder Endungen desselben Wortes), die deutsche Übersetzung des ganzen Satzes und eine kurze Regel auf Deutsch (höchstens 12 Wörter).
Ohne Betonungszeichen. Die Lösung darf nicht schon im Satz stehen.
Antworte nur mit JSON: {"items": [{"ru": "Я живу в _.", "ok": "Вене", "wr": ["Вена", "Вену", "Веной"], "de": "Ich wohne in Wien.", "rule": "в + Präpositiv: Wo?"}]}`;
      const t = await gemini(env, prompt, 0.7, ['gemini-flash-latest', 'gemini-3.5-flash', 'gemini-flash-lite-latest', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      const items = (Array.isArray(t.items) ? t.items : []).filter(x => x && typeof x.ru === 'string' && x.ru.split('_').length === 2 && x.ok && Array.isArray(x.wr) && x.wr.length >= 2)
        .map(x => ({ ru: str(x.ru, 200), ok: str(x.ok, 60), wr: x.wr.slice(0, 3).map(w => str(w, 60)).filter(w => w && w !== x.ok), de: str(x.de, 200), rule: str(x.rule, 160) }))
        .filter(x => x.wr.length >= 2).slice(0, 10);
      if (items.length < 3) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      return json({ items, model: t.model });
    }

    if (body.mode === 'chat') {
      const level = LEVELS.includes(body.level) ? body.level : 'A2';
      const hist = (Array.isArray(body.history) ? body.history : []).slice(-14)
        .map(m => `${m.role === 'user' ? 'Agnes' : str(body.who, 40)}: ${str(m.text, 300)}`).join('\n');
      if (!hist) return json({ error: 'keine Nachricht' }, 400);
      const prompt = `Du spielst eine Figur in einem Sprachlernspiel: ${str(body.who, 40)} (${str(body.role, 80)}). ${str(body.persona, 400)}
Du sprichst mit Agnes, einer Österreicherin, die Russisch lernt (Niveau ${level}).
Regeln:
- Antworte nur auf Russisch, in 1 bis 3 kurzen Sätzen, mit Wortschatz und Grammatik passend zu ${level}. Bleib immer in deiner Rolle und in der Situation.
- Halte das Gespräch am Laufen: reagiere auf das, was sie schreibt, und stell oft eine einfache Gegenfrage.
- Wenn Agnes auf Deutsch oder Englisch schreibt, antworte trotzdem einfach auf Russisch und hilf ihr, es auf Russisch zu sagen.
- Prüfe Agnes' letzte Nachricht: Wenn sie Fehler enthält, schreibe in "fix" ihre Nachricht korrekt auf Russisch (nur den korrigierten Satz). Wenn sie korrekt ist, lass "fix" leer.
- "de" ist die deutsche Übersetzung deiner Antwort.
Bisheriges Gespräch:
${hist}
Antworte nur mit JSON: {"reply": "...", "de": "...", "fix": ""}`;
      const t = await gemini(env, prompt, 0.8, ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.5-flash', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      if (!t.reply) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      return json({ reply: String(t.reply).slice(0, 600), de: String(t.de || '').slice(0, 600), fix: String(t.fix || '').slice(0, 300), model: t.model });
    }

    if (body.mode === 'scan') {
      const img = String(body.image || '');
      if (img.length < 100 || img.length > 12e6 || !/^[A-Za-z0-9+/=]+$/.test(img)) return json({ error: 'Kein Bild' }, 400);
      const prompt = `Auf dem Foto ist ein Blatt Papier oder ein Bildschirm mit russischen Wörtern: eine Vokabelliste, Notizen oder ein Text, oft handgeschrieben in russischer Schreibschrift.
Gehe so vor:
1. Lies das Blatt Zeile für Zeile und schreibe jede Zeile genau ab ("lines"). Achte bei Handschrift auf die typischen Formen der russischen Schreibschrift:
   т sieht aus wie ein lateinisches m, и wie u, д kann eine Schleife nach unten haben wie g, л und м beginnen mit einem kleinen Haken, ш hat drei Bögen (щ zusätzlich einen Haken unten),
   п und и sowie н sind leicht zu verwechseln, ь/ъ/ы genau unterscheiden, й hat ein Häkchen, ё zwei Punkte (oft weggelassen).
   Wenn ein Wort unklar ist, wähle das russische Wort, das von der Form her und im Zusammenhang (z. B. neben einer deutschen Übersetzung) am besten passt – erfinde keine Wörter.
2. Nimm daraus alle russischen Wörter ("words") in ihrer Grundform (Nomen im Nominativ Singular, Verben im Infinitiv, Adjektive männlich Nominativ Singular),
   klein geschrieben, ohne Betonungszeichen, ohne Wiederholungen. Lass Namen von Personen und Orten weg. Deutsche, englische oder andere Wörter gehören nicht dazu.
Antworte nur mit JSON: {"lines": ["...", "..."], "words": ["...", "..."]}`;
      // a stronger model first for handwriting; if it is not available or out of free quota, the Flash models take over
      const t = await gemini(env, [{ inline_data: { mime_type: 'image/jpeg', data: img } }, { text: prompt }], 0.1,
        ['gemini-pro-latest', 'gemini-flash-latest', 'gemini-3.5-flash', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      const words = [...new Set((Array.isArray(t.words) ? t.words : []).map(w => String(w).toLowerCase().trim()).filter(w => /^[а-яё-]{1,30}$/.test(w)))].slice(0, 300);
      const lines = (Array.isArray(t.lines) ? t.lines : []).map(l => String(l).slice(0, 200)).slice(0, 80);
      return json({ words, lines, model: t.model });
    }

    if (body.mode === 'explain') {
      const task = str(body.task, 300), given = str(body.given, 200), correct = str(body.correct, 300);
      if (!task || !correct) return json({ error: 'Aufgabe fehlt' }, 400);
      const prompt = `Du bist eine geduldige Russischlehrerin für eine Österreicherin (Muttersprache Deutsch).
In einer Übung hat sie einen Fehler gemacht. Erkläre auf Deutsch, sachlich und kurz (3 bis 5 Sätze):
warum ihre Antwort nicht passt und warum die richtige Antwort richtig ist. Nenne die Regel und, wenn hilfreich, ein zweites kurzes russisches Beispiel mit Übersetzung.
Wenn ihre Antwort auch möglich wäre, sag das ehrlich.
Beginne direkt mit der Erklärung: keine Begrüßung, keine Anrede, kein Lob, keine Ermutigung und kein Schlusssatz wie „Mach weiter so“.
Schreibe russische Wörter immer in kyrillischer Schrift, nie in lateinischen Buchstaben.
Aufgabe: ${task}
Ihre Antwort: ${given || '(leer)'}
Richtige Antwort: ${correct}
${body.full ? 'Ganzer Satz: ' + str(body.full, 300) : ''}
${body.de ? 'Deutsch: ' + str(body.de, 300) : ''}
${body.rule ? 'Regel aus der App: ' + str(body.rule, 300) : ''}
Antworte nur mit JSON: {"text": "deine Erklärung"}`;
      const t = await gemini(env, prompt, 0.4, ['gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-3.5-flash-lite', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      if (!t.text) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      // safety net: drop a greeting at the start and pep talk at the end, if the model adds them anyway
      const text = String(t.text).trim()
        .replace(/^(liebe grüße|hallo|hi|hey|servus|guten tag|liebe [^,!.]{0,20})[^.!?]*[.!?]\s*/i, '')
        .replace(/\s*[^.!?]*\b(mach weiter so|weiter so|du machst das (toll|super|gut)|viel erfolg|bleib dran|nur mut)[^.!?]*[.!?]?\s*$/i, '');
      return json({ text: text.slice(0, 1500), model: t.model });
    }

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
    const t = await gemini(env, prompt, 0.9);
    if (t instanceof Response) return t;
    const s = (t.sentences || []).filter(x => x && x.ru && x.de).slice(0, 10).map(x => [String(x.ru), String(x.de)]);
    if (s.length < 3) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
    return json({ title: String(t.title || 'Dein Text').slice(0, 80), lvl: level, s, model: t.model });
  },
};
