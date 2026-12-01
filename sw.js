// PLIK GENEROWANY przez tools/build-sw.mjs. Nie edytuj ręcznie.
// Zapamiętuje całą stronę na urządzeniu, żeby działała bez internetu.
const CACHE = 'nauczyciel-fotografii-1bf4511aebc4';
const FILES = [
 "./",
 "./assets/common.js",
 "./assets/style.css",
 "./assets/techniki-1.js",
 "./assets/techniki-2.js",
 "./icons/apple-touch-icon.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-maskable-512.png",
 "./index.html",
 "./lekcje/01-cztery-aparaty.html",
 "./lekcje/02-bayer.html",
 "./lekcje/03-matryca-crop.html",
 "./lekcje/04-ekspozycja.html",
 "./lekcje/05-iso-szum.html",
 "./lekcje/06-migawka.html",
 "./lekcje/07-glebia-ostrosci.html",
 "./lekcje/08-obiektywy.html",
 "./lekcje/09-pomiar-ettr-slog.html",
 "./lekcje/10-telefon-obliczeniowa.html",
 "./lekcje/11-kelvin-tint.html",
 "./lekcje/12-raw.html",
 "./lekcje/13-gamma.html",
 "./lekcje/14-bity-banding.html",
 "./lekcje/15-kolejnosc.html",
 "./lekcje/16-jak-widzimy-kolor.html",
 "./lekcje/17-rgb-hsl-lab.html",
 "./lekcje/18-gamut.html",
 "./lekcje/19-konwersja-przypisanie.html",
 "./lekcje/20-zarzadzanie-kolorem.html",
 "./lekcje/21-log.html",
 "./lekcje/22-lut.html",
 "./lekcje/23-monitor-d65.html",
 "./lekcje/24-histogram-waveform.html",
 "./lekcje/25-vectorscope.html",
 "./lekcje/26-krzywe.html",
 "./lekcje/27-korekcja-grading.html",
 "./lekcje/28-kontrast.html",
 "./lekcje/29-separacja-gestosc.html",
 "./lekcje/30-skora.html",
 "./lekcje/31-emulacja-filmu.html",
 "./lekcje/32-preset.html",
 "./lekcje/33-referencja.html",
 "./lekcje/34-eksport.html",
 "./lekcje/35-panning.html",
 "./lekcje/36-duchy-dlugi-czas.html",
 "./lekcje/37-podwojna-ekspozycja.html",
 "./lekcje/38-ruch-aparatu.html",
 "./lekcje/39-lampa-dlugi-czas.html",
 "./lekcje/40-gwiazdy.html",
 "./lekcje/41-hdr-bracketing.html",
 "./lekcje/42-brenizer.html",
 "./lekcje/43-gwiazdki-slonca.html",
 "./lekcje/44-pinhole.html",
 "./lekcje/45-schwarzschild.html",
 "./lekcje/46-cz-b-filtry.html",
 "./manifest.webmanifest",
 "./techniki.html"
];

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
