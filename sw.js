/* P’Nata – service worker: gim tetap bisa dimainkan tanpa internet setelah dibuka sekali dengan internet.
   Naikkan VERSION kalau Anda menambah/menghapus berkas gim (daftar PRECACHE ikut diperbarui). */
const VERSION = 'vc2973d32';
const PREFIX = 'gim-adab-makan-game-';
const CACHE = PREFIX + VERSION;
const CORE = ["index.html", "./", "manifest.json"];
const PRECACHE = [
 "./",
 "apple-touch-icon.png",
 "assets/audio/alhamdulillah.mp3",
 "assets/audio/bismillah.mp3",
 "assets/audio/doa-setelah-makan-tirmidzi-3458.mp3",
 "assets/audio/feedback/benar.MP3",
 "assets/audio/feedback/coba-lagi.MP3",
 "assets/audio/feedback/misi-selesai.MP3",
 "assets/audio/feedback/permainan-selesai.MP3",
 "assets/audio/narasi/aktivitas-01.MP3",
 "assets/audio/narasi/aktivitas-02.MP3",
 "assets/audio/narasi/aktivitas-03.MP3",
 "assets/audio/narasi/aktivitas-04.MP3",
 "assets/audio/narasi/aktivitas-05.MP3",
 "assets/audio/narasi/aktivitas-06.MP3",
 "assets/audio/narasi/aktivitas-07.MP3",
 "assets/audio/narasi/aktivitas-08.MP3",
 "assets/audio/narasi/aktivitas-09.MP3",
 "assets/audio/narasi/aktivitas-10.MP3",
 "assets/audio/narasi/aktivitas-11-pilihan-1.MP3",
 "assets/audio/narasi/aktivitas-11-pilihan-2.MP3",
 "assets/audio/narasi/aktivitas-11.MP3",
 "assets/audio/narasi/aktivitas-12.MP3",
 "assets/audio/narasi/aktivitas-13.MP3",
 "assets/audio/narasi/aktivitas-14.MP3",
 "assets/audio/narasi/aktivitas-15.MP3",
 "assets/audio/narasi/aktivitas-16.MP3",
 "assets/audio/narasi/aktivitas-17.MP3",
 "assets/audio/narasi/aktivitas-18.MP3",
 "assets/audio/narasi/aktivitas-19.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-1-benar.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-1-salah.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-1-soal.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-2-benar.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-2-salah.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-2-soal.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-3-benar.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-3-salah.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-3-soal.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-4-benar.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-4-salah.MP3",
 "assets/audio/narasi/aktivitas-20-langkah-4-soal.MP3",
 "assets/audio/narasi/aktivitas-20.MP3",
 "assets/audio/narasi/aktivitas-21.MP3",
 "assets/audio/narasi/aktivitas-22.MP3",
 "assets/audio/narasi/aktivitas-23.MP3",
 "assets/audio/narasi/aktivitas-24.MP3",
 "assets/audio/narasi/aktivitas-25.MP3",
 "assets/audio/sfx/jawaban-benar.mp3",
 "assets/audio/sfx/misi-selesai.mp3",
 "assets/audio/sfx/sentuh.mp3",
 "assets/brand/ikon-pnata-1024.jpg",
 "assets/brand/pratinjau-pnata-1344x756.jpg",
 "assets/images/a03-sebelum.webp",
 "assets/images/a03-selesai.webp",
 "assets/images/a04-1.webp",
 "assets/images/a04-2.webp",
 "assets/images/a04-3.webp",
 "assets/images/a06-kanan.webp",
 "assets/images/a06-kiri.webp",
 "assets/images/a08-kanan.webp",
 "assets/images/a08-kiri.webp",
 "assets/images/a12-benar.webp",
 "assets/images/a12-salah.webp",
 "assets/images/a13-banyak.webp",
 "assets/images/a13-cukup.webp",
 "assets/images/a14-buang.webp",
 "assets/images/a14-simpan.webp",
 "assets/images/a15-allah.webp",
 "assets/images/a15-matahari.webp",
 "assets/images/a16-kanan.webp",
 "assets/images/a16-kiri.webp",
 "assets/images/a17-dalam.webp",
 "assets/images/a17-luar.webp",
 "assets/images/a18-1.webp",
 "assets/images/a18-2.webp",
 "assets/images/a18-3.webp",
 "assets/images/a18-4.webp",
 "assets/images/a18-terus.webp",
 "assets/images/a19-langsung.webp",
 "assets/images/a19-tunggu.webp",
 "assets/images/a22-malam.webp",
 "assets/images/a25-gelas.webp",
 "assets/images/a25-piring.webp",
 "assets/images/a25-sendok.webp",
 "assets/images/g1-pembuka-l.webp",
 "assets/images/g1-pembuka-p.webp",
 "assets/images/g2-umum-l.webp",
 "assets/images/g2-umum-p.webp",
 "assets/images/g3-peta-l.webp",
 "assets/images/g3-peta-p.webp",
 "assets/images/g4-selesai-l.webp",
 "assets/images/g4-selesai-p.webp",
 "assets/images/logo-pnata.webp",
 "assets/images/m1.webp",
 "assets/images/m2.webp",
 "assets/images/m3.webp",
 "assets/images/m4.webp",
 "assets/images/m5.webp",
 "assets/images/s1-meja-l.webp",
 "assets/images/s1-meja-p.webp",
 "assets/images/s3-wadah.webp",
 "assets/images/s6-alas.webp",
 "css/style.css",
 "favicon.png",
 "icon-192.png",
 "icon-512.png",
 "icon-maskable-512.png",
 "index.html",
 "js/app.js",
 "manifest.json",
 "og-image.jpg",
 "uji-otomatis-adab-makan.py"
];
const FONT_CSS = [];

