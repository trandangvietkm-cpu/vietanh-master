const CACHE_NAME = 'vietanh-master-v42';

// Cài đặt Service Worker và kích hoạt ngay lập tức
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Dọn dẹp toàn bộ phiên bản cache cũ (v17 trở về trước) khi nâng cấp
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Chiến lược Network-First: Luôn lấy bản mới nhất từ mạng, lỗi mạng mới dùng cache
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Bỏ qua request tải từng đoạn (206 Partial Content) của audio/video
  if (event.request.headers.has('range')) return;

  const url = new URL(event.request.url);

  // Bỏ qua tên miền ngoài (Cloudflare R2 audio.vietanhmaster.com, Gemini API...)
  if (url.origin !== self.location.origin) return;

  // Không nhét tệp âm thanh/video cục bộ vào bộ nhớ đệm SW
  if (/\.(mp3|mp4|webm|wav|ogg)$/i.test(url.pathname)) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Chỉ lưu cache khi tải thành công trọn vẹn (HTTP 200)
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(event.request, responseClone))
            .catch(() => {});
        }
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});