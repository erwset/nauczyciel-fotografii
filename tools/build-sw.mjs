// Generuje sw.js: lista wszystkich plików strony + wersja z hasha zawartości.
// Uruchom po każdej zmianie plików strony:  node tools/build-sw.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SKIP = new Set(['.git', 'tools', '_test', 'sw.js', 'HANDOFF.md', '.gitignore', '.nojekyll']);
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || name.endsWith('.bak')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(relative(root, p).split(sep).join('/'));
  }
})(root);
files.sort();
const hash = createHash('sha256');
for (const f of files) hash.update(f).update(readFileSync(join(root, f)));
const version = hash.digest('hex').slice(0, 12);

const sw = `// PLIK GENEROWANY przez tools/build-sw.mjs. Nie edytuj ręcznie.
// Zapamiętuje całą stronę na urządzeniu, żeby działała bez internetu.
const CACHE = 'nauczyciel-fotografii-${version}';
const FILES = ${JSON.stringify(['./', ...files.map((f) => './' + f)], null, 1)};

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('nauczyciel-fotografii-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Najpierw pamięć (działa offline, ?v=N ignorowane), a czego brak, to z sieci.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)));
});
`;
writeFileSync(join(root, 'sw.js'), sw);
console.log('sw.js:', files.length, 'plików, wersja', version);
