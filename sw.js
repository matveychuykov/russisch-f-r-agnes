// Offline cache and updates. DV is set by tools/stamp.py, so every data build makes a new service worker.
const DV = 'a883bd49';
const C = 'russisch-ok-' + DV;
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'favicon.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'img/ui/win.webp', 'img/ui/lose.webp', 'fonts/golos-text-cyrillic-wght-normal.woff2', 'fonts/golos-text-latin-wght-normal.woff2',
  ...['dict.tsv', 'grammar.json', 'pronouns.json', 'sentences.json', 'welt.json'].map(f => f + '?v=' + DV)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('russisch-ok-') && k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll())
    .then(cs => cs.forEach(c => c.postMessage({ dv: DV }))));  // an open page with older data shows the update bar
});

const put = (req, res) => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(C).then(c => c.put(req, cp)); } return res; };
const within = (p, ms) => new Promise((ok, no) => { const t = setTimeout(no, ms); p.then(v => { clearTimeout(t); ok(v); }, no); });

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.searchParams.has('pv')) return;
  if (u.hostname.endsWith('.supabase.co')) return;  // account sync must never come from the cache  // the page's own update check goes straight to the network
  if (r.mode === 'navigate' && r.destination === 'document') {  // not the frame of the 3D world
    // the page: network first, past the HTTP cache (GitHub Pages allows 10 min), so a new version shows at once;
    // the cached copy when offline or the network hangs
    e.respondWith(within(fetch(r.url, { cache: 'no-cache' }), 4000).then(res => put('index.html', res)).catch(() => caches.match('index.html').then(m => m || fetch(r))));
  } else {
    // data, images, fonts: from the cache, refreshed in the background.
    // Versioned data too: right after a deploy the CDN can still hand out the old file under the new ?v=, and pure cache-first would keep it forever.
    e.respondWith(caches.match(r).then(m => { const net = fetch(r).then(res => put(r, res)).catch(() => m); return m || net; }));
  }
});
