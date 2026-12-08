/* Service worker: cho phép cài trang như ứng dụng và mở được khi mất mạng.
   - Trang .html: lấy bản mới trên mạng trước (đợi tối đa 4 giây), mất mạng thì dùng bản đã lưu.
   - Thư viện, biểu tượng, phông chữ: dùng bản đã lưu cho nhanh, đồng thời tải bản mới về.
   Khi sửa sw.js, tăng VER để điện thoại xoá bộ nhớ đệm cũ. */
const VER = '2026-12-08b';
const CACHE = 'dtt-' + VER;
const CORE = [
  'index.html', 'chinh-phuc.html', 'hs.html',
  'app-hoc-sinh.webmanifest', 'app-giao-vien.webmanifest',
  'icons/hoc-sinh-192.png', 'icons/hoc-sinh-512.png', 'icons/giao-vien-192.png', 'icons/giao-vien-512.png',
  'vendor/katex/katex.min.css', 'vendor/katex/katex.min.js',
  'vendor/mqtt.min.js', 'vendor/qrcode.js', 'vendor/lottie_light.min.js'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('dtt-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Khoá lưu trang: bỏ phần ?... (ví dụ ?local, ?p=) để mọi biến thể dùng chung một bản lưu
const pageKey = url => url.origin + url.pathname.replace(/\/$/, '/index.html');

async function page(req, url) {
  const cache = await caches.open(CACHE), key = pageKey(url);
  const net = fetch(req).then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
  net.catch(() => {});
  const saved = await cache.match(key);
  if (!saved) return net;
  const timeout = new Promise(res => setTimeout(() => res(null), 4000));
  try { return (await Promise.race([net, timeout])) || saved; } catch (e) { return saved; }
}

async function asset(req, e) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(req, { ignoreSearch: new URL(req.url).origin === location.origin });
  const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') cache.put(req, r.clone()); return r; });
  if (saved) { e.waitUntil(net.catch(() => {})); return saved; }
  return net;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === 'navigate' || /\.html$|\/$/.test(url.pathname)) e.respondWith(page(req, url));
    else e.respondWith(asset(req, e));
  } else if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(asset(req, e));
  }
});
