import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

export type TtsStylePreset =
  | 'default'
  | 'maulid_natsar'
  | 'maulid_qasidah'
  | 'mahallul_qiyam'
  | 'doa';

export interface TtsTrackItem {
  id: string;
  title: string;
  subtitle?: string;
  arabic?: string;
  latin?: string;
  translation?: string;
  repeat?: string;
  stylePreset?: TtsStylePreset;
}

export type TtsMode = 'arabic' | 'latin' | 'translation' | 'arabic_and_translation';
export type TtsVoicePersona = 'Charon' | 'Fenrir' | 'Puck';
export type TtsEngineMode = 'hd' | 'device';
type TtsContentType = 'arabic' | 'latin' | 'translation';

export interface TextToSpeechContextType {
  isSupported: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  isLoadingAudio: boolean;
  currentTrack: TtsTrackItem | null;
  playlist: TtsTrackItem[];
  currentIndex: number;
  mode: TtsMode;
  rate: number;
  voicePersona: TtsVoicePersona;
  engineMode: TtsEngineMode;
  activeEngine: TtsEngineMode;
  availableVoices: { arabic: boolean; indonesian: boolean };
  isUsingFallback: boolean;
  fallbackNotice: string | null;
  playTrack: (item: TtsTrackItem, fullPlaylist?: TtsTrackItem[], preferredMode?: TtsMode) => void;
  playPlaylist: (items: TtsTrackItem[], startIndex?: number, preferredMode?: TtsMode) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setMode: (mode: TtsMode) => void;
  setRate: (rate: number) => void;
  setVoicePersona: (voice: TtsVoicePersona) => void;
  setEngineMode: (engine: TtsEngineMode) => void;
  isItemPlaying: (id: string) => boolean;
  showTtsBar: boolean;
  setShowTtsBar: (show: boolean) => void;
  dismissFallbackNotice: () => void;
}

const TextToSpeechContext = createContext<TextToSpeechContextType | null>(null);

const CLIENT_CACHE_LIMIT = 50;
const HD_FETCH_TIMEOUT_MS = 18000;

