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

const ALLOWED_STYLE_PRESETS = [
  'default',
  'maulid_natsar',
  'maulid_qasidah',
  'mahallul_qiyam',
  'doa',
] as const;
type AllowedStylePreset = (typeof ALLOWED_STYLE_PRESETS)[number];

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

function buildSpeechStyle(
  lang: AllowedLang,
  contentType: AllowedContentType,
  stylePreset: AllowedStylePreset
): string {
  if (lang === 'ar' || contentType === 'arabic') {
    if (stylePreset === 'mahallul_qiyam') {
      return 'Warm, deeply reverent, melodious Indonesian male munsyid with a rich, soulful baritone voice. Recite this Mahallul Qiyam praising the Prophet Muhammad with uplifting, graceful, soaring melodic cadence inspired by traditional Javanese-NU majelis maulid chanting (syahdu, merdu, penuh mahabbah), crisp makharijul huruf, accurate harakat, and smooth unhurried rhythm. Speak only the provided text without adding introductions.';
    }
    if (stylePreset === 'maulid_qasidah') {
      return 'Warm, soothing, melodious Indonesian male munsyid with a gentle resonant baritone voice. Recite this classical Arabic sholawat and qasidah with lyrical, poetic, gently chanted rhythmic flow (berirama merdu seperti lantunan qasidah majelis shalawat), clear makharijul huruf, accurate harakat, and heartfelt warmth. Speak only the provided text without adding introductions.';
    }
    if (stylePreset === 'maulid_natsar') {
      return 'Warm, calm, deeply soulful Indonesian male maulid reciter (qari majelis) with a dignified baritone voice. Read this classical Arabic Maulid narrative prose with gentle, flowing melodic rising-and-falling intonation characteristic of traditional pesantren Maulid Al-Barzanji and Ad-Dibai recitation (syahdu, berirama lembut, tartil), crisp makharijul huruf, accurate harakat, and reverent pauses between clauses. Speak only the provided text without adding introductions.';
    }
    if (stylePreset === 'doa') {
      return 'Soft, humble, deeply moving Indonesian male reciter with a gentle, warm baritone voice. Recite this Arabic closing prayer with heartfelt tadharru (khusyuk, lembut, merdu), unhurried calm pacing, crisp makharijul huruf, accurate harakat, and peaceful pauses. Speak only the provided text without adding introductions.';
    }
    return 'Warm, calm, soothing Indonesian male reciter with a gentle, dignified baritone voice. Read this classical Arabic prayer and salawat fluently with crisp makharijul huruf, accurate harakat, smooth unhurried tartil pacing, and deeply comfortable warmth to listen to. Speak only the provided text without adding introductions.';
  }
  if (contentType === 'latin') {
    if (stylePreset === 'maulid_qasidah' || stylePreset === 'mahallul_qiyam') {
      return 'Warm, melodious Indonesian male narrator with a pleasant baritone voice. Recite this Arabic sholawat and maulid transliteration with gentle, poetic, rhythmic cadence and accurate Arabic pronunciation in natural Indonesian style, deeply soothing and heartfelt. Speak only the provided text without adding introductions.';
    }
    return 'Warm, calm, soothing Indonesian male narrator with a pleasant baritone voice. Read this Arabic prayer transliteration smoothly in natural Indonesian style with fluent, accurate Arabic pronunciation and unhurried, peaceful pacing. Speak only the provided text without adding introductions.';
  }
  if (stylePreset === 'doa') {
    return 'Soft, humble, heartfelt Indonesian male narrator speaking polite Bahasa Indonesia with a gentle, calm, reflective baritone tone and fluent Arabic pronunciation for Islamic terms. Speak only the provided text without adding introductions.';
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

function normalizeStylePreset(raw: unknown): AllowedStylePreset {
  if (typeof raw === 'string' && (ALLOWED_STYLE_PRESETS as readonly string[]).includes(raw)) {
    return raw as AllowedStylePreset;
  }
  return 'default';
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

  // Serve audio assets with proper HTTP Range (206 Partial Content) support capped at 4 MB per chunk
  // so reverse proxies (Cloud Run / Google Frontend 32 MB limit) never fail with HTTP 500 on large MP3s.
  const MAX_AUDIO_CHUNK_BYTES = 4 * 1024 * 1024; // 4 MB per Range response
  const aistudioMediaDir = path.resolve(__dirname, 'public', 'assets', 'aistudio');
  if (fs.existsSync(aistudioMediaDir)) {
    app.get('/assets/aistudio/:filename', (req: Request, res: Response, next) => {
      const ext = path.extname(req.params.filename).toLowerCase();
      if (!['.mp3', '.wav', '.ogg', '.m4a', '.mp4', '.webm'].includes(ext)) {
        next();
        return;
      }
      const safeName = path.basename(req.params.filename);
      const filePath = path.resolve(aistudioMediaDir, safeName);
      if (!filePath.startsWith(aistudioMediaDir + path.sep) || !fs.existsSync(filePath)) {
        next();
        return;
      }

      const mimeMap: Record<string, string> = {
        '.mp3': 'audio/mpeg',
        '.wav': 'audio/wav',
        '.ogg': 'audio/ogg',
        '.m4a': 'audio/mp4',
        '.mp4': 'video/mp4',
        '.webm': 'video/webm',
      };
      const stat = fs.statSync(filePath);
      const fileSize = stat.size;
      const contentType = mimeMap[ext] || 'application/octet-stream';
      const rangeHeader = req.headers.range;

      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');

      if (req.method === 'HEAD') {
        res.setHeader('Content-Length', String(fileSize));
        res.status(200).end();
        return;
      }

      if (rangeHeader) {
        const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
        if (!match) {
          res.status(416).setHeader('Content-Range', `bytes */${fileSize}`).end();
          return;
        }
        let start = match[1] ? parseInt(match[1], 10) : 0;
        let end = match[2] ? parseInt(match[2], 10) : fileSize - 1;

        if (!match[1] && match[2]) {
          // Suffix range bytes=-N
          const suffixLen = parseInt(match[2], 10);
          start = Math.max(0, fileSize - suffixLen);
          end = fileSize - 1;
        }

        if (Number.isNaN(start) || Number.isNaN(end) || start >= fileSize || start > end) {
          res.status(416).setHeader('Content-Range', `bytes */${fileSize}`).end();
          return;
        }

        end = Math.min(end, fileSize - 1);
        // Cap open-ended or oversized ranges to 4 MB so upstream proxies stay happy
        if (end - start + 1 > MAX_AUDIO_CHUNK_BYTES) {
          end = start + MAX_AUDIO_CHUNK_BYTES - 1;
        }

        const chunkSize = end - start + 1;
        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
        res.setHeader('Content-Length', String(chunkSize));
        const stream = fs.createReadStream(filePath, { start, end });
        stream.on('error', () => {
          if (!res.headersSent) res.status(500).end();
          else res.destroy();
        });
        stream.pipe(res);
        return;
      }

      // If no Range header and file is larger than 4 MB, return first 4 MB as 206?
      // No — keep standard 200 for small files and full Range support; for large files use standard stream.
      // Clients needing reliable large downloads over proxies use chunked Range requests.
      res.setHeader('Content-Length', String(fileSize));
      const stream = fs.createReadStream(filePath);
      stream.on('error', () => {
        if (!res.headersSent) res.status(500).end();
        else res.destroy();
      });
      stream.pipe(res);
    });
  }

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
      const stylePreset = normalizeStylePreset(req.body?.stylePreset);
      const style = buildSpeechStyle(lang, contentType, stylePreset);
      const languageTag = lang === 'ar' ? 'ar-SA' : 'id-ID';

      const cacheKey = crypto
        .createHash('sha256')
        .update(`${voice}|${languageTag}|${contentType}|${stylePreset}|${text}`)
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
      const isRateLimit =
        message.includes('429') ||
        message.toLowerCase().includes('rate limit') ||
        message.toLowerCase().includes('resource_exhausted') ||
        message.toLowerCase().includes('quota');

      if (isRateLimit) {
        console.warn('[TTS API Rate Limit]:', message);
        res.status(429).json({
          error: 'Kuota harian suara pria HD sedang penuh. Beralih otomatis ke suara perangkat.',
          code: 'QUOTA_EXCEEDED',
        });
        return;
      }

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
