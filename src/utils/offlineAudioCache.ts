export const AUDIO_CACHE_NAME = 'mds-maulid-audio-v2';
const OFFLINE_CHUNK_BYTES = 4 * 1024 * 1024; // 4 MB chunks (safe under Cloud Run 32 MB proxy limit)
const MAX_CHUNK_RETRIES = 3;

export interface OfflineDownloadProgress {
  loadedBytes: number;
  totalBytes: number;
  percent: number;
}

export function isOfflineCacheSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window;
}

export function isServiceWorkerControlling(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    Boolean(navigator.serviceWorker.controller)
  );
}

export async function isAudioCached(url: string): Promise<boolean> {
  if (!isOfflineCacheSupported()) return false;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const match = await cache.match(url, { ignoreSearch: true });
    return Boolean(match);
  } catch {
    return false;
  }
}

export async function getCachedAudioSize(url: string): Promise<number | null> {
  if (!isOfflineCacheSupported()) return null;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const match = await cache.match(url, { ignoreSearch: true });
    if (!match) return null;
    const len = match.headers.get('Content-Length');
    if (len) {
      const parsed = parseInt(len, 10);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getCachedBlobUrl(url: string): Promise<string | null> {
  if (!isOfflineCacheSupported()) return null;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const match = await cache.match(url, { ignoreSearch: true });
    if (!match) return null;
    const blob = await match.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

function parseTotalFromContentRange(header: string | null): number {
  if (!header) return 0;
  const slashIdx = header.lastIndexOf('/');
  if (slashIdx === -1) return 0;
  const rawTotal = header.slice(slashIdx + 1).trim();
  const parsed = parseInt(rawTotal, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    if (signal) {
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(timer);
          const err = new Error('Download aborted');
          err.name = 'AbortError';
          reject(err);
        },
        { once: true }
      );
    }
  });
}

async function fetchRangeChunkWithRetry(
  url: string,
  start: number,
  end: number,
  signal?: AbortSignal
): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= MAX_CHUNK_RETRIES; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          Range: `bytes=${start}-${end}`,
        },
        signal,
      });
      if (res.status === 206 || res.status === 200) {
        return res;
      }
      lastError = new Error(`Gagal mengunduh audio (HTTP ${res.status}).`);
      if (res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429) {
        throw lastError;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') throw err;
      lastError = err;
    }
    if (attempt < MAX_CHUNK_RETRIES) {
      await delay(500 * attempt, signal);
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Gagal mengunduh bagian audio.');
}

export async function downloadAudioForOffline(
  url: string,
  expectedBytes: number,
  onProgress?: (progress: OfflineDownloadProgress) => void,
  signal?: AbortSignal
): Promise<void> {
  if (!isOfflineCacheSupported()) {
    throw new Error('Browser ini tidak mendukung penyimpanan offline (Cache API).');
  }

  // Ask browser for persistent storage if available so cache isn't evicted unexpectedly
  if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
    navigator.storage.persist().catch(() => {});
  }

  const chunks: BlobPart[] = [];
  let loadedBytes = 0;
  let totalBytes = expectedBytes;
  let contentType = 'audio/mpeg';

  while (true) {
    if (signal?.aborted) {
      const err = new Error('Download aborted');
      err.name = 'AbortError';
      throw err;
    }

    const reqEnd =
      totalBytes > 0
        ? Math.min(loadedBytes + OFFLINE_CHUNK_BYTES - 1, totalBytes - 1)
        : loadedBytes + OFFLINE_CHUNK_BYTES - 1;

    const response = await fetchRangeChunkWithRetry(url, loadedBytes, reqEnd, signal);
    const respType = response.headers.get('Content-Type');
    if (respType && respType.includes('audio')) {
      contentType = respType;
    }

    // Fallback: if server ignored Range and sent full 200 OK in one response
    if (response.status === 200 && loadedBytes === 0) {
      const fullHeaderLen = parseInt(response.headers.get('Content-Length') || '0', 10);
      if (Number.isFinite(fullHeaderLen) && fullHeaderLen > 0) {
        totalBytes = fullHeaderLen;
      }
      if (response.body && typeof response.body.getReader === 'function') {
        const reader = response.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            loadedBytes += value.byteLength;
            if (onProgress) {
              const percent =
                totalBytes > 0 ? Math.min(99, Math.round((loadedBytes / totalBytes) * 100)) : 0;
              onProgress({ loadedBytes, totalBytes, percent });
            }
          }
        }
      } else {
        const b = await response.blob();
        chunks.push(b);
        loadedBytes = b.size;
      }
      break;
    }

    // Standard chunked 206 Partial Content flow
    const rangeTotal = parseTotalFromContentRange(response.headers.get('Content-Range'));
    if (rangeTotal > 0) {
      totalBytes = rangeTotal;
    }

    const chunkBuf = await response.arrayBuffer();
    if (chunkBuf.byteLength === 0) {
      break;
    }

    chunks.push(chunkBuf);
    loadedBytes += chunkBuf.byteLength;

    if (onProgress) {
      const percent =
        totalBytes > 0 ? Math.min(99, Math.round((loadedBytes / totalBytes) * 100)) : 0;
      onProgress({ loadedBytes, totalBytes, percent });
    }

    if (totalBytes > 0 && loadedBytes >= totalBytes) {
      break;
    }
  }

  const blob = new Blob(chunks, { type: contentType });
  if (blob.size < 1024) {
    throw new Error('File audio yang diunduh tidak valid atau terpotong.');
  }

  if (onProgress) {
    onProgress({ loadedBytes: blob.size, totalBytes: blob.size, percent: 100 });
  }

  const cacheResponse = new Response(blob, {
    status: 200,
    headers: {
      'Content-Type': blob.type || 'audio/mpeg',
      'Content-Length': String(blob.size),
      'Accept-Ranges': 'bytes',
      'X-MDS-Cached-At': new Date().toISOString(),
    },
  });

  const cache = await caches.open(AUDIO_CACHE_NAME);
  await cache.put(url, cacheResponse);
}

export async function removeOfflineAudio(url: string): Promise<boolean> {
  if (!isOfflineCacheSupported()) return false;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    return await cache.delete(url, { ignoreSearch: true });
  } catch {
    return false;
  }
}

export function formatBytesMb(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1).replace('.', ',')} MB`;
}

export function registerAudioServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  const isSecure =
    window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';
  if (!isSecure) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('[SW] Registration skipped:', err);
    });
  });
}
