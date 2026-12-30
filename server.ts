import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dedicated module-scope client on v1beta for Gemini 3.8 TTS models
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
const MAX_CACHE_ENTRIES = 80;
const MAX_CACHE_BYTES = 40 * 1024 * 1024; // 40 MB safety cap

interface CacheEntry {
  buffer: Buffer;
  size: number;
}

const ttsCache = new Map<string, CacheEntry>();
let totalCacheBytes = 0;

function getFromCache(key: string): Buffer | null {
  const existing = ttsCache.get(key);
  if (!existing) return null;
  // Refresh LRU order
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

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/tts/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      available: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Layanan suara pria HD belum aktif di server.' });
        return;
      }

      const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
      const text = rawText.replace(/\s+/g, ' ').trim();

      if (!text) {
        res.status(400).json({ error: 'Teks bacaan tidak boleh kosong.' });
        return;
      }

      if (text.length > MAX_TEXT_LENGTH) {
        res.status(400).json({ error: `Teks terlalu panjang (maksimal ${MAX_TEXT_LENGTH} karakter).` });
        return;
      }

      const lang = normalizeLang(req.body?.lang);
      const voice = normalizeVoice(req.body?.voice);
      const contentType = normalizeContentType(req.body?.contentType, lang);
      const style = buildSpeechStyle(lang, contentType);
      const languageTag = lang === 'ar' ? 'ar-SA' : 'id-ID';

      const cacheKey = crypto
        .createHash('sha256')
        .update(`${voice}|${languageTag}|${contentType}|${text}`)
        .digest('hex');

      const cached = getFromCache(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Content-Length', String(cached.byteLength));
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('X-TTS-Cache', 'HIT');
        res.status(200).send(cached);
        return;
      }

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
        res.status(502).json({ error: 'Audio gagal dibuat. Silakan coba lagi.' });
        return;
      }

      // Unary response from Gemini 3.8 TTS is already a complete WAV (24kHz mono 16-bit)
      const wavBuffer = Buffer.from(audioData, 'base64');
      setInCache(cacheKey, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Length', String(wavBuffer.byteLength));
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.status(200).send(wavBuffer);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Terjadi kesalahan server';
      console.error('[TTS API Error]:', message);
      res.status(502).json({ error: 'Tidak dapat memproses audio HD saat ini.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'Not found' });
          return;
        }
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
