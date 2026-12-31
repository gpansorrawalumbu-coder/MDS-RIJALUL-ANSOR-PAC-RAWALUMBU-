const SHELL_CACHE = 'mds-app-shell-v1';
const AUDIO_CACHE = 'mds-maulid-audio-v2';
const STATIC_CACHE = 'mds-static-assets-v1';

const PRECACHE_URLS = ['/', '/index.html', '/manifest.json', '/launcher-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            cache.add(url).catch(() => {
              // Ignore optional precache misses in dev environments
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const allowed = new Set([SHELL_CACHE, AUDIO_CACHE, STATIC_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => !allowed.has(key)).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

const MAX_SW_CHUNK_BYTES = 4 * 1024 * 1024;

async function buildRangeResponse(cachedResponse, rangeHeader) {
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
  const blob = await cachedResponse.blob();
  const totalLength = blob.size;

  if (!match) {
    return new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
        'Content-Length': String(totalLength),
        'Accept-Ranges': 'bytes',
      },
    });
  }

  let start = match[1] ? parseInt(match[1], 10) : 0;
  let end = match[2] ? parseInt(match[2], 10) : totalLength - 1;

  if (!match[1] && match[2]) {
    start = Math.max(0, totalLength - parseInt(match[2], 10));
    end = totalLength - 1;
  }

  if (Number.isNaN(start)) start = 0;
  if (Number.isNaN(end) || end >= totalLength) end = totalLength - 1;
  if (start > end || start >= totalLength) {
    return new Response(null, {
      status: 416,
      headers: {
        'Content-Range': `bytes */${totalLength}`,
      },
    });
  }

  if (end - start + 1 > MAX_SW_CHUNK_BYTES) {
    end = start + MAX_SW_CHUNK_BYTES - 1;
  }

  const chunk = blob.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Length': String(chunk.size),
      'Content-Range': `bytes ${start}-${end}/${totalLength}`,
      'Accept-Ranges': 'bytes',
    },
  });
}

async function handleAudioRequest(request) {
  const url = new URL(request.url);
  const cache = await caches.open(AUDIO_CACHE);
  const cached = await cache.match(url.pathname, { ignoreSearch: true });

  if (cached) {
    const rangeHeader = request.headers.get('range');
    if (rangeHeader) {
      return buildRangeResponse(cached, rangeHeader);
    }
    const headers = new Headers(cached.headers);
    if (!headers.has('Accept-Ranges')) {
      headers.set('Accept-Ranges', 'bytes');
    }
    return new Response(cached.body, {
      status: 200,
      headers,
    });
  }

  return fetch(request);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept API routes
  if (url.pathname.startsWith('/api/')) return;

  // Audio MP3 files: cache-first with full HTTP 206 Range support for offline seeking
  if (
    url.pathname.startsWith('/assets/aistudio/') &&
    /\.(mp3|m4a|ogg|wav)$/i.test(url.pathname)
  ) {
    event.respondWith(handleAudioRequest(request));
    return;
  }

  // App navigation: network-first with cached shell fallback for offline opening
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(SHELL_CACHE);
          return (
            (await cache.match('/index.html')) ||
            (await cache.match('/')) ||
            Response.error()
          );
        })
    );
    return;
  }

  // Static images/manuscript scans & assets: cache-first in background
  if (
    url.pathname.startsWith('/assets/manuskrip-') ||
    url.pathname.startsWith('/assets/aistudio/') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.jpg') ||
    url.pathname.endsWith('.jpeg') ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js')
  ) {
    // Skip Vite dev internal paths
    if (
      url.pathname.startsWith('/@') ||
      url.pathname.startsWith('/src/') ||
      url.pathname.startsWith('/node_modules/')
    ) {
      return;
    }

    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok && response.status === 200) {
              cache.put(request, response.clone()).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
