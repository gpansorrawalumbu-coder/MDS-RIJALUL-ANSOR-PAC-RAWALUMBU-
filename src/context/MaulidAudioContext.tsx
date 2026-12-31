import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import {
  MAULID_AUDIO_TRACKS,
  MaulidTrackId,
  MaulidAudioTrack,
  MaulidAudioChapter,
} from '../data/maulidAudioTracks';
import {
  isAudioCached,
  getCachedBlobUrl,
  isServiceWorkerControlling,
  downloadAudioForOffline,
  removeOfflineAudio,
  OfflineDownloadProgress,
} from '../utils/offlineAudioCache';
import { useTextToSpeech } from './TextToSpeechContext';

export interface TrackOfflineState {
  isCached: boolean;
  isChecking: boolean;
  isDownloading: boolean;
  progress: OfflineDownloadProgress | null;
  error: string | null;
}

const INITIAL_OFFLINE_STATE: TrackOfflineState = {
  isCached: false,
  isChecking: true,
  isDownloading: false,
  progress: null,
  error: null,
};

export interface MaulidAudioContextType {
  activeTrackId: MaulidTrackId;
  activeTrack: MaulidAudioTrack;
  isPlaying: boolean;
  isLoading: boolean;
  hasStarted: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  error: string | null;
  activeChapter: MaulidAudioChapter;
  isFloatingVisible: boolean;
  isOnline: boolean;
  offlineStates: Record<MaulidTrackId, TrackOfflineState>;
  togglePlay: (trackId?: MaulidTrackId) => void;
  playAt: (seconds: number, trackId?: MaulidTrackId) => void;
  pause: () => void;
  stop: () => void;
  seek: (seconds: number, trackId?: MaulidTrackId) => void;
  skip: (deltaSeconds: number) => void;
  setPlaybackRate: (rate: number) => void;
  registerInlinePlayer: (trackId: MaulidTrackId) => () => void;
  downloadForOffline: (trackId: MaulidTrackId) => Promise<void>;
  cancelDownload: (trackId: MaulidTrackId) => void;
  deleteOfflineCache: (trackId: MaulidTrackId) => Promise<void>;
  refreshOfflineStatus: () => Promise<void>;
  setError: (err: string | null) => void;
}

const MaulidAudioContext = createContext<MaulidAudioContextType | null>(null);