// Clean Arabic text for TTS pronunciation
export function cleanArabicText(text?: string): string {
  if (!text) return '';
  return text
    .replace(/[0-9\u0660-\u0669]+\s*x/gi, '')
    .replace(/[0-9\u0660-\u0669]+\s*kali/gi, '')
    .replace(/[\u06D6-\u06ED]/g, '')
    .replace(/[\u06DD\uFD3E\uFD3F]/g, '')
    .replace(/[\(\[\{][0-9\u0660-\u0669]+[\)\]\}]/g, '')
    .replace(/[0-9\u0660-\u0669]+/g, '')
    .replace(/\u0640/g, '')
    .replace(/۞/g, '، ')
    .replace(/[«»"'{}\[\]\(\)]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Clean Latin text for TTS pronunciation
export function cleanLatinText(text?: string): string {
  if (!text) return '';
  return text
    .replace(/\([0-9]+\s*x\)/gi, '')
    .replace(/\[[0-9]+\s*x\]/gi, '')
    .replace(/\b[0-9]+\s*x\b/gi, '')
    .replace(/\([0-9]+\s*kali\)/gi, '')
    .replace(/\[[0-9]+\s*kali\]/gi, '')
    .replace(/\b[0-9]+\s*kali\b/gi, '')
    .replace(/\[dibaca.*?\]/gi, '')
    .replace(/\(dibaca.*?\)/gi, '')
    .replace(/\[bacaan.*?\]/gi, '')
    .replace(/\([0-9]+\)/g, '')
    .replace(/\[[0-9]+\]/g, '')
    .replace(/[’‘`]/g, "'")
    .replace(/[\[\]\(\)\{\}"«»]/g, ' ')
    .replace(/\s*-\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Clean Translation text
export function cleanTranslationText(text?: string): string {
  if (!text) return '';
  return text
    .replace(/\([0-9]+\s*x\)/gi, '')
    .replace(/\[[0-9]+\s*x\]/gi, '')
    .replace(/\([0-9]+\s*kali\)/gi, '')
    .replace(/\[[0-9]+\]/g, '')
    .replace(/[\[\]\(\)]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Split long text into natural sentence/phrase chunks
export function splitIntoSpeechChunks(text: string, lang: 'ar' | 'id', maxChunkLen = 130): string[] {
  if (!text) return [];
  const normalized = text.replace(/\r\n/g, '\n').replace(/\n+/g, ' \n ').trim();
  if (!normalized) return [];

  const rawClauses = normalized
    .split(lang === 'ar' ? /([،؛\n\.])+/ : /([\n\.\?!;])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !/^[\.\?!;،؛]+$/.test(s));

  const chunks: string[] = [];
  let pending = '';

  for (const clause of rawClauses) {
    if (clause.length <= maxChunkLen) {
      if (!pending) {
        pending = clause;
      } else if ((pending + (lang === 'ar' ? '، ' : '. ') + clause).length <= maxChunkLen) {
        pending += (lang === 'ar' ? '، ' : '. ') + clause;
      } else {
        chunks.push(pending);
        pending = clause;
      }
    } else {
      if (pending) {
        chunks.push(pending);
        pending = '';
      }
      const words = clause.split(/\s+/);
      let buffer = '';
      for (const word of words) {
        if (!buffer) {
          buffer = word;
        } else if ((buffer + ' ' + word).length <= maxChunkLen) {
          buffer += ' ' + word;
        } else {
          chunks.push(buffer);
          buffer = word;
        }
      }
      if (buffer) {
        chunks.push(buffer);
      }
    }
  }

  if (pending) {
    chunks.push(pending);
  }

  return chunks.length > 0 ? chunks : [normalized];
}

interface QueuedSpeechChunk {
  text: string;
  lang: 'ar' | 'id';
  contentType: TtsContentType;
  rateMultiplier: number;
  stylePreset?: TtsStylePreset;
}

const MALE_VOICE_HINTS = [
  'male',
  'pria',
  'laki',
  'ardi',
  'budi',
  'anton',
  'hamed',
  'maged',
  'tariq',
  'naayf',
  'bassam',
  'fahed',
  'shakir',
  'hamdan',
  'salim',
  'majed',
  'omar',
  'ali',
  'david',
  'daniel',
  'mark',
  'george',
  'james',
  'rishi',
  'aaron',
  'ar-sa-x-ard',
  'ar-xa-x-ard',
  'ar-xa-x-arc',
  'id-id-x-idc',
  'id-id-x-idd',
  'id-id-x-ide',
];

const FEMALE_VOICE_HINTS = [
  'female',
  'wanita',
  'perempuan',
  'gadis',
  'fatima',
  'salma',
  'zariyah',
  'layla',
  'hana',
  'amira',
  'mariam',
  'siti',
  'zira',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'susan',
  'laila',
  'id-id-x-dfz',
];

function scoreVoice(voice: SpeechSynthesisVoice, langCode: 'ar' | 'id'): number {
  const l = (voice.lang || '').replace('_', '-').toLowerCase();
  const n = (voice.name || '').toLowerCase();
  let score = 0;

  if (langCode === 'ar') {
    if (l === 'ar-sa') score += 50;
    else if (l.startsWith('ar')) score += 35;
    else if (n.includes('arabic')) score += 25;
    else return -1;
  } else {
    if (l === 'id-id') score += 50;
    else if (l.startsWith('id') || l.startsWith('in')) score += 35;
    else if (n.includes('indonesian')) score += 25;
    else return -1;
  }

  if (MALE_VOICE_HINTS.some((hint) => n.includes(hint))) score += 20;
  if (FEMALE_VOICE_HINTS.some((hint) => n.includes(hint))) score -= 18;
  if (n.includes('google')) score += 6;
  if (n.includes('natural') || n.includes('neural') || n.includes('online')) score += 4;

  return score;
}

function buildChunksForItem(
  item: TtsTrackItem,
  currentMode: TtsMode,
  maxLen: number,
  allowArabicWithoutVoice: boolean,
  hasArabicVoice: boolean
): { chunks: QueuedSpeechChunk[]; usedLatinFallback: boolean } {
  const chunks: QueuedSpeechChunk[] = [];
  let usedLatinFallback = false;

  const stylePreset: TtsStylePreset = item.stylePreset || 'default';
  const arabicRate =
    stylePreset === 'mahallul_qiyam' || stylePreset === 'maulid_qasidah' || stylePreset === 'doa'
      ? 0.9
      : stylePreset === 'maulid_natsar'
      ? 0.92
      : 0.94;

  if (currentMode === 'arabic' || currentMode === 'arabic_and_translation') {
    const arabicText = cleanArabicText(item.arabic);
    if (arabicText) {
      if (!allowArabicWithoutVoice && !hasArabicVoice && item.latin) {
        usedLatinFallback = true;
        splitIntoSpeechChunks(cleanLatinText(item.latin), 'id', maxLen).forEach((text) => {
          chunks.push({ text, lang: 'id', contentType: 'latin', rateMultiplier: 1.0, stylePreset });
        });
      } else {
        splitIntoSpeechChunks(arabicText, 'ar', maxLen).forEach((text) => {
          chunks.push({
            text,
            lang: 'ar',
            contentType: 'arabic',
            rateMultiplier: arabicRate,
            stylePreset,
          });
        });
      }
    }
  }

  if (currentMode === 'latin') {
    const latinText = cleanLatinText(item.latin);
    if (latinText) {
      splitIntoSpeechChunks(latinText, 'id', maxLen).forEach((text) => {
        chunks.push({ text, lang: 'id', contentType: 'latin', rateMultiplier: 1.0, stylePreset });
      });
    }
  }

  if (currentMode === 'translation' || currentMode === 'arabic_and_translation') {
    const transText = cleanTranslationText(item.translation);
    if (transText) {
      splitIntoSpeechChunks(transText, 'id', maxLen).forEach((text) => {
        chunks.push({
          text,
          lang: 'id',
          contentType: 'translation',
          rateMultiplier: 1.0,
          stylePreset,
        });
      });
    }
  }

  if (chunks.length === 0) {
    if (item.arabic && (allowArabicWithoutVoice || hasArabicVoice || !item.latin)) {
      splitIntoSpeechChunks(cleanArabicText(item.arabic), 'ar', maxLen).forEach((text) => {
        chunks.push({
          text,
          lang: 'ar',
          contentType: 'arabic',
          rateMultiplier: arabicRate,
          stylePreset,
        });
      });
    } else if (item.latin) {
      splitIntoSpeechChunks(cleanLatinText(item.latin), 'id', maxLen).forEach((text) => {
        chunks.push({ text, lang: 'id', contentType: 'latin', rateMultiplier: 1.0, stylePreset });
      });
    } else if (item.translation) {
      splitIntoSpeechChunks(cleanTranslationText(item.translation), 'id', maxLen).forEach((text) => {
        chunks.push({
          text,
          lang: 'id',
          contentType: 'translation',
          rateMultiplier: 1.0,
          stylePreset,
        });
      });
    }
  }

  return { chunks, usedLatinFallback };
}

export const TextToSpeechProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState<boolean>(false);
  const [currentTrack, setCurrentTrack] = useState<TtsTrackItem | null>(null);
  const [playlist, setPlaylist] = useState<TtsTrackItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showTtsBar, setShowTtsBar] = useState<boolean>(false);
  const [isUsingFallback, setIsUsingFallback] = useState<boolean>(false);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  const [mode, setModeState] = useState<TtsMode>(() => {
    try {
      return (localStorage.getItem('mds_tts_mode') as TtsMode) || 'arabic';
    } catch {
      return 'arabic';
    }
  });

  const [rate, setRateState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('mds_tts_rate');
      const parsed = saved ? parseFloat(saved) : 0.9;
      return Number.isFinite(parsed) && parsed >= 0.6 && parsed <= 1.6 ? parsed : 0.9;
    } catch {
      return 0.9;
    }
  });

  const [voicePersona, setVoicePersonaState] = useState<TtsVoicePersona>(() => {
    try {
      const saved = localStorage.getItem('mds_tts_voice');
      if (saved === 'Charon' || saved === 'Fenrir' || saved === 'Puck') return saved;
      return 'Charon';
    } catch {
      return 'Charon';
    }
  });

  const [engineMode, setEngineModeState] = useState<TtsEngineMode>(() => {
    try {
      const saved = localStorage.getItem('mds_tts_engine');
      return saved === 'device' ? 'device' : 'hd';
    } catch {
      return 'hd';
    }
  });

  const [activeEngine, setActiveEngine] = useState<TtsEngineMode>(engineMode);

  const [availableVoices, setAvailableVoices] = useState<{ arabic: boolean; indonesian: boolean }>({
    arabic: false,
    indonesian: false,
  });

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const chunkQueueRef = useRef<QueuedSpeechChunk[]>([]);
  const currentChunkIndexRef = useRef<number>(0);
  const playTokenRef = useRef<number>(0);
  const isPausedRef = useRef<boolean>(false);
  const activeRateRef = useRef<number>(rate);
  const activeModeRef = useRef<TtsMode>(mode);
  const activeVoiceRef = useRef<TtsVoicePersona>(voicePersona);
  const activeEngineModeRef = useRef<TtsEngineMode>(engineMode);
  const currentActiveEngineRef = useRef<TtsEngineMode>(activeEngine);
  const currentListRef = useRef<TtsTrackItem[]>([]);
  const currentTrackRef = useRef<TtsTrackItem | null>(null);
  const currentIdxRef = useRef<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const inFlightRef = useRef<Map<string, Promise<string>>>(new Map());
  const prefetchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hdCooldownUntilRef = useRef<number>(0);

  useEffect(() => {
    activeRateRef.current = rate;
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  useEffect(() => {
    activeModeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    activeVoiceRef.current = voicePersona;
  }, [voicePersona]);

  useEffect(() => {
    activeEngineModeRef.current = engineMode;
  }, [engineMode]);

  useEffect(() => {
    currentActiveEngineRef.current = activeEngine;
  }, [activeEngine]);

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  useEffect(() => {
    currentListRef.current = playlist;
  }, [playlist]);

  useEffect(() => {
    currentIdxRef.current = currentIndex;
  }, [currentIndex]);

  // Voice & Audio capability detection
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const canPlayAudio = typeof Audio !== 'undefined';
    const hasSpeech = 'speechSynthesis' in window;
    setIsSupported(canPlayAudio || hasSpeech);

    if (canPlayAudio && !audioRef.current) {
      const el = new Audio();
      el.preload = 'auto';
      if ('preservesPitch' in el) {
        el.preservesPitch = true;
      }
      const webkitEl = el as HTMLAudioElement & { webkitPreservesPitch?: boolean };
      if ('webkitPreservesPitch' in webkitEl) {
        webkitEl.webkitPreservesPitch = true;
      }
      audioRef.current = el;
    }

    if (hasSpeech) {
      const updateVoices = () => {
        try {
          const voices = window.speechSynthesis.getVoices();
          if (voices && voices.length > 0) {
            voicesRef.current = voices;
            const hasArabic = voices.some((v) => {
              const l = (v.lang || '').replace('_', '-').toLowerCase();
              return l.startsWith('ar') || v.name.toLowerCase().includes('arabic');
            });
            const hasIndo = voices.some((v) => {
              const l = (v.lang || '').replace('_', '-').toLowerCase();
              return l.startsWith('id') || l.startsWith('in') || v.name.toLowerCase().includes('indonesian');
            });
            setAvailableVoices({ arabic: hasArabic, indonesian: hasIndo });
          }
        } catch (e) {
          console.warn('Error reading speechSynthesis voices:', e);
        }
      };

      updateVoices();
      if ('onvoiceschanged' in window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = updateVoices;
      }
      const timer1 = setTimeout(updateVoices, 350);
      const timer2 = setTimeout(updateVoices, 1200);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        if ('speechSynthesis' in window) {
          window.speechSynthesis.onvoiceschanged = null;
        }
      };
    }
  }, []);

  const setMode = useCallback((newMode: TtsMode) => {
    setModeState(newMode);
    activeModeRef.current = newMode;
    try {
      localStorage.setItem('mds_tts_mode', newMode);
    } catch {}
  }, []);

  const setRate = useCallback((newRate: number) => {
    setRateState(newRate);
    activeRateRef.current = newRate;
    if (audioRef.current) {
      audioRef.current.playbackRate = newRate;
    }
    try {
      localStorage.setItem('mds_tts_rate', newRate.toString());
    } catch {}
  }, []);

  const setVoicePersona = useCallback((voice: TtsVoicePersona) => {
    setVoicePersonaState(voice);
    activeVoiceRef.current = voice;
    try {
      localStorage.setItem('mds_tts_voice', voice);
    } catch {}
  }, []);

  const setEngineMode = useCallback((engine: TtsEngineMode) => {
    setEngineModeState(engine);
    activeEngineModeRef.current = engine;
    setActiveEngine(engine);
    currentActiveEngineRef.current = engine;
    if (engine === 'hd') {
      setFallbackNotice(null);
    }
    try {
      localStorage.setItem('mds_tts_engine', engine);
    } catch {}
  }, []);

  const dismissFallbackNotice = useCallback(() => {
    setFallbackNotice(null);
  }, []);

  // Pick best male-leaning device voice for offline fallback
  const getVoiceForLang = useCallback((langCode: 'ar' | 'id'): SpeechSynthesisVoice | null => {
    const voices =
      voicesRef.current.length > 0
        ? voicesRef.current
        : typeof window !== 'undefined' && 'speechSynthesis' in window
        ? window.speechSynthesis.getVoices()
        : [];
    if (!voices || voices.length === 0) return null;

    let bestVoice: SpeechSynthesisVoice | null = null;
    let bestScore = -1;
    for (const v of voices) {
      const s = scoreVoice(v, langCode);
      if (s > bestScore) {
        bestScore = s;
        bestVoice = v;
      }
    }
    return bestVoice;
  }, []);

  const makeCacheKey = useCallback((chunk: QueuedSpeechChunk, voice: TtsVoicePersona) => {
    const preset = chunk.stylePreset || 'default';
    return `${voice}|${chunk.lang}|${chunk.contentType}|${preset}|${chunk.text}`;
  }, []);

  const fetchHdChunkUrl = useCallback(
    async (chunk: QueuedSpeechChunk, voice: TtsVoicePersona): Promise<string> => {
      const key = makeCacheKey(chunk, voice);
      const cached = audioCacheRef.current.get(key);
      if (cached) {
        // Refresh LRU position
        audioCacheRef.current.delete(key);
        audioCacheRef.current.set(key, cached);
        return cached;
      }

      const existingPromise = inFlightRef.current.get(key);
      if (existingPromise) return existingPromise;

      const promise = (async () => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), HD_FETCH_TIMEOUT_MS);

        try {
          const response = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: chunk.text,
              lang: chunk.lang,
              voice,
              contentType: chunk.contentType,
              stylePreset: chunk.stylePreset || 'default',
            }),
            signal: controller.signal,
          });

          if (!response.ok) {
            if (response.status === 429) {
              hdCooldownUntilRef.current = Date.now() + 5 * 60 * 1000;
              const quotaErr = new Error('QUOTA_EXCEEDED');
              quotaErr.name = 'QuotaExceededError';
              throw quotaErr;
            }
            throw new Error(`HTTP ${response.status}`);
          }

          const blob = await response.blob();
          if (!blob || blob.size < 100) {
            throw new Error('Empty audio payload');
          }

          const url = URL.createObjectURL(blob);
          const cache = audioCacheRef.current;
          while (cache.size >= CLIENT_CACHE_LIMIT) {
            const oldestKey = cache.keys().next().value;
            if (!oldestKey) break;
            const oldestUrl = cache.get(oldestKey);
            if (oldestUrl && oldestUrl !== audioRef.current?.src) {
              URL.revokeObjectURL(oldestUrl);
            }
            cache.delete(oldestKey);
          }
          cache.set(key, url);
          return url;
        } finally {
          clearTimeout(timeoutId);
          inFlightRef.current.delete(key);
        }
      })();

      inFlightRef.current.set(key, promise);
      return promise;
    },
    [makeCacheKey]
  );

  const clearAudioElement = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.oncanplay = null;
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {}
    }
  }, []);

  const stopPlayback = useCallback(() => {
    playTokenRef.current += 1;
    isPausedRef.current = false;
    chunkQueueRef.current = [];
    currentChunkIndexRef.current = 0;

    if (prefetchTimerRef.current) {
      clearTimeout(prefetchTimerRef.current);
      prefetchTimerRef.current = null;
    }

    clearAudioElement();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }

    setIsPlaying(false);
    setIsPaused(false);
    setIsLoadingAudio(false);
  }, [clearAudioElement]);

  const playItemInternalRef = useRef<
    | ((
        item: TtsTrackItem,
        itemIndex: number,
        currentList: TtsTrackItem[],
        currentMode: TtsMode,
        overrideEngine?: TtsEngineMode,
        overrideVoice?: TtsVoicePersona
      ) => void)
    | null
  >(null);

  const advanceToNextTrack = useCallback(() => {
    const currentList = currentListRef.current;
    const currentIdx = currentIdxRef.current;
    if (currentIdx + 1 < currentList.length && playItemInternalRef.current) {
      playItemInternalRef.current(
        currentList[currentIdx + 1],
        currentIdx + 1,
        currentList,
        activeModeRef.current
      );
    } else {
      setIsPlaying(false);
      setIsPaused(false);
      setIsLoadingAudio(false);
    }
  }, []);

  // Device Web Speech API chunk runner (offline fallback)
  const speakDeviceChunk = useCallback(
    (chunkIndex: number, token: number) => {
      if (token !== playTokenRef.current) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsPlaying(false);
        setIsLoadingAudio(false);
        return;
      }

      const queue = chunkQueueRef.current;
      if (chunkIndex >= queue.length) {
        advanceToNextTrack();
        return;
      }

      currentChunkIndexRef.current = chunkIndex;
      const chunk = queue[chunkIndex];

      const utterance = new SpeechSynthesisUtterance(chunk.text);
      utterance.lang = chunk.lang === 'ar' ? 'ar-SA' : 'id-ID';
      utterance.rate = activeRateRef.current * chunk.rateMultiplier;
      // Warm lower baritone pitch for more comfortable masculine sound
      utterance.pitch = chunk.lang === 'ar' ? 0.84 : 0.86;

      const voice = getVoiceForLang(chunk.lang);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onend = () => {
        if (token === playTokenRef.current && !isPausedRef.current) {
          speakDeviceChunk(chunkIndex + 1, token);
        }
      };

      utterance.onerror = (e) => {
        if (e.error === 'canceled' || e.error === 'interrupted') return;

        if (
          chunk.lang === 'ar' &&
          (e.error === 'language-unavailable' || e.error === 'voice-unavailable')
        ) {
          const track = currentTrackRef.current;
          if (track?.latin) {
            setIsUsingFallback(true);
            setFallbackNotice('Suara Arab belum terpasang di HP. Dialihkan membaca Transliterasi Latin.');
            const latinChunks = splitIntoSpeechChunks(cleanLatinText(track.latin), 'id', 130);
            chunkQueueRef.current = latinChunks.map((t) => ({
              text: t,
              lang: 'id',
              contentType: 'latin',
              rateMultiplier: 1.0,
            }));
            currentChunkIndexRef.current = 0;
            speakDeviceChunk(0, token);
            return;
          }
        }

        if (token === playTokenRef.current && !isPausedRef.current) {
          speakDeviceChunk(chunkIndex + 1, token);
        }
      };

      try {
        setIsLoadingAudio(false);
        setIsPlaying(true);
        window.speechSynthesis.speak(utterance);
      } catch {
        if (token === playTokenRef.current && !isPausedRef.current) {
          speakDeviceChunk(chunkIndex + 1, token);
        }
      }
    },
    [advanceToNextTrack, getVoiceForLang]
  );

  // Switch seamlessly to device Web Speech when HD server is unavailable/offline
  const fallbackToDevicePlayback = useCallback(
    (item: TtsTrackItem, currentMode: TtsMode, notice: string) => {
      setActiveEngine('device');
      currentActiveEngineRef.current = 'device';
      setFallbackNotice(notice);
      setIsLoadingAudio(false);

      const hasArabicVoice =
        availableVoices.arabic ||
        voicesRef.current.some((v) => (v.lang || '').toLowerCase().startsWith('ar'));

      const { chunks, usedLatinFallback } = buildChunksForItem(
        item,
        currentMode,
        130,
        false,
        hasArabicVoice
      );

      setIsUsingFallback(usedLatinFallback);
      if (chunks.length === 0) {
        setIsPlaying(false);
        return;
      }

      playTokenRef.current += 1;
      const newToken = playTokenRef.current;
      isPausedRef.current = false;
      chunkQueueRef.current = chunks;
      currentChunkIndexRef.current = 0;

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
        setTimeout(() => {
          if (newToken === playTokenRef.current && !isPausedRef.current) {
            speakDeviceChunk(0, newToken);
          }
        }, 45);
      } else {
        setIsPlaying(false);
      }
    },
    [availableVoices.arabic, speakDeviceChunk]
  );

  // HD Indonesian male audio chunk runner
  const playHdChunk = useCallback(
    async (chunkIndex: number, token: number, voice: TtsVoicePersona) => {
      if (token !== playTokenRef.current) return;

      const queue = chunkQueueRef.current;
      if (chunkIndex >= queue.length) {
        advanceToNextTrack();
        return;
      }

      currentChunkIndexRef.current = chunkIndex;
      const chunk = queue[chunkIndex];
      const audio = audioRef.current;

      if (!audio) {
        const track = currentTrackRef.current;
        if (track) {
          fallbackToDevicePlayback(
            track,
            activeModeRef.current,
            'Pemutar audio HD tidak didukung di perangkat ini. Beralih ke suara perangkat.'
          );
        }
        return;
      }

      const key = makeCacheKey(chunk, voice);
      const isCached = audioCacheRef.current.has(key);
      if (!isCached) {
        setIsLoadingAudio(true);
      }

      try {
        const blobUrl = await fetchHdChunkUrl(chunk, voice);
        if (token !== playTokenRef.current || isPausedRef.current) return;

        audio.onended = () => {
          if (token === playTokenRef.current && !isPausedRef.current) {
            void playHdChunk(chunkIndex + 1, token, voice);
          }
        };

        audio.onerror = () => {
          if (token !== playTokenRef.current || isPausedRef.current) return;
          const track = currentTrackRef.current;
          if (track) {
            fallbackToDevicePlayback(
              track,
              activeModeRef.current,
              'Gagal memutar suara pria HD. Beralih otomatis ke suara perangkat.'
            );
          }
        };

        audio.src = blobUrl;
        audio.playbackRate = activeRateRef.current;
        await audio.play();

        if (token !== playTokenRef.current) return;
        setIsLoadingAudio(false);
        setIsPlaying(true);
        setIsPaused(false);
        setIsUsingFallback(false);

        // Do not eagerly prefetch next chunk to preserve daily HD TTS quota
        if (prefetchTimerRef.current) {
          clearTimeout(prefetchTimerRef.current);
          prefetchTimerRef.current = null;
        }
      } catch (err) {
        if (token !== playTokenRef.current || isPausedRef.current) return;
        const isQuotaExceeded =
          err instanceof Error &&
          (err.name === 'QuotaExceededError' || err.message === 'QUOTA_EXCEEDED');

        if (!isQuotaExceeded) {
          console.warn('HD TTS unavailable, falling back to device speech:', err);
        }

        const track = currentTrackRef.current;
        if (track) {
          fallbackToDevicePlayback(
            track,
            activeModeRef.current,
            isQuotaExceeded
              ? 'Kuota harian Suara Pria HD sedang penuh (batas Free Tier). Beralih otomatis ke suara perangkat.'
              : 'Suara pria HD sedang offline/terkendala. Beralih otomatis ke suara perangkat.'
          );
        }
      }
    },
    [advanceToNextTrack, fallbackToDevicePlayback, fetchHdChunkUrl, makeCacheKey]
  );

  const playItemInternal = useCallback(
    (
      item: TtsTrackItem,
      itemIndex: number,
      _currentList: TtsTrackItem[],
      currentMode: TtsMode,
      overrideEngine?: TtsEngineMode,
      overrideVoice?: TtsVoicePersona
    ) => {
      playTokenRef.current += 1;
      const thisToken = playTokenRef.current;
      isPausedRef.current = false;

      if (prefetchTimerRef.current) {
        clearTimeout(prefetchTimerRef.current);
        prefetchTimerRef.current = null;
      }

      clearAudioElement();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }

      const desiredEngine = overrideEngine ?? activeEngineModeRef.current;
      const desiredVoice = overrideVoice ?? activeVoiceRef.current;

      setCurrentTrack(item);
      setCurrentIndex(itemIndex);
      setIsPlaying(true);
      setIsPaused(false);
      setShowTtsBar(true);
      setActiveEngine(desiredEngine);
      currentActiveEngineRef.current = desiredEngine;

      if (desiredEngine === 'hd' && typeof Audio !== 'undefined') {
        if (overrideEngine !== 'hd' && Date.now() < hdCooldownUntilRef.current) {
          fallbackToDevicePlayback(
            item,
            currentMode,
            'Kuota harian Suara Pria HD sedang penuh (batas Free Tier). Beralih otomatis ke suara perangkat.'
          );
          return;
        }
        if (overrideEngine === 'hd') {
          hdCooldownUntilRef.current = 0;
        }
        setFallbackNotice(null);
        setIsUsingFallback(false);
        // Use up to 1100 chars per request (server limit 1200) to minimize daily TTS API calls
        const { chunks } = buildChunksForItem(item, currentMode, 1100, true, true);
        if (chunks.length === 0) {
          setIsPlaying(false);
          setIsLoadingAudio(false);
          return;
        }
        chunkQueueRef.current = chunks;
        currentChunkIndexRef.current = 0;
        void playHdChunk(0, thisToken, desiredVoice);
        return;
      }

      // Offline device Web Speech mode
      setIsLoadingAudio(false);
      const hasArabicVoice =
        availableVoices.arabic ||
        voicesRef.current.some((v) => (v.lang || '').toLowerCase().startsWith('ar'));

      const { chunks, usedLatinFallback } = buildChunksForItem(
        item,
        currentMode,
        130,
        false,
        hasArabicVoice
      );
      setIsUsingFallback(usedLatinFallback);
      if (usedLatinFallback) {
        setFallbackNotice('Paket Suara Arab belum ada di HP. Membaca Transliterasi Latin.');
      }

      if (chunks.length === 0) {
        setIsPlaying(false);
        return;
      }

      chunkQueueRef.current = chunks;
      currentChunkIndexRef.current = 0;

      setTimeout(() => {
        if (thisToken === playTokenRef.current && !isPausedRef.current) {
          speakDeviceChunk(0, thisToken);
        }
      }, 45);
    },
    [availableVoices.arabic, clearAudioElement, playHdChunk, speakDeviceChunk]
  );

  playItemInternalRef.current = playItemInternal;

  const playTrack = useCallback(
    (item: TtsTrackItem, fullPlaylist?: TtsTrackItem[], preferredMode?: TtsMode) => {
      const activeMode = preferredMode || mode;
      const list = fullPlaylist && fullPlaylist.length > 0 ? fullPlaylist : [item];
      const idx = list.findIndex((x) => x.id === item.id);
      const safeIndex = idx >= 0 ? idx : 0;

      setPlaylist(list);
      currentListRef.current = list;
      playItemInternal(item, safeIndex, list, activeMode);
    },
    [mode, playItemInternal]
  );

  const playPlaylist = useCallback(
    (items: TtsTrackItem[], startIndex = 0, preferredMode?: TtsMode) => {
      if (!items || items.length === 0) return;
      const safeIndex = Math.min(Math.max(0, startIndex), items.length - 1);
      const activeMode = preferredMode || mode;
      setPlaylist(items);
      currentListRef.current = items;
      playItemInternal(items[safeIndex], safeIndex, items, activeMode);
    },
    [mode, playItemInternal]
  );

  const pause = useCallback(() => {
    isPausedRef.current = true;
    setIsPaused(true);
    setIsPlaying(false);
    setIsLoadingAudio(false);

    if (currentActiveEngineRef.current === 'hd' && audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {}
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  }, []);

  const resume = useCallback(() => {
    isPausedRef.current = false;
    setIsPaused(false);
    setIsPlaying(true);

    if (currentActiveEngineRef.current === 'hd' && audioRef.current) {
      const audio = audioRef.current;
      if (audio.src && audio.currentTime > 0 && !audio.ended) {
        audio.playbackRate = activeRateRef.current;
        void audio.play().catch(() => {
          playTokenRef.current += 1;
          void playHdChunk(currentChunkIndexRef.current, playTokenRef.current, activeVoiceRef.current);
        });
      } else if (chunkQueueRef.current.length > 0) {
        playTokenRef.current += 1;
        void playHdChunk(currentChunkIndexRef.current, playTokenRef.current, activeVoiceRef.current);
      } else if (currentTrackRef.current) {
        playItemInternal(currentTrackRef.current, currentIdxRef.current, currentListRef.current, activeModeRef.current);
      }
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      playTokenRef.current += 1;
      const thisToken = playTokenRef.current;
      setTimeout(() => {
        if (thisToken === playTokenRef.current) {
          speakDeviceChunk(currentChunkIndexRef.current, thisToken);
        }
      }, 30);
    }
  }, [playHdChunk, playItemInternal, speakDeviceChunk]);

  const stop = useCallback(() => {
    stopPlayback();
  }, [stopPlayback]);

  const nextTrack = useCallback(() => {
    if (playlist.length > 0 && currentIndex + 1 < playlist.length) {
      playItemInternal(playlist[currentIndex + 1], currentIndex + 1, playlist, mode);
    }
  }, [playlist, currentIndex, mode, playItemInternal]);

  const prevTrack = useCallback(() => {
    if (playlist.length > 0 && currentIndex > 0) {
      playItemInternal(playlist[currentIndex - 1], currentIndex - 1, playlist, mode);
    }
  }, [playlist, currentIndex, mode, playItemInternal]);

  const isItemPlaying = useCallback(
    (id: string) => {
      return (isPlaying || isPaused) && currentTrack?.id === id;
    },
    [isPlaying, isPaused, currentTrack]
  );

  // Cleanup audio and blob URLs on unmount
  useEffect(() => {
    return () => {
      if (prefetchTimerRef.current) {
        clearTimeout(prefetchTimerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      audioCacheRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });
      audioCacheRef.current.clear();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
    };
  }, []);

  return (
    <TextToSpeechContext.Provider
      value={{
        isSupported,
        isPlaying,
        isPaused,
        isLoadingAudio,
        currentTrack,
        playlist,
        currentIndex,
        mode,
        rate,
        voicePersona,
        engineMode,
        activeEngine,
        availableVoices,
        isUsingFallback,
        fallbackNotice,
        playTrack,
        playPlaylist,
        pause,
        resume,
        stop,
        nextTrack,
        prevTrack,
        setMode,
        setRate,
        setVoicePersona,
        setEngineMode,
        isItemPlaying,
        showTtsBar,
        setShowTtsBar,
        dismissFallbackNotice,
      }}
    >
      {children}
    </TextToSpeechContext.Provider>
  );
};

export const useTextToSpeech = () => {
  const ctx = useContext(TextToSpeechContext);
  if (!ctx) {
    throw new Error('useTextToSpeech must be used within a TextToSpeechProvider');
  }
  return ctx;
};