const open = () => caches.open(CACHE);
const keep = (request, response) => { if (response && (response.ok || response.type === 'opaque')) { const copy = response.clone(); open().then(c => c.put(request, copy)); } return response; };
const fromCache = async (request, opts) => (await (await open()).match(request, opts));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await open();
    await Promise.all(CORE.map(u => cache.add(new Request(u, { cache: 'reload' }))));          // wajib berhasil
    await Promise.allSettled(PRECACHE.filter(u => !CORE.includes(u)).map(u => cache.add(new Request(u, { cache: 'reload' }))));
    // Google Fonts: simpan CSS dan berkas hurufnya supaya tampilan tetap sama saat offline.
    for (const css of FONT_CSS) {
      try {
        const res = await fetch(css, { mode: 'cors' });
        if (!res.ok) continue;
        const text = await res.clone().text();
        await cache.put(css, res);
        const files = [...new Set([...text.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]))];
        await Promise.allSettled(files.map(f => fetch(f, { mode: 'cors' }).then(r => r.ok ? cache.put(f, r) : null)));
      } catch (e) { /* tanpa internet saat pemasangan: huruf cadangan perangkat dipakai */ }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Safari meminta audio per potongan (Range): jawab dari berkas lengkap yang tersimpan.
async function rangeFromCache(request, cached) {
  const buffer = await cached.arrayBuffer(), total = buffer.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(request.headers.get('range') || '');
  let start = m && m[1] !== '' ? parseInt(m[1], 10) : 0;
  let end = m && m[2] !== '' ? parseInt(m[2], 10) : total - 1;
  if (m && m[1] === '' && m[2] !== '') { start = Math.max(0, total - parseInt(m[2], 10)); end = total - 1; }
  end = Math.min(end, total - 1);
  if (start > end || start >= total) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  const chunk = buffer.slice(start, end + 1);
  return new Response(chunk, { status: 206, statusText: 'Partial Content', headers: {
    'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
    'Content-Length': String(chunk.byteLength), 'Accept-Ranges': 'bytes' } });
}

// Halaman, skrip, gaya, manifest: utamakan versi terbaru dari internet, cadangan dari simpanan.
async function networkFirst(request) {
  try { return keep(request, await fetch(request, { cache: 'no-cache' })); }
  catch (e) { return (await fromCache(request, { ignoreSearch: true })) || (await fromCache(CORE[0])) || (await fromCache('./')) || Response.error(); }
}
// Gambar, audio, huruf: pakai simpanan dulu, perbarui diam-diam di belakang.
async function staleWhileRevalidate(event, request) {
  const cached = await fromCache(request);
  const refresh = fetch(request).then(r => keep(request, r)).catch(() => null);
  if (cached) { event.waitUntil(refresh); return cached; }
  return (await refresh) || Response.error();
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;
  if (request.headers.has('range')) {
    event.respondWith((async () => { const c = await fromCache(request.url, { ignoreSearch: true }); return c ? rangeFromCache(request, c) : fetch(request); })());
    return;
  }
  if (isFont) { event.respondWith(staleWhileRevalidate(event, request)); return; }
  const p = url.pathname;
  if (request.mode === 'navigate' || /\.(html|js|css|json|webmanifest)$/i.test(p) || p.endsWith('/')) { event.respondWith(networkFirst(request)); return; }
  event.respondWith(staleWhileRevalidate(event, request));
});
