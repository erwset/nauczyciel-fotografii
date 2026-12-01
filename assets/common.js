/* Nauczyciel — wspólne narzędzia lekcji (zwykły skrypt, działa też z file://) */
(function () {
  const N = (window.N = {});

  /* ---------- spis lekcji (kolejność = kolejność stron "dalej / wstecz") ---------- */
  N.LESSONS = [
    { id: 1, mod: 'A', file: '01-cztery-aparaty.html', title: 'Cztery aparaty, jedna zasada' },
    { id: 2, mod: 'A', file: '02-bayer.html', title: 'Od fotonu do piksela: filtr Bayera' },
    { id: 3, mod: 'A', file: '03-matryca-crop.html', title: 'Wielkość matrycy i crop 1,5×' },
    { id: 4,  mod: 'A', file: '04-ekspozycja.html',         title: 'Ekspozycja w stopniach EV' },
    { id: 5, mod: 'A', file: '05-iso-szum.html', title: 'ISO i szum' },
    { id: 6, mod: 'A', file: '06-migawka.html', title: 'Migawka i poruszenie' },
    { id: 7,  mod: 'A', file: '07-glebia-ostrosci.html',    title: 'Głębia ostrości i zone focusing' },
    { id: 8, mod: 'A', file: '08-obiektywy.html', title: 'Obiektywy: perspektywa, bokeh, dyfrakcja' },
    { id: 9, mod: 'A', file: '09-pomiar-ettr-slog.html', title: 'Pomiar światła, ETTR, S-Log2' },
    { id: 10, mod: 'A', file: '10-telefon-obliczeniowa.html', title: 'Fotografia obliczeniowa w telefonie' },
    { id: 11, mod: 'A', file: '11-kelvin-tint.html', title: 'Barwa światła: Kelvin i tint' },
    { id: 12, mod: 'B', file: '12-raw.html', title: 'RAW: surowe, liniowe dane' },
    { id: 13, mod: 'B', file: '13-gamma.html',              title: 'Gamma: dlaczego obraz ma krzywą' },
    { id: 14, mod: 'B', file: '14-bity-banding.html',       title: 'Bity i banding' },
    { id: 15, mod: 'B', file: '15-kolejnosc.html', title: 'Kolejność: szum → ostrzenie → kolor' },
    { id: 16, mod: 'C', file: '16-jak-widzimy-kolor.html', title: 'Jak widzimy kolor' },
    { id: 17, mod: 'C', file: '17-rgb-hsl-lab.html', title: 'RGB, HSL, Lab, LCh' },
    { id: 18, mod: 'C', file: '18-gamut.html',              title: 'Gamut na diagramie' },
    { id: 19, mod: 'C', file: '19-konwersja-przypisanie.html', title: 'Konwersja a przypisanie profilu' },
    { id: 20, mod: 'C', file: '20-zarzadzanie-kolorem.html', title: 'Zarządzanie kolorem w Twoim zestawie' },
    { id: 21, mod: 'C', file: '21-log.html', title: 'Log a obraz gotowy do wyświetlenia' },
    { id: 22, mod: 'C', file: '22-lut.html',                title: 'LUT od środka' },
    { id: 23, mod: 'C', file: '23-monitor-d65.html', title: 'Monitor, D65 i Instagram' },
    { id: 24, mod: 'D', file: '24-histogram-waveform.html', title: 'Histogram i waveform' },
    { id: 25, mod: 'D', file: '25-vectorscope.html', title: 'Vectorscope i linia skóry' },
    { id: 26, mod: 'D', file: '26-krzywe.html',             title: 'Krzywe' },
    { id: 27, mod: 'E', file: '27-korekcja-grading.html', title: 'Korekcja a grading' },
    { id: 28, mod: 'E', file: '28-kontrast.html', title: 'Kontrast tonalny a kontrast koloru' },
    { id: 29, mod: 'E', file: '29-separacja-gestosc.html',  title: 'Separacja kolorów i gęstość' },
    { id: 30, mod: 'E', file: '30-skora.html', title: 'Skóra i kolory pamięciowe' },
    { id: 31, mod: 'E', file: '31-emulacja-filmu.html',     title: 'Emulacja filmu' },
    { id: 32, mod: 'E', file: '32-preset.html', title: 'Anatomia presetu' },
    { id: 33, mod: 'E', file: '33-referencja.html', title: 'Kradzież koloru z referencji' },
    { id: 34, mod: 'E', file: '34-eksport.html', title: 'Eksport na sieć' },
    { id: 35, mod: 'F', file: '35-panning.html',            title: 'Panning' },
    { id: 36, mod: 'F', file: '36-duchy-dlugi-czas.html',   title: 'Duchy w tłumie i długi czas' },
    { id: 37, mod: 'G', file: '37-podwojna-ekspozycja.html', title: 'Podwójna ekspozycja' },
    { id: 38, mod: 'G', file: '38-ruch-aparatu.html',        title: 'ICM, zoom burst i obrót' },
    { id: 39, mod: 'G', file: '39-lampa-dlugi-czas.html',    title: 'Lampa + długi czas' },
    { id: 40, mod: 'G', file: '40-gwiazdy.html',             title: 'Gwiazdy: reguła 500/NPF i ślady' },
    { id: 41, mod: 'G', file: '41-hdr-bracketing.html',      title: 'HDR i bracketing' },
    { id: 42, mod: 'G', file: '42-brenizer.html',            title: 'Metoda Brenizera' },
    { id: 43, mod: 'G', file: '43-gwiazdki-slonca.html',     title: 'Gwiazdki od słońca' },
    { id: 44, mod: 'G', file: '44-pinhole.html',             title: 'Pinhole' },
    { id: 45, mod: 'G', file: '45-schwarzschild.html',       title: 'Długie czasy na filmie (Schwarzschild)' },
    { id: 46, mod: 'G', file: '46-cz-b-filtry.html',         title: 'Czarno-białe z filtrem kolorowym' },
  ];
  N.MODULES = { A: 'Aparat', B: 'Plik i dane', C: 'Kolor i przestrzenie barw', D: 'Pomiar', E: 'Color grading', F: 'W terenie', G: 'Techniki artystyczne' };
  N.OPS = {
    1: 'Podwajanie', 2: 'Logarytm', 3: 'Mnożenie', 4: 'Krzywa', 5: 'Średnia ważona', 6: 'Mikser 3×3',
    7: 'Tablica + zgadywanie pomiędzy', 8: 'Kąt i odległość', 9: 'Statystyka', 10: 'Schodki', 11: 'Częstotliwości',
  };

  /* ---------- drobne pomocniki ---------- */
  N.$ = (s, r = document) => r.querySelector(s);
  N.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  N.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  N.lerp = (a, b, t) => a + (b - a) * t;
  N.fmt = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('pl-PL');
  N.gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  N.css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  /* Kolor: sRGB <-> liniowe (wartości 0..1) */
  N.srgbToLin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  N.linToSrgb = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
  N.luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b; // waga Rec.709 (liniowo)
  const L2S = new Uint8ClampedArray(4097);
  for (let i = 0; i <= 4096; i++) L2S[i] = Math.round(255 * N.linToSrgb(i / 4096));
  N.lin8 = (v) => (v <= 0 ? 0 : v >= 1 ? 255 : L2S[(v * 4096) | 0]); // liniowe -> bajt sRGB
  N.S2L = new Float32Array(256);
  for (let i = 0; i < 256; i++) N.S2L[i] = N.srgbToLin(i / 255);

  /* ---------- obraz roboczy: {w, h, d: Float32Array RGB liniowe, m: maska tematu 0..1} ---------- */
  N.makeImage = (w, h) => ({ w, h, d: new Float32Array(w * h * 3), m: new Float32Array(w * h) });
  N.cloneImage = (im) => ({ w: im.w, h: im.h, d: new Float32Array(im.d), m: new Float32Array(im.m) });

  /* Przykładowa scena (liniowe światło, "scene-referred": słońce > 1).
     Zawiera: niebo z gradientem, słońce, ciemne wzgórza, trawę, postać (skóra + czerwona kurtka),
     turkusową tabliczkę oraz trzy karty: biała (0.9), szara 18% (0.18), czarna (0.01).
     Maska m = 1 tam, gdzie jest postać (temat w ostrości). */
  N.scene = function (w = 480, h = 300) {
    const im = N.makeImage(w, h), d = im.d, m = im.m;
    const sunX = 0.8 * w, sunY = 0.36 * h, sunR = 0.03 * w;
    const cx = 0.34 * w, headY = 0.37 * h, rx = 0.042 * w, ry = 0.075 * h;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / h, p = y * w + x, i = p * 3;
      let r, g, b, mk = 0;
      const hill = 0.56 + 0.035 * Math.sin(u * 9) + 0.02 * Math.sin(u * 23 + 1);
      if (v < hill) {
        const t = v / hill;
        r = 0.1 + 0.7 * t * t; g = 0.2 + 0.36 * t * t; b = 0.6 - 0.22 * t * t;
        const dx = x - sunX, dy = y - sunY, dd = Math.sqrt(dx * dx + dy * dy);
        const glow = Math.exp(-dd / (0.1 * w)) * 1.4;
        r += glow; g += glow * 0.68; b += glow * 0.3;
        if (dd < sunR) { r = 14; g = 12; b = 9; }
      } else if (v < hill + 0.06) {
        r = 0.03; g = 0.055; b = 0.065;
      } else {
        const t = (v - hill) / (1 - hill);
        const n = Math.sin(x * 1.7 + y * 3.1) * Math.sin(x * 0.37 - y * 0.9);
        r = 0.065 * (1 - 0.5 * t) * (1 + 0.3 * n); g = 0.15 * (1 - 0.5 * t) * (1 + 0.3 * n); b = 0.03;
      }
      // turkusowa tabliczka (lewa strona)
      if (u > 0.07 && u < 0.19 && v > 0.6 && v < 0.72) { r = 0.01; g = 0.3; b = 0.34; }
      if (u > 0.125 && u < 0.135 && v >= 0.72 && v < 0.86) { r = 0.05; g = 0.04; b = 0.03; }
      // karty: biała / szara 18% / czarna
      if (v > 0.8 && v < 0.92) {
        if (u > 0.58 && u < 0.65) { r = g = b = 0.9; }
        else if (u >= 0.65 && u < 0.72) { r = g = b = 0.18; }
        else if (u >= 0.72 && u < 0.79) { r = g = b = 0.01; }
      }
      // postać: tułów (czerwona kurtka)
      const top = 0.45 * h;
      if (y > top) {
        const tt = (y - top) / (h - top), half = (0.045 + 0.08 * Math.min(1, tt * 1.6)) * w;
        if (Math.abs(x - cx) < half) {
          const s = 0.55 + 0.45 * N.clamp((x - cx) / half * 0.5 + 0.5);
          r = 0.42 * s; g = 0.035 * s; b = 0.03 * s; mk = 1;
        }
      }
      // szyja
      if (Math.abs(x - cx) < 0.014 * w && y > headY + ry * 0.8 && y <= top + 2) { r = 0.3; g = 0.16; b = 0.11; mk = 1; }
      // głowa (skóra) + włosy
      const ex = (x - cx) / rx, ey = (y - headY) / ry;
      if (ex * ex + ey * ey < 1) {
        const s = 0.55 + 0.5 * N.clamp(ex * 0.5 + 0.5);
        if (ey < -0.45 || (ex < -0.7 && ey < 0.3)) { r = 0.03; g = 0.02; b = 0.015; }
        else { r = 0.5 * s; g = 0.28 * s; b = 0.19 * s; }
        mk = 1;
      }
      d[i] = r; d[i + 1] = g; d[i + 2] = b; m[p] = mk;
    }
    return im;
  };

  /* Wczytanie zdjęcia użytkownika -> obraz roboczy (liniowy). Nic nie jest wysyłane. */
  N.fromImageElement = function (img, maxW = 480) {
    const sc = Math.min(1, maxW / img.naturalWidth);
    const w = Math.max(1, Math.round(img.naturalWidth * sc)), h = Math.max(1, Math.round(img.naturalHeight * sc));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const cx = c.getContext('2d'); cx.drawImage(img, 0, 0, w, h);
    const px = cx.getImageData(0, 0, w, h).data, im = N.makeImage(w, h);
    for (let p = 0, i = 0, j = 0; p < w * h; p++, i += 3, j += 4) {
      im.d[i] = N.S2L[px[j]]; im.d[i + 1] = N.S2L[px[j + 1]]; im.d[i + 2] = N.S2L[px[j + 2]];
      im.m[p] = 1;
    }
    return im;
  };

  /* Przyciski "Przykładowa scena / Wczytaj własne zdjęcie". onImage(im, isScene) */
  N.photoPicker = function (container, onImage, opts = {}) {
    const maxW = opts.maxW || N.defaultW();
    const wrap = document.createElement('div'); wrap.className = 'row';
    const bScene = document.createElement('button'); bScene.className = 'btn on'; bScene.textContent = 'Przykładowa scena';
    const label = document.createElement('label'); label.className = 'btn'; label.textContent = 'Wczytaj własne zdjęcie';
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = N.ACCEPT; inp.hidden = true; label.appendChild(inp);
    const note = document.createElement('span'); note.className = 'note'; note.textContent = 'zdjęcie zostaje na Twoim urządzeniu';
    wrap.append(bScene, label, note); container.appendChild(wrap);
    bScene.onclick = () => { bScene.classList.add('on'); label.classList.remove('on'); onImage(N.scene(maxW, Math.round(maxW * 0.625)), true); };
    inp.onchange = () => {
      const f = inp.files && inp.files[0]; if (!f) return;
      N.readPhotoFile(f, maxW).then((im) => { bScene.classList.remove('on'); label.classList.add('on'); onImage(im, false); })
        .catch((e) => { note.textContent = e.message; });
    };
    onImage(N.scene(maxW, Math.round(maxW * 0.625)), true);
  };

  /* ================= czytnik plików zdjęć: JPG / PNG / DNG / ARW / TIFF + EXIF =================
     RAW (DNG, ARW): przeglądarka nie umie wywołać surowych danych, więc bierzemy największy
     wbudowany podgląd JPEG, który aparat/telefon zapisuje w środku pliku. Metadane -> im.meta. */
  N.ACCEPT = 'image/*,.jpg,.jpeg,.png,.webp,.dng,.arw,.tif,.tiff,.heic,.heif,.DNG,.ARW,.TIF,.TIFF,.HEIC';
  const TSIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8, 13: 4 };
  /* Parser TIFF/EXIF. dv = DataView całego pliku, base = początek nagłówka TIFF. Zwraca listę IFD (obiekty tag -> wartość). */
  N.parseTiff = function (dv, base = 0) {
    const L = dv.byteLength;
    if (base + 8 > L) return null;
    const bo = dv.getUint16(base); if (bo !== 0x4949 && bo !== 0x4d4d) return null;
    const le = bo === 0x4949;
    const u8 = (o) => dv.getUint8(base + o), u16 = (o) => dv.getUint16(base + o, le), u32 = (o) => dv.getUint32(base + o, le), i32 = (o) => dv.getInt32(base + o, le);
    if (u16(2) !== 42) return null;
    const val = (type, cnt, at) => {
      const sz = TSIZE[type] || 1, p = sz * cnt <= 4 ? at : u32(at);
      if (base + p + sz * Math.min(cnt, 1) > L) return undefined;
      if (type === 2) { let s = ''; for (let i = 0; i < Math.min(cnt, 256) && base + p + i < L; i++) { const c = u8(p + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); }
      const n = Math.min(cnt, 64), out = [];
      for (let i = 0; i < n; i++) {
        if (type === 3 || type === 8) out.push(u16(p + i * 2));
        else if (type === 4 || type === 13) out.push(u32(p + i * 4));
        else if (type === 9) out.push(i32(p + i * 4));
        else if (type === 5) { const d = u32(p + i * 8 + 4); out.push(d ? u32(p + i * 8) / d : 0); }
        else if (type === 10) { const d = i32(p + i * 8 + 4); out.push(d ? i32(p + i * 8) / d : 0); }
        else out.push(u8(p + i));
      }
      return cnt === 1 ? out[0] : out;
    };
    const ifds = [], seen = new Set();
    const read = (off, name) => {
      if (!off || seen.has(off) || base + off + 2 > L || ifds.length > 30) return;
      seen.add(off);
      const n = u16(off); if (n > 1000 || base + off + 2 + n * 12 > L) return;
      const ifd = { _name: name };
      for (let k = 0; k < n; k++) { const e = off + 2 + k * 12; try { ifd[u16(e)] = val(u16(e + 2), u32(e + 4), e + 8); } catch (_) {} }
      ifds.push(ifd);
      [].concat(ifd[0x014a] || []).forEach((o, k) => read(o, name + '/sub' + k));
      if (ifd[0x8769]) read(ifd[0x8769], 'exif');
      const next = u32(off + 2 + n * 12); if (next) read(next, name === 'ifd0' ? 'ifd1' : name + '+');
    };
    read(u32(4), 'ifd0');
    return ifds;
  };
  /* Sprawdź, czy pod adresem jest zwykły JPEG (SOF0/1/2, nie bezstratny SOF3 z danymi RAW). Zwraca {w,h} albo null. */
  const jpegInfo = (dv, off, len) => {
    if (off + 4 > dv.byteLength || dv.getUint16(off) !== 0xffd8) return null;
    let p = off + 2; const end = Math.min(dv.byteLength, off + len);
    while (p + 9 < end) {
      if (dv.getUint8(p) !== 0xff) return null;
      const m = dv.getUint8(p + 1), sl = dv.getUint16(p + 2);
      if (m === 0xc0 || m === 0xc1 || m === 0xc2) return { h: dv.getUint16(p + 5), w: dv.getUint16(p + 7) };
      if (m === 0xc3 || m === 0xda) return null;
      p += 2 + sl;
    }
    return null;
  };
  /* Opis profilu ICC (np. "Display P3", "sRGB IEC61966-2.1"). */
  const iccDesc = (dv, off) => {
    try {
      const n = dv.getUint32(off + 128);
      for (let k = 0; k < n; k++) {
        const t = off + 132 + k * 12;
        if (dv.getUint32(t) !== 0x64657363) continue; // 'desc'
        const p = off + dv.getUint32(t + 4), type = dv.getUint32(p);
        if (type === 0x64657363) { const len = dv.getUint32(p + 8); let s = ''; for (let i = 0; i < len - 1; i++) s += String.fromCharCode(dv.getUint8(p + 12 + i)); return s.trim(); }
        if (type === 0x6d6c7563) { const rec = p + 16, sl = dv.getUint32(rec + 4), so = dv.getUint32(rec + 8); let s = ''; for (let i = 0; i < sl; i += 2) s += String.fromCharCode(dv.getUint16(p + so + i)); return s.trim(); }
      }
    } catch (_) {}
    return '';
  };
  /* Metadane z listy IFD. */
  const metaFromIfds = (ifds, meta) => {
    const get = (tag) => { for (const f of ifds) if (f[tag] !== undefined && f[tag] !== '') return f[tag]; };
    const num = (v) => (Array.isArray(v) ? v[0] : v);
    meta.make = get(0x010f) || meta.make; meta.model = get(0x0110) || meta.model;
    const lens = get(0xa434); if (lens && !/^[-\s0]*$/.test(lens)) meta.lens = lens;
    const f = num(get(0x829d)), t = num(get(0x829a)), iso = num(get(0x8827)), fl = num(get(0x920a)), f35 = num(get(0xa405)), bias = num(get(0x9204));
    if (f > 0) meta.f = f; if (t > 0) meta.t = t; if (iso > 0) meta.iso = iso; if (fl > 0) meta.focal = fl; if (f35 > 0) meta.focal35 = f35;
    if (bias !== undefined) meta.bias = bias;
    meta.date = get(0x9003) || get(0x0132) || meta.date;
    const cs = get(0xa001); if (cs === 1) meta.colorSpace = 'sRGB'; else if (cs === 0xffff) meta.colorSpace = 'nieokreślona (zwykle Adobe RGB albo P3)';
    meta.orientation = num(get(0x0112)) || 1;
    if (get(0xc612)) meta.dng = true;
    return meta;
  };
  /* Główna funkcja: File -> Promise<{source (Blob do wyświetlenia albo null), meta, raw?}> */
  N.inspectFile = async function (file) {
    const buf = await file.arrayBuffer(), dv = new DataView(buf), L = buf.byteLength;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const meta = { name: file.name, size: file.size, ext };
    const b0 = L > 12 ? dv.getUint16(0) : 0;
    // JPEG
    if (b0 === 0xffd8) {
      meta.kind = 'JPEG'; meta.bits = 8;
      let p = 2;
      while (p + 4 < L && dv.getUint8(p) === 0xff) {
        const m = dv.getUint8(p + 1), sl = dv.getUint16(p + 2);
        if (m === 0xe1 && dv.getUint32(p + 4) === 0x45786966) { const ifds = N.parseTiff(dv, p + 10); if (ifds) metaFromIfds(ifds, meta); }
        if (m === 0xe2 && dv.getUint32(p + 4) === 0x4943435f && !meta.icc) meta.icc = iccDesc(dv, p + 18);
        if (m === 0xc0 || m === 0xc1 || m === 0xc2) { meta.h = dv.getUint16(p + 5); meta.w = dv.getUint16(p + 7); }
        if (m === 0xda) break;
        p += 2 + sl;
      }
      meta.source = 'plik JPEG (8 bitów, już wywołany przez aparat albo telefon)';
      meta.orientation = 1; // przeglądarka sama obraca JPEG wg EXIF
      return { blob: file, meta };
    }
    // PNG
    if (L > 33 && dv.getUint32(0) === 0x89504e47) {
      meta.kind = 'PNG'; meta.w = dv.getUint32(16); meta.h = dv.getUint32(20); meta.bits = dv.getUint8(24);
      let p = 8;
      while (p + 12 < L) { const len = dv.getUint32(p), type = dv.getUint32(p + 4); if (type === 0x69434350) { let s = ''; for (let i = 0; i < 79; i++) { const c = dv.getUint8(p + 8 + i); if (!c) break; s += String.fromCharCode(c); } meta.icc = s; } if (type === 0x49444154) break; p += 12 + len; }
      meta.source = `plik PNG (${meta.bits} bitów na kanał${meta.bits > 8 ? '; przeglądarka pokaże go w 8 bitach' : ''})`;
      return { blob: file, meta };
    }
    // TIFF / DNG / ARW
    if (b0 === 0x4949 || b0 === 0x4d4d) {
      const ifds = N.parseTiff(dv, 0) || [];
      metaFromIfds(ifds, meta);
      meta.kind = meta.dng ? 'DNG' : ext === 'arw' || /sony/i.test(meta.make || '') ? 'ARW' : 'TIFF';
      // największy wbudowany JPEG
      let best = null;
      const consider = (off, len) => { if (!(off > 0 && len > 0) || off + len > L) return; const j = jpegInfo(dv, off, len); if (j && (!best || j.w * j.h > best.w * best.h)) best = { off, len, ...j }; };
      for (const f of ifds) {
        consider(f[0x0201], f[0x0202]);
        const so = f[0x0111], sc = f[0x0117];
        if ((f[0x0103] === 6 || f[0x0103] === 7) && !Array.isArray(so) && !Array.isArray(sc)) consider(so, sc);
        if (meta.kind !== 'TIFF' && (f[0x0106] === 32803 || f[0x0106] === 34892)) { // dane RAW: rozmiar i bity
          const bps = f[0x0102]; meta.rawBits = Array.isArray(bps) ? bps[0] : bps; meta.w = f[0x0100]; meta.h = f[0x0101];
        }
      }
      if (best) {
        meta.preview = { w: best.w, h: best.h };
        meta.source = `wbudowany podgląd JPEG ${best.w}×${best.h} z pliku ${meta.kind} (surowe dane ${meta.rawBits ? meta.rawBits + '-bitowe ' : ''}zostają w pliku; podgląd ma krzywą i kolory aparatu)`;
        return { blob: new Blob([buf.slice(best.off, best.off + best.len)], { type: 'image/jpeg' }), meta };
      }
      if (meta.kind === 'TIFF') { // prosty nieskompresowany TIFF 8/16 bit RGB
        const f = ifds[0] || {}, bps = [].concat(f[0x0102] || 8), spp = f[0x0115] || 1, comp = f[0x0103] || 1;
        meta.bits = bps[0];
        if (comp === 1 && f[0x0106] === 2 && spp >= 3 && (bps[0] === 8 || bps[0] === 16) && (f[0x011c] || 1) === 1) {
          const w = f[0x0100], h = f[0x0101], offs = [].concat(f[0x0111]), le = b0 === 0x4949, bpp = spp * bps[0] / 8;
          const rps = f[0x0116] || h, c = document.createElement('canvas'); c.width = w; c.height = h;
          const ctx = c.getContext('2d'), id = ctx.createImageData(w, h);
          if (offs.length * rps >= h) {
            for (let y = 0; y < h; y++) {
              const row = offs[Math.floor(y / rps)] + (y % rps) * w * bpp;
              for (let x = 0; x < w; x++) for (let k = 0; k < 3; k++) {
                const o = row + x * bpp + k * bps[0] / 8;
                id.data[(y * w + x) * 4 + k] = bps[0] === 16 ? dv.getUint16(o, le) >> 8 : dv.getUint8(o);
              }
              for (let x = 0; x < w; x++) id.data[(y * w + x) * 4 + 3] = 255;
            }
            ctx.putImageData(id, 0, 0);
            meta.source = `plik TIFF ${bps[0]}-bitowy (pokazany w 8 bitach)`;
            return { canvas: c, meta };
          }
        }
        throw new Error(`${file.name}: tego TIFF-a (kompresja LZW/ZIP albo warstwy) przeglądarka nie odczyta. Zapisz kopię jako JPG lub PNG.`);
      }
      throw new Error(`${file.name}: w tym pliku ${meta.kind} nie ma podglądu JPEG, a surowych danych przeglądarka nie wywoła. Wyeksportuj JPG z Camera Raw.`);
    }
    // HEIC i inne: spróbuj dekodera przeglądarki
    if (L > 12 && dv.getUint32(4) === 0x66747970) { meta.kind = 'HEIC'; meta.source = 'plik HEIC/HEIF z telefonu'; }
    else meta.kind = ext.toUpperCase() || 'obraz';
    return { blob: file, meta, mayFail: meta.kind === 'HEIC' };
  };
  /* Obrót podglądu RAW wg orientacji EXIF (3 = 180°, 6 = 90° w prawo, 8 = 90° w lewo). */
  const orientCanvas = (src, o) => {
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
    if (![3, 6, 8].includes(o)) return src;
    const c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = o === 3 ? w : h; c.height = o === 3 ? h : w;
    if (o === 3) { x.translate(w, h); x.rotate(Math.PI); }
    if (o === 6) { x.translate(h, 0); x.rotate(Math.PI / 2); }
    if (o === 8) { x.translate(0, w); x.rotate(-Math.PI / 2); }
    x.drawImage(src, 0, 0); c.naturalWidth = c.width; c.naturalHeight = c.height; return c;
  };
  /* File -> Promise<obraz roboczy z .name, .meta, .isScene=false> */
  N.readPhotoFile = async function (file, maxW = 480) {
    const r = await N.inspectFile(file);
    let src = r.canvas;
    if (!src) {
      src = await new Promise((res, rej) => {
        const url = URL.createObjectURL(r.blob), img = new Image();
        img.onload = () => { URL.revokeObjectURL(url); res(img); };
        img.onerror = () => { URL.revokeObjectURL(url); rej(new Error(r.meta.kind === 'HEIC'
          ? `${file.name}: ta przeglądarka nie otwiera HEIC. Wyeksportuj JPG albo ustaw w telefonie zapis „najbardziej zgodny”.`
          : `Nie udało się odczytać pliku ${file.name}.`)); };
        img.src = url;
      });
      if (r.meta.kind === 'ARW' || r.meta.kind === 'DNG') src = orientCanvas(src, r.meta.orientation);
    } else { src.naturalWidth = src.width; src.naturalHeight = src.height; }
    const im = N.fromImageElement(src, maxW);
    im.name = file.name; im.isScene = false; im.meta = r.meta;
    return im;
  };
  /* Krótki opis pliku i ustawień po polsku (HTML). */
  N.fmtTime = (t) => (!t ? '—' : t >= 0.3 ? N.fmt(t, 1) + ' s' : '1/' + Math.round(1 / t) + ' s');
  N.describeMeta = function (m) {
    if (!m) return 'Przykładowa scena (wygenerowana, bez EXIF).';
    const cam = [m.make, m.model].filter(Boolean).join(' ').replace(/^(\w+) \1/i, '$1');
    const parts = [];
    if (m.f) parts.push('f/' + N.fmt(m.f, 1)); else if (m.t) parts.push('przysłona nieznana');
    if (m.t) parts.push(N.fmtTime(m.t));
    if (m.iso) parts.push('ISO ' + m.iso);
    if (m.focal) parts.push(Math.round(m.focal) + ' mm' + (m.focal35 && Math.abs(m.focal35 - m.focal) > 2 ? ` (ekw. ${m.focal35} mm)` : ''));
    if (m.bias) parts.push((m.bias > 0 ? '+' : '') + N.fmt(m.bias, 1) + ' EV kompensacji');
    let s = `<b>${N.esc(m.kind)}</b>${cam ? ' · ' + N.esc(cam) : ''}${m.lens ? ' · ' + N.esc(m.lens) : ''}`;
    if (parts.length) s += '<br>' + parts.join(' · ');
    s += `<br><span class="note">Źródło: ${N.esc(m.source || m.kind)}${m.icc ? ' · profil ' + N.esc(m.icc) : m.colorSpace ? ' · przestrzeń ' + m.colorSpace : ''}</span>`;
    if (m.t && !m.f && /sony/i.test(m.make || '')) s += `<br><span class="note">Aparat nie zapisał przysłony ani ogniskowej: to typowe dla obiektywu bez styków, np. Minolty na adapterze.</span>`;
    return s;
  };

  /* Statystyki zdjęcia do komentarzy "Na Twoim zdjęciu" (liczone z danych liniowych). */
  N.photoStats = function (im) {
    const n = im.w * im.h, d = im.d, hist = new Uint32Array(256), lums = new Float32Array(n);
    let clipHi = 0, clipLo = 0, sumL = 0, sumSat = 0, skin = 0, satPix = 0, warm = 0, cool = 0, nr = 0, ng = 0, nb = 0, nN = 0;
    const hueBins = new Float32Array(12);
    for (let p = 0, i = 0; p < n; p++, i += 3) {
      const r = Math.min(1, d[i]), g = Math.min(1, d[i + 1]), b = Math.min(1, d[i + 2]);
      const y = N.luma(r, g, b); lums[p] = y; sumL += y;
      const code = N.lin8(y); hist[code]++;
      if (Math.max(d[i], d[i + 1], d[i + 2]) >= 0.995) clipHi++;
      if (code <= 3) clipLo++;
      // nasycenie i odcień w przestrzeni wyświetlania
      const R = N.linToSrgb(r), G = N.linToSrgb(g), B = N.linToSrgb(b), mx = Math.max(R, G, B), mn = Math.min(R, G, B), c = mx - mn;
      const sat = mx > 0 ? c / mx : 0; sumSat += sat;
      if (sat < 0.12 && mx > 0.15 && mx < 0.95) { nr += r; ng += g; nb += b; nN++; }
      if (c > 0.08 && mx > 0.08) {
        let h = mx === R ? ((G - B) / c) % 6 : mx === G ? (B - R) / c + 2 : (R - G) / c + 4; h = (h * 60 + 360) % 360;
        hueBins[Math.floor(h / 30) % 12] += c; satPix++;
        if (h >= 5 && h <= 50 && sat > 0.15 && sat < 0.65 && R > G && G > B) skin++;
        if (h < 70 || h > 330) warm += c; else if (h > 160 && h < 260) cool += c;
      }
    }
    const sorted = Float32Array.from(lums).sort();
    const pct = (q) => sorted[Math.min(n - 1, Math.floor(q * n))];
    const p02 = Math.max(pct(0.02), 1 / 4096), p98 = Math.max(pct(0.98), 1 / 4096);
    const HUE_NAMES = ['czerwienie', 'pomarańcze', 'żółcie', 'żółtozielone', 'zielenie', 'zielonoturkusowe', 'turkusy', 'błękity', 'niebieskie', 'fiolety', 'magenty', 'róże'];
    const order = [...hueBins.keys()].sort((a, b) => hueBins[b] - hueBins[a]);
    const totHue = hueBins.reduce((a, b) => a + b, 0) || 1;
    return {
      n, hist,
      clipHi: clipHi / n, clipLo: clipLo / n,
      meanLin: sumL / n, medianLin: pct(0.5), medianCode: N.lin8(pct(0.5)),
      p02, p98, rangeStops: Math.log2(p98 / p02),
      meanSat: sumSat / n,
      skin: skin / n,
      warmCool: (warm - cool) / ((warm + cool) || 1),
      cast: nN > n * 0.01 ? { r: nr / nN, g: ng / nN, b: nb / nN } : null,
      hues: order.slice(0, 3).filter((k) => hueBins[k] / totHue > 0.08).map((k) => ({ name: HUE_NAMES[k], share: hueBins[k] / totHue, deg: k * 30 + 15 })),
      key: pct(0.5) < 0.06 ? 'ciemne (low key)' : pct(0.5) > 0.35 ? 'jasne (high key)' : 'średnie',
    };
  };

  /* Ramka "Na Twoim zdjęciu": el = kontener, list = obrazy, fn(im, stats, meta) -> tablica zdań HTML. */
  N.yourPhoto = function (el, list, fn) {
    if (!el) return;
    list = [].concat(list || []);
    const own = list.filter((im) => !im.isScene);
    const shown = own.length ? own : list.slice(0, 1);
    el.classList.add('box', 'yours');
    el.innerHTML = `<h2 data-k="Na Twoim zdjęciu">${own.length ? (own.length > 1 ? 'Co widać na Twoich zdjęciach' : 'Co widać na Twoim zdjęciu') : 'Tak to wygląda na przykładzie'}</h2>` +
      (own.length ? '' : '<p class="note">Wczytaj swoje zdjęcie (JPG, PNG, DNG albo ARW), a tutaj pojawi się opis dla niego. Poniżej przykład dla sceny.</p>') +
      shown.map((im) => {
        const i = list.indexOf(im), st = im._stats || (im._stats = N.photoStats(im));
        const lines = fn(im, st, im.meta) || [];
        return `<div class="yp" style="--c:${N.cmpColor(i)}"><p class="yp-h">${list.length > 1 ? `<b>${N.cmpLetter(i)}</b> ` : ''}${im.isScene ? 'Przykładowa scena' : N.shortName(im.name, 40)}</p>` +
          (im.meta ? `<p class="note">${N.describeMeta(im.meta)}</p>` : '') +
          `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul></div>`;
      }).join('');
  };

  /* ---------- porównywanie 2–3 plików ---------- */
  const loadImg = (f, maxW) => N.readPhotoFile(f, maxW);
  N.readTextFiles = (files) => Promise.all([...files].map((f) => f.text().then((text) => ({ name: f.name, text }))));
  N.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // nazwa pliku skrócona i bezpieczna do wstawienia w HTML
  N.shortName = (s, n = 22) => N.esc(s.length > n ? s.slice(0, n - 1) + '…' : s);

  /* Wybór od 1 do max zdjęć. onImages(lista) — każdy obraz ma .name i .isScene.
     Przyciski: Przykładowa scena / Wczytaj zdjęcia (zastępuje) / + Dodaj (dopisuje) / Wyczyść.
     Zwraca { get list(), set(list) }. */
  N.multiPicker = function (container, onImages, opts = {}) {
    const max = opts.max || 3, maxW = opts.maxW || N.defaultW(), h = Math.round(maxW * 0.625);
    const mkScene = () => { const s = N.scene(maxW, h); s.name = 'Przykładowa scena'; s.isScene = true; return s; };
    let list = [];
    const wrap = document.createElement('div'); wrap.className = 'row picker';
    wrap.innerHTML = `<button class="btn" type="button" data-k="scene">Przykładowa scena</button>
      <label class="btn">Wczytaj zdjęcia (1–${max})<input type="file" accept="${N.ACCEPT}" multiple hidden data-k="load"></label>
      <label class="btn">+ Dodaj do porównania<input type="file" accept="${N.ACCEPT}" multiple hidden data-k="add"></label>
      <button class="btn" type="button" data-k="clear">Wyczyść</button>
      <span class="note" data-k="info"></span>`;
    container.appendChild(wrap);
    const q = (k) => wrap.querySelector(`[data-k="${k}"]`);
    const addBtn = q('add').parentElement;
    const emit = () => {
      q('info').textContent = `${list.length} z ${max} · zdjęcia zostają na Twoim urządzeniu`;
      q('scene').classList.toggle('on', list.length === 1 && list[0].isScene);
      addBtn.classList.toggle('off', list.length >= max);
      addBtn.style.opacity = list.length >= max ? 0.45 : '';
      onImages(list.slice());
    };
    const take = async (inp, append) => {
      const files = [...(inp.files || [])]; inp.value = ''; if (!files.length) return;
      const room = append ? max - list.length : max;
      if (room <= 0) { q('info').textContent = `Najwyżej ${max} naraz. Usuń coś przyciskiem „Wyczyść”.`; return; }
      try {
        const ims = await Promise.all(files.slice(0, room).map((f) => loadImg(f, maxW)));
        list = append ? list.concat(ims) : ims;
        emit();
        if (files.length > room) q('info').textContent += ` · pominięto ${files.length - room} (limit ${max})`;
      } catch (e) { q('info').textContent = e.message; }
    };
    q('scene').onclick = () => { list = [mkScene()]; emit(); };
    q('clear').onclick = () => { list = [mkScene()]; emit(); };
    q('load').onchange = (e) => take(e.target, false);
    q('add').onchange = (e) => take(e.target, true);
    list = [mkScene()]; emit();
    return { get list() { return list.slice(); }, set(l) { list = l.slice(0, max); emit(); } };
  };

  /* Siatka paneli do porównania: zwraca n elementów {fig, canvas, cap}. Przy zmianie n przebudowuje się.
     opts.extra: funkcja (fig, i) dopisująca coś pod canvasem (np. drugi canvas na histogram). */
  N.compareGrid = function (container, n, opts = {}) {
    container.classList.add('cmp');
    container.style.setProperty('--cols', n);
    if (container._n !== n) {
      container.innerHTML = '';
      container._panels = Array.from({ length: n }, (_, i) => {
        const fig = document.createElement('figure');
        const cap = document.createElement('figcaption');
        const canvas = document.createElement('canvas');
        fig.append(canvas, cap);
        if (opts.extra) opts.extra(fig, i);
        container.appendChild(fig);
        return { fig, canvas, cap };
      });
      container._n = n;
    }
    return container._panels;
  };
  /* Kolory serii porównania (z tokenów, działają w obu motywach). */
  N.cmpColor = (i) => N.css(['--cmp1', '--cmp2', '--cmp3'][i % 3]);
  N.cmpLetter = (i) => 'ABC'[i] || String(i + 1);

  /* ---------- układ i rozdzielczość pod duży ekran ---------- */
  /* Domyślna szerokość robocza obrazu: PC ~900 px, tablet poziomo ~720 px, telefon 480 px. */
  N.defaultW = () => { const w = window.innerWidth || 1024; return w >= 1200 ? 900 : w >= 800 ? 720 : 480; };
  /* Szerokość robocza dla konkretnego kontenera (px obrazu), z limitem. */
  N.workW = (el, cap = 1000, min = 360) => Math.round(N.clamp(((el && el.clientWidth) || 480) * Math.min(1.5, window.devicePixelRatio || 1), min, cap));
  /* Dopasuj canvas do kolumny i do wysokości ekranu (pionowe zdjęcia nie wystają poza ekran).
     Klasa .fit sprawia, że canvas jest dopasowywany ponownie przy zmianie rozmiaru okna. */
  N.fit = function (canvas, maxVH = 0.78) {
    const par = canvas && canvas.parentElement; if (!par || !canvas.width || !canvas.height) return;
    canvas.classList.add('fit');
    const pw = par.clientWidth || canvas.width, maxH = (window.innerHeight || 800) * maxVH;
    const w = Math.min(pw, maxH * canvas.width / canvas.height);
    canvas.style.width = Math.round(w) + 'px'; canvas.style.height = 'auto';
  };
  window.addEventListener('resize', () => { clearTimeout(N._fitT); N._fitT = setTimeout(() => N.$$('canvas.fit').forEach((c) => N.fit(c, +c.dataset.fitvh || 0.78)), 120); });

  /* Pokaż obraz roboczy na canvasie. fn(r,g,b) -> [r,g,b] (liniowo) opcjonalnie; exposure = mnożnik. */
  N.show = function (canvas, im, opts = {}) {
    const exp = opts.exposure ?? 1, fn = opts.fn;
    canvas.width = im.w; canvas.height = im.h;
    const ctx = canvas.getContext('2d'), out = ctx.createImageData(im.w, im.h), o = out.data, d = im.d;
    for (let p = 0, i = 0, j = 0; p < im.w * im.h; p++, i += 3, j += 4) {
      let r = d[i] * exp, g = d[i + 1] * exp, b = d[i + 2] * exp;
      if (fn) { const c = fn(r, g, b, p); r = c[0]; g = c[1]; b = c[2]; }
      o[j] = N.lin8(r); o[j + 1] = N.lin8(g); o[j + 2] = N.lin8(b); o[j + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
    if (canvas.classList.contains('fit')) N.fit(canvas, +canvas.dataset.fitvh || 0.78);
    return out;
  };

  /* Rozmycie pudełkowe (separowalne). rx, ry w pikselach. Zwraca nowy obraz. */
  N.blur = function (im, rx, ry = rx) {
    const { w, h } = im; let src = new Float32Array(im.d), tmp = new Float32Array(src.length);
    const pass = (a, b, r, horiz) => {
      if (r < 1) { b.set(a); return; }
      r = Math.round(r); const len = horiz ? w : h, lines = horiz ? h : w, n = 2 * r + 1;
      for (let L = 0; L < lines; L++) for (let c = 0; c < 3; c++) {
        const idx = (k) => (horiz ? (L * w + k) : (k * w + L)) * 3 + c;
        let s = 0;
        for (let k = -r; k <= r; k++) s += a[idx(N.clamp(k, 0, len - 1))];
        for (let k = 0; k < len; k++) {
          b[idx(k)] = s / n;
          s += a[idx(Math.min(len - 1, k + r + 1))] - a[idx(Math.max(0, k - r))];
        }
      }
    };
    pass(src, tmp, rx, true); pass(tmp, src, ry, false);
    return { w, h, d: src, m: new Float32Array(im.m) };
  };

  /* Suwak: N.bind('#id', v => tekst, v => {...}) — wywołuje od razu. */
  N.bind = function (sel, fmt, cb) {
    const inp = typeof sel === 'string' ? N.$(sel) : sel;
    const out = inp.closest('.ctrl')?.querySelector('output');
    const upd = () => { const v = parseFloat(inp.value); if (out && fmt) out.textContent = fmt(v); cb && cb(v); };
    inp.addEventListener('input', upd); upd();
    return inp;
  };

  /* Canvas do rysowania wykresów z ostrymi liniami na ekranach HiDPI. Zwraca ctx w jednostkach CSS (w x h). */
  N.chart = function (canvas, w, h) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.aspectRatio = w + ' / ' + h;
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    return ctx;
  };

  /* ---------- postęp (localStorage, zawsze w try/catch) ---------- */
  const KEY = 'nauczyciel.progress.v1';
  N.progress = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  N.saveProgress = (id, patch) => {
    try { const p = N.progress(); p[id] = Object.assign(p[id] || {}, patch); localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
  };

  /* ---------- quiz ----------
     <section class="quiz"><h2>Sprawdź się</h2>
       <div class="q" data-a="1"><p>Pytanie?</p><div class="opts"><button>A</button><button>B</button></div><p class="expl">Wyjaśnienie</p></div>
     </section>  (data-a = indeks poprawnej odpowiedzi od 0) */
  N.initQuiz = function (lessonId) {
    const qs = N.$$('.quiz .q'); if (!qs.length) return;
    let answered = 0, good = 0;
    const score = document.createElement('p'); score.className = 'score';
    N.$('.quiz').appendChild(score);
    qs.forEach((q) => {
      const a = +q.dataset.a, btns = N.$$('.opts button', q);
      btns.forEach((b, k) => b.addEventListener('click', () => {
        btns.forEach((x) => (x.disabled = true));
        btns[a].classList.add('ok'); if (k !== a) b.classList.add('bad'); else good++;
        q.classList.add('done'); answered++;
        if (answered === qs.length) {
          score.textContent = `Wynik: ${good} / ${qs.length}` + (good === qs.length ? ' — komplet!' : '');
          N.saveProgress(lessonId, { quiz: good, of: qs.length, done: true });
        }
      }));
    });
  };

  /* ---------- nagłówek + stopka nawigacji ---------- */
  /* ---------- boczne menu: wszystkie lekcje wg modułów ---------- */
  N.lessonMenu = function (L, btn) {
    const prog = N.progress();
    const menu = document.createElement('aside');
    menu.id = 'lessonMenu'; menu.className = 'lesson-menu'; menu.setAttribute('aria-label', 'Spis lekcji');
    let html = `<div class="lm-head"><b>Spis lekcji</b><button type="button" class="lm-close" aria-label="Zamknij menu">✕</button></div>
      <a class="lm-top" href="../index.html">Mapa</a><a class="lm-top" href="../techniki.html">Katalog technik</a>`;
    Object.entries(N.MODULES).forEach(([k, name]) => {
      const ls = N.LESSONS.filter((l) => l.mod === k); if (!ls.length) return;
      html += `<details${k === L.mod ? ' open' : ''}><summary>${k}. ${N.esc(name)}</summary><ol>` +
        ls.map((l) => `<li${l.id === L.id ? ' class="cur"' : ''}><a href="${l.file}"${l.id === L.id ? ' aria-current="page"' : ''}><span class="n">${l.id}</span>${N.esc(l.title)}${prog[l.id] && prog[l.id].done ? ' <span class="ok" title="quiz zaliczony">✓</span>' : ''}</a></li>`).join('') +
        '</ol></details>';
    });
    menu.innerHTML = html;
    const shade = document.createElement('div'); shade.className = 'lm-shade';
    document.body.append(shade, menu);
    const set = (open) => {
      document.body.classList.toggle('lm-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) { const c = menu.querySelector('.cur a'); c && c.scrollIntoView({ block: 'center' }); menu.querySelector('.lm-close').focus(); }
    };
    btn.addEventListener('click', () => set(!document.body.classList.contains('lm-open')));
    menu.querySelector('.lm-close').addEventListener('click', () => { set(false); btn.focus(); });
    shade.addEventListener('click', () => set(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('lm-open')) { set(false); btn.focus(); } });
  };

  N.initLesson = function (lessonId) {
    const i = N.LESSONS.findIndex((l) => l.id === lessonId), L = N.LESSONS[i];
    N.saveProgress(lessonId, { seen: true });
    const top = document.createElement('nav'); top.className = 'top';
    top.innerHTML = `<span class="top-l"><button type="button" class="menu-btn" aria-expanded="false" aria-controls="lessonMenu">☰ Lekcje</button><a href="../index.html">← Mapa</a></span><span>Moduł ${L.mod} · ${N.MODULES[L.mod]} · lekcja ${L.id}</span>`;
    document.querySelector('main').prepend(top);
    N.lessonMenu(L, top.querySelector('.menu-btn'));
    const pg = document.createElement('nav'); pg.className = 'pager';
    const prev = N.LESSONS[i - 1], next = N.LESSONS[i + 1];
    pg.innerHTML = (prev ? `<a href="${prev.file}"><small>← wstecz</small>${prev.id}. ${prev.title}</a>` : '<span></span>') +
                   (next ? `<a href="${next.file}" style="text-align:right"><small>dalej →</small>${next.id}. ${next.title}</a>` : '<span></span>');
    document.querySelector('main').appendChild(pg);
    // „Jak to działa”: link do pierwszego widgetu
    const how = document.querySelector('section.how'), w = document.querySelector('section.widget');
    if (how && w && !how.querySelector('.skip')) {
      if (!w.id) w.id = 'widget';
      const a = document.createElement('a'); a.className = 'skip'; a.href = '#' + w.id; a.textContent = 'Przeskocz do widgetu ↓';
      const h = how.querySelector('h2'); h ? h.after(a) : how.prepend(a);
    }
    N.initQuiz(lessonId);
  };
})();
