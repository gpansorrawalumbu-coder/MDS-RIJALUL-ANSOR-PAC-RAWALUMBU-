import type { IncomingMessage, ServerResponse } from 'node:http';
import crypto from 'node:crypto';
import { GoogleGenAI } from '@google/genai';

type VercelRequest = IncomingMessage & {
  body?: unknown;
  method?: string;
};

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ALLOWED_VOICES = ['Charon', 'Fenrir', 'Puck'] as const;
type AllowedVoice = (typeof ALLOWED_VOICES)[number];

const ALLOWED_LANGS = ['ar', 'id'] as const;
type AllowedLang = (typeof ALLOWED_LANGS)[number];

const ALLOWED_CONTENT_TYPES = ['arabic', 'latin', 'translation'] as const;
type AllowedContentType = (typeof ALLOWED_CONTENT_TYPES)[number];

const MAX_TEXT_LENGTH = 1200;
const MAX_BODY_BYTES = 64 * 1024;
const MAX_CACHE_ENTRIES = 60;
const MAX_CACHE_BYTES = 30 * 1024 * 1024;

interface CacheEntry {
  buffer: Buffer;
  size: number;
}

const ttsCache = new Map<string, CacheEntry>();
let totalCacheBytes = 0;

function getFromCache(key: string): Buffer | null {
  const existing = ttsCache.get(key);
  if (!existing) return null;
  ttsCache.delete(key);
  ttsCache.set(key, existing);
  return existing.buffer;
}

function setInCache(key: string, buffer: Buffer): void {
  const size = buffer.byteLength;
  if (size > MAX_CACHE_BYTES / 2) return;

  if (ttsCache.has(key)) {
    const prev = ttsCache.get(key)!;
    totalCacheBytes -= prev.size;
    ttsCache.delete(key);
  }

  while (
    (ttsCache.size >= MAX_CACHE_ENTRIES || totalCacheBytes + size > MAX_CACHE_BYTES) &&
    ttsCache.size > 0
  ) {
    const oldestKey = ttsCache.keys().next().value;
    if (!oldestKey) break;
    const oldest = ttsCache.get(oldestKey);
    if (oldest) totalCacheBytes -= oldest.size;
    ttsCache.delete(oldestKey);
  }

  ttsCache.set(key, { buffer, size });
  totalCacheBytes += size;
}

function buildSpeechStyle(lang: AllowedLang, contentType: AllowedContentType): string {
  if (lang === 'ar' || contentType === 'arabic') {
    return 'Warm, calm, soothing Indonesian male reciter with a gentle, dignified baritone voice. Read this classical Arabic prayer and salawat fluently with crisp makharijul huruf, accurate harakat, smooth unhurried tartil pacing, and deeply comfortable warmth to listen to. Speak only the provided text without adding introductions.';
  }
  if (contentType === 'latin') {
    return 'Warm, calm, soothing Indonesian male narrator with a pleasant baritone voice. Read this Arabic prayer transliteration smoothly in natural Indonesian style with fluent, accurate Arabic pronunciation and unhurried, peaceful pacing. Speak only the provided text without adding introductions.';
  }
  return 'Warm, calm, pleasant Indonesian male narrator speaking natural, polite Bahasa Indonesia with a gentle, steady, comfortable baritone tone and fluent Arabic pronunciation for Islamic terms and names. Speak only the provided text without adding introductions.';
}

function normalizeVoice(raw: unknown): AllowedVoice {
  if (typeof raw === 'string' && (ALLOWED_VOICES as readonly string[]).includes(raw)) {
    return raw as AllowedVoice;
  }
  return 'Charon';
}

function normalizeLang(raw: unknown): AllowedLang {
  if (typeof raw === 'string' && (ALLOWED_LANGS as readonly string[]).includes(raw)) {
    return raw as AllowedLang;
  }
  return 'ar';
}

function normalizeContentType(raw: unknown, lang: AllowedLang): AllowedContentType {
  if (typeof raw === 'string' && (ALLOWED_CONTENT_TYPES as readonly string[]).includes(raw)) {
    return raw as AllowedContentType;
  }
  return lang === 'ar' ? 'arabic' : 'translation';
}

function sendJson(res: ServerResponse, statusCode: number, payload: Record<string, unknown>): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function parseJsonBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string' && req.body.trim().length > 0) {
    return JSON.parse(req.body) as Record<string, unknown>;
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', () => reject(new Error('STREAM_ERROR')));
  });
}

export default async function handler(req: VercelRequest, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Metode tidak diizinkan.' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    sendJson(res, 503, { error: 'Layanan suara pria HD belum aktif di server.' });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    const code = err instanceof Error ? err.message : '';
    if (code === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { error: 'Ukuran permintaan terlalu besar.' });
      return;
    }
    sendJson(res, 400, { error: 'Format permintaan tidak valid.' });
    return;
  }

  const rawText = typeof body.text === 'string' ? body.text : '';
  const text = rawText.replace(/\s+/g, ' ').trim();

  if (!text) {
    sendJson(res, 400, { error: 'Teks bacaan tidak boleh kosong.' });
    return;
  }

  if (text.length > MAX_TEXT_LENGTH) {
    sendJson(res, 400, { error: `Teks terlalu panjang (maksimal ${MAX_TEXT_LENGTH} karakter).` });
    return;
  }

  const lang = normalizeLang(body.lang);
  const voice = normalizeVoice(body.voice);
  const contentType = normalizeContentType(body.contentType, lang);
  const style = buildSpeechStyle(lang, contentType);
  const languageTag = lang === 'ar' ? 'ar-SA' : 'id-ID';

  const cacheKey = crypto
    .createHash('sha256')
    .update(`${voice}|${languageTag}|${contentType}|${text}`)
    .digest('hex');

  const cached = getFromCache(cacheKey);
  if (cached) {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Content-Length', String(cached.byteLength));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-TTS-Cache', 'HIT');
    res.end(cached);
    return;
  }

  try {
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text,
          annotations: [
            {
              type: 'speech_metadata',
              style,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: languageTag,
            voice,
          },
        ],
      },
      store: false,
    });

    const audioData = interaction.output_audio?.data;
    if (!audioData) {
      sendJson(res, 502, { error: 'Audio gagal dibuat. Silakan coba lagi.' });
      return;
    }

    const wavBuffer = Buffer.from(audioData, 'base64');
    setInCache(cacheKey, wavBuffer);

    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Content-Length', String(wavBuffer.byteLength));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-TTS-Cache', 'MISS');
    res.end(wavBuffer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Terjadi kesalahan server';
    console.error('[Vercel TTS API Error]:', message);
    sendJson(res, 502, { error: 'Tidak dapat memproses audio HD saat ini.' });
  }
}