export const MaulidAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isPlaying: isTtsPlaying, stop: stopTts, setShowTtsBar } = useTextToSpeech();

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedTrackRef = useRef<MaulidTrackId | null>(null);
  const loadedIsBlobRef = useRef<boolean>(false);
  const blobUrlCacheRef = useRef<Partial<Record<MaulidTrackId, string>>>({});
  const pendingSeekRef = useRef<number | null>(null);
  const downloadControllersRef = useRef<Partial<Record<MaulidTrackId, AbortController>>>({});
  const playbackRateRef = useRef<number>(1);
  const activeTrackIdRef = useRef<MaulidTrackId>('dibai');

  const [activeTrackId, setActiveTrackId] = useState<MaulidTrackId>('dibai');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(MAULID_AUDIO_TRACKS.dibai.fallbackDuration);
  const [playbackRate, setPlaybackRateState] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [inlineCounts, setInlineCounts] = useState<Record<MaulidTrackId, number>>({
    barzanji: 0,
    dibai: 0,
  });
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [offlineStates, setOfflineStates] = useState<Record<MaulidTrackId, TrackOfflineState>>({
    barzanji: { ...INITIAL_OFFLINE_STATE },
    dibai: { ...INITIAL_OFFLINE_STATE },
  });

  useEffect(() => {
    playbackRateRef.current = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    activeTrackIdRef.current = activeTrackId;
  }, [activeTrackId]);

  // Monitor browser online/offline state
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const revokeBlobUrlForTrack = useCallback((trackId: MaulidTrackId) => {
    const existing = blobUrlCacheRef.current[trackId];
    if (existing) {
      try {
        URL.revokeObjectURL(existing);
      } catch {}
      delete blobUrlCacheRef.current[trackId];
      if (loadedTrackRef.current === trackId) {
        loadedIsBlobRef.current = false;
      }
    }
  }, []);

  // Pre-warm Blob URL in memory when cached and SW isn't controlling yet,
  // so el.play() can run 100% synchronously inside user tap gestures on mobile!
  const prepareCachedBlobIfNeeded = useCallback(async (trackId: MaulidTrackId) => {
    if (isServiceWorkerControlling()) return;
    if (blobUrlCacheRef.current[trackId]) return;
    const blobUrl = await getCachedBlobUrl(MAULID_AUDIO_TRACKS[trackId].src);
    if (blobUrl) {
      blobUrlCacheRef.current[trackId] = blobUrl;
    }
  }, []);

  const refreshOfflineStatus = useCallback(async () => {
    const ids: MaulidTrackId[] = ['barzanji', 'dibai'];
    const results = await Promise.all(
      ids.map(async (id) => ({
        id,
        cached: await isAudioCached(MAULID_AUDIO_TRACKS[id].src),
      }))
    );
    setOfflineStates((prev) => {
      const next = { ...prev };
      for (const { id, cached } of results) {
        next[id] = {
          ...next[id],
          isCached: cached,
          isChecking: false,
        };
      }
      return next;
    });
    for (const { id, cached } of results) {
      if (cached) {
        prepareCachedBlobIfNeeded(id).catch(() => {});
      }
    }
  }, [prepareCachedBlobIfNeeded]);

  useEffect(() => {
    refreshOfflineStatus();
  }, [refreshOfflineStatus]);

  // Stop MP3 automatically if user starts AI TTS playback elsewhere
  useEffect(() => {
    if (isTtsPlaying && isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      setIsLoading(false);
    }
  }, [isTtsPlaying, isPlaying]);

  const ensureAudioElement = useCallback(() => {
    if (typeof Audio === 'undefined') return null;

    if (!audioRef.current) {
      const el = new Audio();
      el.preload = 'none';
      if ('preservesPitch' in el) {
        el.preservesPitch = true;
      }
      const webkitEl = el as HTMLAudioElement & { webkitPreservesPitch?: boolean };
      if ('webkitPreservesPitch' in webkitEl) {
        webkitEl.webkitPreservesPitch = true;
      }

      el.addEventListener('timeupdate', () => {
        setCurrentTime(el.currentTime || 0);
      });
      el.addEventListener('loadedmetadata', () => {
        const track = MAULID_AUDIO_TRACKS[activeTrackIdRef.current];
        if (Number.isFinite(el.duration) && el.duration > 0) {
          setDuration(el.duration);
        }
        if (pendingSeekRef.current !== null) {
          const maxDur =
            Number.isFinite(el.duration) && el.duration > 0 ? el.duration : track.fallbackDuration;
          const target = Math.max(0, Math.min(maxDur, pendingSeekRef.current));
          try {
            el.currentTime = target;
            setCurrentTime(target);
          } catch {}
          pendingSeekRef.current = null;
        }
      });
      el.addEventListener('playing', () => {
        setIsPlaying(true);
        setIsLoading(false);
        setHasStarted(true);
        setError(null);
      });
      el.addEventListener('pause', () => {
        setIsPlaying(false);
        setIsLoading(false);
      });
      el.addEventListener('waiting', () => {
        setIsLoading(true);
      });
      el.addEventListener('canplay', () => {
        setIsLoading(false);
      });
      el.addEventListener('ended', () => {
        setIsPlaying(false);
        setIsLoading(false);
      });
      el.addEventListener('error', () => {
        setIsPlaying(false);
        setIsLoading(false);
        if ((el.currentTime || 0) <= 0.1) {
          setHasStarted(false);
        }
        const offline = typeof navigator !== 'undefined' && !navigator.onLine;
        setError(
          offline
            ? 'Anda sedang offline. Simpan audio ini untuk diputar tanpa internet.'
            : 'Rekaman audio gagal dimuat. Periksa koneksi atau simpan offline lalu putar kembali.'
        );
      });

      audioRef.current = el;
    }

    return audioRef.current;
  }, []);

  // SYNCHRONOUS track source assignment so el.play() always stays inside the user tap gesture!
  const assignTrackSourceSync = useCallback((el: HTMLAudioElement, trackId: MaulidTrackId) => {
    if (loadedTrackRef.current === trackId && el.src) {
      return;
    }
    const track = MAULID_AUDIO_TRACKS[trackId];
    const isDifferentTrack = loadedTrackRef.current !== trackId;

    if (isDifferentTrack) {
      el.pause();
      setCurrentTime(0);
      setDuration(track.fallbackDuration);
      setActiveTrackId(trackId);
      activeTrackIdRef.current = trackId;
    }

    // Use pre-prepared Blob URL when available (no SW controlling yet)
    const cachedBlobUrl = !isServiceWorkerControlling()
      ? blobUrlCacheRef.current[trackId]
      : undefined;

    if (cachedBlobUrl) {
      el.src = cachedBlobUrl;
      loadedIsBlobRef.current = true;
    } else {
      el.src = track.src;
      loadedIsBlobRef.current = false;
    }

    el.playbackRate = playbackRateRef.current;
    loadedTrackRef.current = trackId;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      (['barzanji', 'dibai'] as const).forEach((id) => {
        downloadControllersRef.current[id]?.abort();
        revokeBlobUrlForTrack(id);
      });
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      loadedTrackRef.current = null;
    };
  }, [revokeBlobUrlForTrack]);

  const stopCompetingTts = useCallback(() => {
    stopTts();
    setShowTtsBar(false);
  }, [stopTts, setShowTtsBar]);

  const startPlaybackSync = useCallback(
    (el: HTMLAudioElement) => {
      stopCompetingTts();
      setError(null);
      setIsLoading(true);
      el.playbackRate = playbackRateRef.current;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          setIsLoading(false);
          setIsPlaying(false);
          if (err && err.name === 'AbortError') return;
          if ((el.currentTime || 0) <= 0.1) {
            setHasStarted(false);
          }
          if (err && err.name === 'NotAllowedError') {
            setError('Browser memblokir pemutaran otomatis. Ketuk tombol Putar sekali lagi.');
          } else {
            setError('Gagal memutar rekaman. Coba tekan Simpan Offline lalu putar kembali.');
          }
        });
      }
    },
    [stopCompetingTts]
  );

  const togglePlay = useCallback(
    (trackId?: MaulidTrackId) => {
      const targetId = trackId ?? activeTrackIdRef.current;
      const el = ensureAudioElement();
      if (!el) {
        setError('Perangkat ini tidak mendukung pemutar audio HTML5.');
        return;
      }

      if (loadedTrackRef.current === targetId && isPlaying) {
        el.pause();
        return;
      }

      const cachedNow = offlineStates[targetId].isCached;
      if (typeof navigator !== 'undefined' && !navigator.onLine && !cachedNow) {
        setActiveTrackId(targetId);
        activeTrackIdRef.current = targetId;
        setError('Anda sedang offline dan audio ini belum disimpan untuk offline.');
        return;
      }

      // If cached offline without SW and Blob URL isn't ready yet, warm it and inform user clearly
      if (
        cachedNow &&
        !isServiceWorkerControlling() &&
        !blobUrlCacheRef.current[targetId] &&
        typeof navigator !== 'undefined' &&
        !navigator.onLine
      ) {
        setIsLoading(true);
        prepareCachedBlobIfNeeded(targetId).then(() => {
          assignTrackSourceSync(el, targetId);
          startPlaybackSync(el);
        });
        return;
      }

      assignTrackSourceSync(el, targetId);
      startPlaybackSync(el);
    },
    [
      assignTrackSourceSync,
      ensureAudioElement,
      isPlaying,
      offlineStates,
      prepareCachedBlobIfNeeded,
      startPlaybackSync,
    ]
  );

  const playAt = useCallback(
    (seconds: number, trackId?: MaulidTrackId) => {
      const targetId = trackId ?? activeTrackIdRef.current;
      const track = MAULID_AUDIO_TRACKS[targetId];
      const el = ensureAudioElement();
      if (!el) {
        setError('Perangkat ini tidak mendukung pemutar audio HTML5.');
        return;
      }

      const cachedNow = offlineStates[targetId].isCached;
      if (typeof navigator !== 'undefined' && !navigator.onLine && !cachedNow) {
        setActiveTrackId(targetId);
        activeTrackIdRef.current = targetId;
        setError('Anda sedang offline dan audio ini belum disimpan untuk offline.');
        return;
      }

      const maxDur = loadedTrackRef.current === targetId ? duration : track.fallbackDuration;
      const clamped = Math.max(0, Math.min(maxDur, seconds));

      assignTrackSourceSync(el, targetId);
      setCurrentTime(clamped);

      if (el.readyState >= 1) {
        try {
          el.currentTime = clamped;
        } catch {
          pendingSeekRef.current = clamped;
        }
      } else {
        pendingSeekRef.current = clamped;
      }

      startPlaybackSync(el);
    },
    [assignTrackSourceSync, duration, ensureAudioElement, offlineStates, startPlaybackSync]
  );

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      try {
        audioRef.current.currentTime = 0;
      } catch {}
    }
    pendingSeekRef.current = null;
    setCurrentTime(0);
    setIsPlaying(false);
    setIsLoading(false);
    setHasStarted(false);
    setError(null);
  }, []);

  const seek = useCallback(
    (seconds: number, trackId?: MaulidTrackId) => {
      const targetId = trackId ?? activeTrackIdRef.current;
      const track = MAULID_AUDIO_TRACKS[targetId];
      const maxDur = loadedTrackRef.current === targetId ? duration : track.fallbackDuration;
      const clamped = Math.max(0, Math.min(maxDur, seconds));

      const el = ensureAudioElement();
      if (!el) return;

      if (loadedTrackRef.current !== targetId) {
        assignTrackSourceSync(el, targetId);
        setCurrentTime(clamped);
        pendingSeekRef.current = clamped;
        return;
      }

      setCurrentTime(clamped);
      if (el.readyState >= 1) {
        try {
          el.currentTime = clamped;
        } catch {
          pendingSeekRef.current = clamped;
        }
      } else {
        pendingSeekRef.current = clamped;
      }
    },
    [assignTrackSourceSync, duration, ensureAudioElement]
  );

  const skip = useCallback(
    (deltaSeconds: number) => {
      const target = (audioRef.current?.currentTime ?? currentTime) + deltaSeconds;
      seek(target, activeTrackIdRef.current);
    },
    [currentTime, seek]
  );

  const setPlaybackRate = useCallback((rate: number) => {
    setPlaybackRateState(rate);
    playbackRateRef.current = rate;
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, []);

  const registerInlinePlayer = useCallback((trackId: MaulidTrackId) => {
    setInlineCounts((prev) => ({
      ...prev,
      [trackId]: prev[trackId] + 1,
    }));
    return () => {
      setInlineCounts((prev) => ({
        ...prev,
        [trackId]: Math.max(0, prev[trackId] - 1),
      }));
    };
  }, []);

  const downloadForOffline = useCallback(
    async (trackId: MaulidTrackId) => {
      const track = MAULID_AUDIO_TRACKS[trackId];
      if (downloadControllersRef.current[trackId]) return;

      const controller = new AbortController();
      downloadControllersRef.current[trackId] = controller;

      setOfflineStates((prev) => ({
        ...prev,
        [trackId]: {
          ...prev[trackId],
          isDownloading: true,
          error: null,
          progress: { loadedBytes: 0, totalBytes: track.sizeBytes, percent: 0 },
        },
      }));

      try {
        await downloadAudioForOffline(
          track.src,
          track.sizeBytes,
          (progress) => {
            setOfflineStates((prev) => ({
              ...prev,
              [trackId]: {
                ...prev[trackId],
                progress,
              },
            }));
          },
          controller.signal
        );

        await prepareCachedBlobIfNeeded(trackId);
        // Clear any prior online playback error and switch paused element to use the fresh offline copy
        if (
          loadedTrackRef.current === trackId &&
          !loadedIsBlobRef.current &&
          audioRef.current &&
          audioRef.current.paused &&
          blobUrlCacheRef.current[trackId]
        ) {
          audioRef.current.src = blobUrlCacheRef.current[trackId]!;
          loadedIsBlobRef.current = true;
        }
        if (activeTrackIdRef.current === trackId) {
          setError(null);
        }

        setOfflineStates((prev) => ({
          ...prev,
          [trackId]: {
            isCached: true,
            isChecking: false,
            isDownloading: false,
            progress: null,
            error: null,
          },
        }));
      } catch (err) {
        const isAbort = err instanceof Error && err.name === 'AbortError';
        const isQuota =
          err instanceof Error &&
          (err.name === 'QuotaExceededError' || err.message.toLowerCase().includes('quota'));
        setOfflineStates((prev) => ({
          ...prev,
          [trackId]: {
            ...prev[trackId],
            isDownloading: false,
            progress: null,
            error: isAbort
              ? null
              : isQuota
              ? 'Ruang penyimpanan browser tidak cukup. Hapus cache lama lalu coba lagi.'
              : err instanceof Error
              ? err.message
              : 'Gagal menyimpan audio offline.',
          },
        }));
      } finally {
        delete downloadControllersRef.current[trackId];
      }
    },
    [prepareCachedBlobIfNeeded]
  );

  const cancelDownload = useCallback((trackId: MaulidTrackId) => {
    const controller = downloadControllersRef.current[trackId];
    if (controller) {
      controller.abort();
      delete downloadControllersRef.current[trackId];
    }
  }, []);

  const deleteOfflineCache = useCallback(
    async (trackId: MaulidTrackId) => {
      const track = MAULID_AUDIO_TRACKS[trackId];
      await removeOfflineAudio(track.src);

      if (loadedTrackRef.current === trackId && loadedIsBlobRef.current && audioRef.current) {
        const wasTime = audioRef.current.currentTime || 0;
        const wasPlaying = !audioRef.current.paused;
        revokeBlobUrlForTrack(trackId);
        audioRef.current.src = track.src;
        pendingSeekRef.current = wasTime;
        if (wasPlaying) {
          audioRef.current.play().catch(() => {});
        }
      } else {
        revokeBlobUrlForTrack(trackId);
      }

      setOfflineStates((prev) => ({
        ...prev,
        [trackId]: {
          isCached: false,
          isChecking: false,
          isDownloading: false,
          progress: null,
          error: null,
        },
      }));
    },
    [revokeBlobUrlForTrack]
  );

  const activeTrack = MAULID_AUDIO_TRACKS[activeTrackId];
  const activeChapter = activeTrack.getChapterAtTime(currentTime);
  const isFloatingVisible = hasStarted && inlineCounts[activeTrackId] === 0;

  return (
    <MaulidAudioContext.Provider
      value={{
        activeTrackId,
        activeTrack,
        isPlaying,
        isLoading,
        hasStarted,
        currentTime,
        duration,
        playbackRate,
        error,
        activeChapter,
        isFloatingVisible,
        isOnline,
        offlineStates,
        togglePlay,
        playAt,
        pause,
        stop,
        seek,
        skip,
        setPlaybackRate,
        registerInlinePlayer,
        downloadForOffline,
        cancelDownload,
        deleteOfflineCache,
        refreshOfflineStatus,
        setError,
      }}
    >
      {children}
    </MaulidAudioContext.Provider>
  );
};

export const useMaulidAudio = () => {
  const ctx = useContext(MaulidAudioContext);
  if (!ctx) {
    throw new Error('useMaulidAudio must be used within a MaulidAudioProvider');
  }
  return ctx;
};
