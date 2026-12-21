// Cloudflare Worker for „Russisch ok“ (Gemini API):
//  - default: writes a short reading text with the user's words
//  - mode "explain": checks whether a wrong-marked answer is right after all, then explains the mistake (what, why, right answer, rule, memory tip)
//  - mode "scan": reads the Russian words from a photo of a sheet (vocabulary list, notes)
//  - mode "chat": role-play with a person from the „Welt“ tab (café waitress, taxi driver …)
//  - mode "word": explains a dictionary word (usage, similar words, examples, typical mistakes), optional follow-up question
//  - mode "practice": new gap exercises for the rules the learner got wrong
//  - mode "translate": translates a short Russian message (from another account) into German
// Setup (Cloudflare dashboard): Workers & Pages → Create → Worker → paste this file → Deploy,
// then Settings → Variables and Secrets → add a Secret named GEMINI_KEY with the Google AI Studio key.
// Only logged-in users of the site (Supabase accounts) can use it, so the key cannot be used by strangers.

const SB = 'https://kpwncoazmhrzrsuqnodo.supabase.co';
const SBK = 'sb_publishable_w2egZiwDuWc-GY_reKtEoQ_I2Ij-q1P';
// tried in this order; 404 (unknown) or 500/503 (busy) moves on to the next model
const MODELS = ['gemini-flash-latest', 'gemini-3.5-flash', 'gemini-flash-lite-latest', 'gemini-2.5-flash'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const LIMIT = 200; // KI requests per account and day

// who is learning: first name, level and recent weak points come from the site (data the learner really has); validated here
const learner = b => {
  const name = String(b.name || '').replace(/[^\p{L} -]/gu, '').trim().slice(0, 30) || 'die lernende Person';
  const level = LEVELS.includes(b.level) ? b.level : 'A2';
  const weak = (Array.isArray(b.weak) ? b.weak : []).map(x => str(x, 120)).filter(Boolean).slice(0, 5);
  return { name, level, weak };
};
const LEVEL_HINT = {
  A1: 'A1: nur sehr häufige Wörter, sehr kurze Sätze, Präsens, einfache Fragen',
  A2: 'A2: Alltagswortschatz, kurze Sätze, Vergangenheit und Zukunft, einfache Nebensätze',
  B1: 'B1: breiterer Wortschatz, längere Sätze, Meinungen und Begründungen, Aspekt bewusst eingesetzt',
  B2: 'B2: differenzierter Wortschatz, komplexe Sätze, Nuancen, Register und idiomatische Wendungen',
  C1: 'C1: präzise, stilistisch bewusste Sprache, auch seltene Konstruktionen',
};
// the same teaching rules for every mode
const TEACHER = L => `Du bist eine erfahrene, geduldige Russischlehrerin. Deine lernende Person heißt ${L.name}, spricht Deutsch (oft österreichisch) und lernt Russisch auf Niveau ${L.level} (${LEVEL_HINT[L.level]}).
Grundregeln:
- Russisch immer korrekt, natürlich und so, wie Muttersprachler heute sprechen; russische Wörter immer in kyrillischer Schrift.
- Erklärungen auf Deutsch, klar und knapp; Beispiele aus dem echten Alltag; Wortschatz passend zum Niveau.
- Erfinde keine Regeln, Formen, Bedeutungen oder Übersetzungen. Wenn du dir nicht sicher bist, sag das offen („Da bin ich nicht ganz sicher: …“).
- Unterscheide, wo es wichtig ist, zwischen neutral, förmlich, umgangssprachlich und salopp/derb.
- Russisch erlaubt oft mehrere richtige Lösungen: eine andere, aber korrekte Formulierung ist richtig.
- Keine Begrüßung, keine Anrede am Anfang, kein Lob-Floskel-Schluss.${L.weak.length ? '\n- Diese Punkte waren zuletzt schwierig: ' + L.weak.join('; ') + '. Greif sie auf, wenn es passt.' : ''}
`;

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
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

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
    if (!env.GEMINI_KEY) return json({ error: 'GEMINI_KEY fehlt im Worker' }, 500);

    // only logged-in users of the site
    const u = await fetch(SB + '/auth/v1/user', { headers: { apikey: SBK, Authorization: req.headers.get('Authorization') || '' } });
    if (!u.ok) return json({ error: 'Bitte anmelden' }, 401);

    // daily limit per account (tools/ki-limit.sql); without that SQL the call fails and the worker just goes on
    const hit = await fetch(SB + '/rest/v1/rpc/ki_hit', { method: 'POST', headers: { apikey: SBK, Authorization: req.headers.get('Authorization') || '', 'Content-Type': 'application/json' }, body: '{}' }).then(r => r.ok ? r.json() : 0).catch(() => 0);
    if (hit > LIMIT) return json({ error: `Für heute sind die ${LIMIT} KI-Anfragen aufgebraucht – morgen geht es weiter.` }, 429);

    let body;
    try { body = await req.json(); } catch { return json({ error: 'kein JSON' }, 400); }

    if (body.mode === 'word') {
      const word = str(body.word, 60), de = str(body.de, 200), pos = str(body.pos, 40), q = str(body.question, 300), prev = str(body.prev, 2500), info = str(body.info, 1500), L = learner(body);
      if (!word) return json({ error: 'kein Wort' }, 400);
      const prompt = q ? `${TEACHER(L)}
Ihr habt über das russische Wort „${word}“ (${de}) gesprochen.
Deine bisherige Erklärung: ${prev}
Nachfrage: ${q}
Wenn die Nachfrage unklar ist, stell eine kurze Rückfrage statt zu raten. Sonst antworte auf Deutsch, konkret (höchstens 6 Sätze), mit russischen Beispielen und deutscher Übersetzung.
Antworte nur mit JSON: {"text": "..."}`
      : `${TEACHER(L)}
Erkläre das russische Wort „${word}“ (${pos ? pos + ', ' : ''}Bedeutung laut Wörterbuch: ${de}).
Daten aus dem Wörterbuch der App (verlässlich – Formen und Bedeutungen von hier übernehmen, nicht neu erfinden):
${info || '(keine)'}
Schreib auf Deutsch, mit diesen kurzen Abschnitten (Überschrift jeweils als **Überschrift**), lass Abschnitte weg, die nicht passen:
**Bedeutungen** – jede Bedeutung getrennt, mit Stil (neutral, förmlich, umgangssprachlich, derb) und typischer Situation.
**Grammatik** – Wortart; bei Nomen Genus, Plural und eine wichtige Fallform; bei Verben Aspekt, Aspektpartner und Rektion (z. B. „кому?“ oder „на что?“); bei Adjektiven Kurzform, wenn üblich.
**Typische Verbindungen** – 2 bis 4 häufige Wortverbindungen mit Übersetzung.
**Beispiele** – 3 kurze, natürliche Sätze passend zum Niveau ${L.level}, jeweils mit deutscher Übersetzung.
**Typische Fehler** – was Deutschsprachige mit diesem Wort oft falsch machen (Fall, Aspekt, Präposition, falsche Freunde).
Insgesamt höchstens 220 Wörter.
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
      const L = learner(body);
      const prompt = `${TEACHER(L)}
Bei diesen Übungen hat ${L.name} Fehler gemacht:
${errs}
Erstelle 10 NEUE Lückenübungen, die genau dieselben Regeln trainieren (andere Sätze und Wörter, Niveau ${L.level}, natürliches Russisch, jeder Satz anders). Die Lücke muss eindeutig sein: genau EINE der vier Formen passt, die drei falschen sind in diesem Satz wirklich falsch.
Jede Übung: ein russischer Satz mit genau einer Lücke, geschrieben als „_“ (ein Unterstrich), die richtige Lösung (ein Wort oder eine Wortform), drei falsche, aber plausible Formen (z. B. andere Fälle oder Endungen desselben Wortes), die deutsche Übersetzung des ganzen Satzes und eine kurze Regel auf Deutsch (höchstens 12 Wörter).
Ohne Betonungszeichen. Die Lösung darf nicht schon im Satz stehen.
Antworte nur mit JSON: {"items": [{"ru": "Я живу в _.", "ok": "Вене", "wr": ["Вена", "Вену", "Веной"], "de": "Ich wohne in Wien.", "rule": "в + Präpositiv: Wo?"}]}`;
      const t = await gemini(env, prompt, 0.7, ['gemini-flash-latest', 'gemini-3.5-flash', 'gemini-flash-lite-latest', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      const items = (Array.isArray(t.items) ? t.items : []).filter(x => x && typeof x.ru === 'string' && x.ru.split('_').length === 2 && x.ok && Array.isArray(x.wr) && x.wr.length >= 2)
        .map(x => ({ ru: str(x.ru, 200), ok: str(x.ok, 60), wr: x.wr.slice(0, 3).map(w => str(w, 60)).filter(w => w && w !== x.ok), de: str(x.de, 200), rule: str(x.rule, 160) }))
        .filter(x => x.wr.length >= 2 && !x.ru.toLowerCase().includes(x.ok.toLowerCase()) && new Set(x.wr.map(w => w.toLowerCase())).size === x.wr.length)
        .filter((x, i, a) => a.findIndex(y => y.ru === x.ru) === i).slice(0, 10); // answer not given away, distinct wrong forms, no duplicate sentences
      if (items.length < 3) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      return json({ items, model: t.model });
    }

    if (body.mode === 'chat') {
      const L = learner(body), level = L.level;
      const hist = (Array.isArray(body.history) ? body.history : []).slice(-14)
        .map(m => `${m.role === 'user' ? L.name : str(body.who, 40)}: ${str(m.text, 300)}`).join('\n');
      if (!hist) return json({ error: 'keine Nachricht' }, 400);
      const prompt = `Du spielst eine Figur in einem Sprachlernspiel: ${str(body.who, 40)} (${str(body.role, 80)}). ${str(body.persona, 400)}
Du sprichst mit ${L.name}, die/der Deutsch spricht und Russisch lernt (Niveau ${level}: ${LEVEL_HINT[level]}).
Regeln:
- Antworte auf Russisch, in 1 bis 3 kurzen Sätzen, mit Wortschatz und Grammatik passend zu ${level}. Bleib in deiner Rolle und in der Situation.
- Halte das Gespräch am Laufen: reagiere auf das, was geschrieben wird, und stell oft eine einfache Gegenfrage.
- Übersetze die Nachrichten von ${L.name} nicht einfach. Wenn ${L.name} auf Deutsch oder Englisch schreibt, antworte trotzdem auf Russisch und zeig in "fix", wie man es auf Russisch sagt.
- Wenn ${L.name} eine Frage zur Sprache stellt (z. B. „Wie sagt man …?“, „Warum …?“), beantworte sie kurz auf Deutsch in "help" (höchstens 3 Sätze, mit russischem Beispiel) und spiel in "reply" normal weiter.
- Prüfe die letzte Nachricht von ${L.name}: Enthält sie Fehler (Fall, Verbform, Wortstellung, Wortwahl, unnatürliche Formulierung), schreibe in "fix" die korrigierte, natürliche Version und in "note" in einem kurzen deutschen Satz, was falsch war. Kleine Tippfehler nur in "fix", ohne "note". Ist sie korrekt, lass "fix" und "note" leer.
- "de" ist die deutsche Übersetzung deiner Antwort.
Bisheriges Gespräch:
${hist}
Antworte nur mit JSON: {"reply": "...", "de": "...", "fix": "", "note": "", "help": ""}`;
      const t = await gemini(env, prompt, 0.8, ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.5-flash', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      if (!t.reply) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      return json({ reply: String(t.reply).slice(0, 600), de: String(t.de || '').slice(0, 600), fix: String(t.fix || '').slice(0, 300), note: t.fix ? String(t.note || '').slice(0, 300) : '', help: String(t.help || '').slice(0, 800), model: t.model });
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
      const task = str(body.task, 300), given = str(body.given, 200), correct = str(body.correct, 300), L = learner(body);
      if (!task || !correct) return json({ error: 'Aufgabe fehlt' }, 400);
      const prompt = `${TEACHER(L)}
In einer Übung wurde die Antwort von ${L.name} als falsch gewertet. Prüfe zuerst ehrlich, ob sie nicht doch stimmt:
- "richtig": die Antwort ist korrekt und passt zur Aufgabe, nur anders formuliert als die Musterlösung (auch Synonyme, andere Wortstellung, andere korrekte Aspekt- oder Zeitform, wenn die Aufgabe das zulässt).
- "tippfehler": im Grunde richtig, nur ein kleiner Schreibfehler (ein Buchstabe, fehlendes ё, Weichheitszeichen …).
- "teilweise": der Kern stimmt, aber etwas fehlt oder ist falsch (z. B. ein Wort, eine Endung).
- "falsch": die Antwort passt nicht.
Dann erkläre auf Deutsch, knapp, in diesen Feldern (jeweils 1 bis 2 Sätze, bei "richtig" nur "warum" und "richtig" ausfüllen):
"was": was genau ist falsch (das konkrete Wort oder die Form nennen),
"warum": warum es falsch ist – der Denkfehler, oft durch den Vergleich mit dem Deutschen,
"richtig": die richtige Antwort (bei "richtig": die Antwort selbst bestätigen),
"regel": die Regel dahinter, mit einem zweiten kurzen russischen Beispiel und Übersetzung,
"merken": ein kurzer Merktipp.
Aufgabe: ${task}
Antwort von ${L.name}: ${given || '(leer)'}
Musterlösung: ${correct}
${body.full ? 'Ganzer Satz: ' + str(body.full, 300) : ''}
${body.de ? 'Deutsch: ' + str(body.de, 300) : ''}
${body.rule ? 'Regel aus der App: ' + str(body.rule, 300) : ''}
Antworte nur mit JSON: {"verdict": "falsch", "was": "", "warum": "", "richtig": "", "regel": "", "merken": ""}`;
      const t = await gemini(env, prompt, 0.2, ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.5-flash', 'gemini-2.5-flash']);
      if (t instanceof Response) return t;
      const verdict = ['richtig', 'tippfehler', 'teilweise', 'falsch'].includes(t.verdict) ? t.verdict : 'falsch';
      const v = given ? verdict : 'falsch'; // an empty answer is never right
      const f = k => str(t[k], 500).trim();
      const parts = { was: f('was'), warum: f('warum'), richtig: f('richtig'), regel: f('regel'), merken: f('merken') };
      if (!parts.warum && !parts.was) return json({ error: 'Antwort nicht lesbar – bitte nochmal.' }, 502);
      const text = [parts.was, parts.warum, parts.richtig && 'Richtig: ' + parts.richtig, parts.regel, parts.merken && 'Merktipp: ' + parts.merken].filter(Boolean).join('\n'); // for older versions of the site
      return json({ verdict: v, ...parts, text, model: t.model });
    }

    const words = (Array.isArray(body.words) ? body.words : []).map(String).map(w => w.trim()).filter(w => /^[а-яё -]{1,30}$/i.test(w)).slice(0, 10);
    const L = learner(body), level = L.level;
    if (!words.length) return json({ error: 'keine Wörter' }, 400);
    const prompt = `${TEACHER(L)}
Du schreibst einen kurzen Lesetext für ${L.name}.
Schreibe einen zusammenhängenden, natürlichen Text auf Russisch mit 6 bis 8 Sätzen – eine kleine Geschichte oder Alltagsszene, kein Wörterbuchbeispiel.
Benutze möglichst viele dieser Wörter, in passender grammatischer Form: ${words.join(', ')}.
Grammatik und Wortschatz müssen zum Niveau passen (${LEVEL_HINT[level]}); andere Wörter nur so schwer wie nötig. Schreibe korrektes, natürliches Russisch, ohne Betonungszeichen.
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
