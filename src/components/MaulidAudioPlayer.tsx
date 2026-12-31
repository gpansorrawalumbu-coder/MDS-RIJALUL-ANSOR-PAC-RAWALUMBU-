import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  ListMusic,
  ChevronDown,
  ChevronUp,
  Loader2,
  Volume2,
  AlertCircle,
  X,
  Sparkles,
  BookOpen,
  Download,
  CheckCircle2,
  Trash2,
  WifiOff,
  Compass,
} from 'lucide-react';
import { useMaulidAudio } from '../context/MaulidAudioContext';
import {
  MAULID_AUDIO_TRACKS,
  MaulidTrackId,
  MaulidAudioChapter,
  formatAudioTime,
} from '../data/maulidAudioTracks';
import { formatBytesMb } from '../utils/offlineAudioCache';

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

interface MaulidAudioPlayerProps {
  trackId: MaulidTrackId;
  variant?: 'card' | 'compact' | 'strip';
  targetChapter?: MaulidAudioChapter;
  isExactChapterMatch?: boolean;
  theme?: 'light' | 'sepia' | 'night';
  onJumpToChapter?: (chapter: MaulidAudioChapter) => void;
  onCloseStrip?: () => void;
  defaultExpanded?: boolean;
  autoFollow?: boolean;
  onToggleAutoFollow?: () => void;
}

export const MaulidAudioPlayer: React.FC<MaulidAudioPlayerProps> = ({
  trackId,
  variant = 'card',
  targetChapter,
  isExactChapterMatch = true,
  theme = 'light',
  onJumpToChapter,
  onCloseStrip,
  defaultExpanded = false,
  autoFollow,
  onToggleAutoFollow,
}) => {
  const {
    activeTrackId,
    isPlaying: globalIsPlaying,
    isLoading: globalIsLoading,
    hasStarted: globalHasStarted,
    currentTime: globalCurrentTime,
    duration: globalDuration,
    playbackRate,
    error: globalError,
    activeChapter: globalActiveChapter,
    isOnline,
    offlineStates,
    togglePlay,
    playAt,
    seek,
    skip,
    setPlaybackRate,
    registerInlinePlayer,
    downloadForOffline,
    cancelDownload,
    deleteOfflineCache,
  } = useMaulidAudio();

  const track = MAULID_AUDIO_TRACKS[trackId];
  const isCurrentTrack = activeTrackId === trackId;
  const isPlaying = isCurrentTrack && globalIsPlaying;
  const isLoading = isCurrentTrack && globalIsLoading;
  const hasStarted = isCurrentTrack && globalHasStarted;
  const currentTime = isCurrentTrack ? globalCurrentTime : 0;
  const duration = isCurrentTrack ? globalDuration : track.fallbackDuration;
  const activeChapter = isCurrentTrack ? globalActiveChapter : track.chapters[0];
  const error = isCurrentTrack ? globalError : null;
  const offline = offlineStates[trackId];

  const [showChapters, setShowChapters] = useState(defaultExpanded);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [scrubValue, setScrubValue] = useState(0);

  // Tell context an inline player for this track is visible so floating bar hides itself
  useEffect(() => {
    return registerInlinePlayer(trackId);
  }, [registerInlinePlayer, trackId]);

  const displayTime = isScrubbing ? scrubValue : currentTime;
  const safeDuration = duration > 0 ? duration : 1;

  const cycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setPlaybackRate(next);
  };

  const handleScrubStart = () => {
    setIsScrubbing(true);
    setScrubValue(currentTime);
  };

  const handleScrubChange = (val: number) => {
    setScrubValue(val);
    if (!isScrubbing) {
      seek(val, trackId);
    }
  };

  const handleScrubEnd = (val: number) => {
    setIsScrubbing(false);
    seek(val, trackId);
  };

  const handleChapterClick = (ch: MaulidAudioChapter) => {
    playAt(ch.startSec, trackId);
    if (onJumpToChapter) {
      onJumpToChapter(ch);
    }
  };

  const hasSyncedJumpDiff =
    hasStarted &&
    targetChapter &&
    activeChapter.id !== targetChapter.id &&
    Boolean(onJumpToChapter);

  // ========================================================
  // VARIANT: STRIP (inside Mushaf Reader sticky header)
  // ========================================================
  if (variant === 'strip') {
    const isNight = theme === 'night';
    const isSepia = theme === 'sepia';
    return (
      <div
        className={`border-b px-3 py-2 text-xs transition-colors ${
          isNight
            ? 'bg-[#0b2317] border-emerald-900/70 text-emerald-50'
            : isSepia
            ? 'bg-[#e6dac1] border-[#d2c1a0] text-[#231d14]'
            : 'bg-[#094727] border-emerald-800/60 text-white'
        }`}
      >
        <div className="max-w-3xl mx-auto space-y-1.5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => togglePlay(trackId)}
              className="w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-300 text-[#06381e] flex items-center justify-center shrink-0 shadow-sm active:scale-95 transition-all cursor-pointer"
              aria-label={isPlaying ? 'Jeda Audio Asli' : 'Putar Audio Asli'}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-bold text-[11px] truncate">
                    {activeChapter.shortLabel}
                  </span>
                  {offline.isCached && (
                    <CheckCircle2
                      className={`w-3 h-3 shrink-0 ${isSepia ? 'text-emerald-700' : 'text-emerald-300'}`}
                      aria-label="Tersedia offline"
                    />
                  )}
                </div>
                <span className="text-[10px] font-mono opacity-85 shrink-0">
                  {formatAudioTime(displayTime)} / {formatAudioTime(duration)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={safeDuration}
                step={1}
                value={Math.min(displayTime, safeDuration)}
                onMouseDown={handleScrubStart}
                onTouchStart={handleScrubStart}
                onChange={(e) => handleScrubChange(Number(e.target.value))}
                onMouseUp={(e) => handleScrubEnd(Number((e.target as HTMLInputElement).value))}
                onTouchEnd={(e) => handleScrubEnd(Number((e.target as HTMLInputElement).value))}
                aria-label={`Geser posisi audio ${track.shortTitle}`}
                className="w-full h-1.5 accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-0.5 shrink-0">
              {targetChapter && activeChapter.id !== targetChapter.id && (
                <button
                  onClick={() => playAt(targetChapter.startSec, trackId)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer active:scale-95 transition-all ${
                    isSepia
                      ? 'bg-[#06381e] text-amber-200'
                      : 'bg-white/15 hover:bg-white/25 text-amber-200'
                  }`}
                  title={`Putar bagian halaman ini (${targetChapter.timeLabel})`}
                >
                  {targetChapter.timeLabel}
                </button>
              )}
              <button
                onClick={cycleSpeed}
                className={`px-1.5 py-1 rounded-lg text-[10px] font-mono font-bold cursor-pointer ${
                  isSepia ? 'bg-black/10 text-[#06381e]' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title="Kecepatan putar"
              >
                {playbackRate}x
              </button>
              <button
                onClick={() => setShowChapters((v) => !v)}
                className={`p-1.5 rounded-lg cursor-pointer ${
                  isSepia ? 'hover:bg-black/10 text-[#06381e]' : 'hover:bg-white/15 text-amber-200'
                }`}
                title="Daftar Bagian Audio"
                aria-label="Daftar Bagian Audio"
              >
                <ListMusic className="w-4 h-4" />
              </button>
              {onCloseStrip && (
                <button
                  onClick={onCloseStrip}
                  className={`p-1 rounded-lg cursor-pointer ${
                    isSepia ? 'hover:bg-black/10 text-[#5c4f39]' : 'hover:bg-white/15 text-emerald-100'
                  }`}
                  aria-label="Sembunyikan bar audio"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Sync controls row inside strip */}
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {onToggleAutoFollow && (
                <button
                  onClick={onToggleAutoFollow}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold border cursor-pointer transition-colors ${
                    autoFollow
                      ? 'bg-amber-400 text-[#06381e] border-amber-300'
                      : isSepia
                      ? 'bg-white/60 text-[#4d402c] border-[#c8b695]'
                      : 'bg-white/10 text-emerald-100 border-white/20'
                  }`}
                >
                  <Compass className="w-3 h-3" />
                  <span>{autoFollow ? 'Ikuti Teks: Aktif' : 'Ikuti Teks'}</span>
                </button>
              )}
              {hasSyncedJumpDiff && activeChapter.manuscriptPage && onJumpToChapter && (
                <button
                  onClick={() => onJumpToChapter(activeChapter)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/45 text-emerald-100 text-[9.5px] font-bold cursor-pointer hover:bg-emerald-400/30"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>Ke Hlm. {activeChapter.manuscriptPage}</span>
                </button>
              )}
            </div>

            {!offline.isCached && !offline.isDownloading && !offline.isChecking && (
              <button
                onClick={() => downloadForOffline(trackId)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold cursor-pointer ${
                  isSepia
                    ? 'bg-[#06381e] text-amber-200'
                    : 'bg-white/15 hover:bg-white/25 text-amber-200'
                }`}
              >
                <Download className="w-3 h-3" />
                <span>Simpan Offline</span>
              </button>
            )}
            {offline.isDownloading && offline.progress && (
              <span className="text-[9.5px] font-mono opacity-90">
                Mengunduh {offline.progress.percent}%...
              </span>
            )}
            {offline.isCached && (
              <span
                className={`inline-flex items-center gap-1 text-[9.5px] font-bold ${
                  isSepia ? 'text-emerald-800' : 'text-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>Siap Offline</span>
              </span>
            )}
          </div>

          {error && (
            <p className="text-[10px] text-amber-300 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{error}</span>
            </p>
          )}

          {showChapters && (
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-1 pb-0.5">
              {track.chapters.map((ch) => {
                const isActive = activeChapter.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    onClick={() => handleChapterClick(ch)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1 border cursor-pointer transition-all ${
                      isActive
                        ? 'bg-amber-400 text-[#06381e] border-amber-300 font-bold'
                        : isSepia
                        ? 'bg-white/70 text-[#2f2618] border-[#c8b695]'
                        : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                    }`}
                  >
                    <span className="font-mono opacity-85">{ch.timeLabel}</span>
                    <span>{ch.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ========================================================
  // VARIANT: COMPACT (inside Digital Chapter Reader View)
  // ========================================================
  if (variant === 'compact') {
    const isTargetActive = targetChapter ? activeChapter.id === targetChapter.id : false;

    return (
      <div className="rounded-xl bg-[#06381e] text-white p-3 space-y-2 border border-amber-400/30 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[9.5px] font-bold shrink-0">
              <Volume2 className="w-3 h-3" />
              <span>Rekaman Asli</span>
            </span>
            {offline.isCached ? (
              <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold text-emerald-300 shrink-0">
                <CheckCircle2 className="w-3 h-3" />
                <span className="hidden sm:inline">Offline</span>
              </span>
            ) : !isOnline ? (
              <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold text-rose-300 shrink-0">
                <WifiOff className="w-3 h-3" />
              </span>
            ) : null}
            <span className="text-[11px] font-semibold text-emerald-50 truncate">
              {hasStarted ? activeChapter.shortLabel : targetChapter?.shortLabel || track.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {targetChapter && isExactChapterMatch && (!hasStarted || !isTargetActive) && (
              <button
                onClick={() => playAt(targetChapter.startSec, trackId)}
                className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#06381e] text-[10.5px] font-extrabold flex items-center gap-1 active:scale-95 transition-all cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Mulai {targetChapter.timeLabel}</span>
              </button>
            )}
            <button
              onClick={cycleSpeed}
              className="px-1.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-mono font-bold text-amber-200 cursor-pointer"
              title="Ubah kecepatan putar"
            >
              {playbackRate}x
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              hasStarted
                ? togglePlay(trackId)
                : targetChapter && isExactChapterMatch
                ? playAt(targetChapter.startSec, trackId)
                : togglePlay(trackId)
            }
            className="w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-300 text-[#06381e] flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer shadow-sm"
            aria-label={isPlaying ? 'Jeda' : 'Putar'}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={() => skip(-15)}
            disabled={!isCurrentTrack}
            className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-100 cursor-pointer shrink-0 disabled:opacity-40"
            title="Mundur 15 detik"
            aria-label="Mundur 15 detik"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="flex-1 min-w-0">
            <input
              type="range"
              min={0}
              max={safeDuration}
              step={1}
              value={Math.min(displayTime, safeDuration)}
              onMouseDown={handleScrubStart}
              onTouchStart={handleScrubStart}
              onChange={(e) => handleScrubChange(Number(e.target.value))}
              onMouseUp={(e) => handleScrubEnd(Number((e.target as HTMLInputElement).value))}
              onTouchEnd={(e) => handleScrubEnd(Number((e.target as HTMLInputElement).value))}
              aria-label={`Posisi audio ${track.shortTitle}`}
              className="w-full h-1.5 accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] font-mono text-emerald-200/85 mt-0.5">
              <span>{formatAudioTime(displayTime)}</span>
              <span>{formatAudioTime(duration)}</span>
            </div>
          </div>

          <button
            onClick={() => skip(15)}
            disabled={!isCurrentTrack}
            className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-100 cursor-pointer shrink-0 disabled:opacity-40"
            title="Maju 15 detik"
            aria-label="Maju 15 detik"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Text Sync & Offline mini row */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {onToggleAutoFollow && (
              <button
                onClick={onToggleAutoFollow}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold border cursor-pointer transition-colors ${
                  autoFollow
                    ? 'bg-amber-400 text-[#06381e] border-amber-300'
                    : 'bg-white/10 text-emerald-100 border-white/20 hover:bg-white/15'
                }`}
              >
                <Compass className="w-3 h-3" />
                <span>{autoFollow ? 'Auto Ikuti Teks' : 'Ikuti Teks'}</span>
              </button>
            )}
            {hasSyncedJumpDiff && activeChapter.digitalChapterId && onJumpToChapter && (
              <button
                onClick={() => onJumpToChapter(activeChapter)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/45 text-emerald-100 text-[9.5px] font-bold cursor-pointer hover:bg-emerald-400/30"
              >
                <BookOpen className="w-3 h-3" />
                <span>Buka: {activeChapter.shortLabel}</span>
              </button>
            )}
          </div>

          {!offline.isCached && !offline.isDownloading && !offline.isChecking && (
            <button
              onClick={() => downloadForOffline(trackId)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-amber-200 text-[9.5px] font-bold cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>Simpan Offline</span>
            </button>
          )}
          {offline.isDownloading && offline.progress && (
            <span className="text-[9.5px] font-mono text-amber-200">
              Simpan {offline.progress.percent}%...
            </span>
          )}
        </div>

        {!isExactChapterMatch && track.majelisNote && (
          <p className="text-[10px] text-emerald-100/80 bg-white/10 rounded-lg px-2.5 py-1.5 leading-snug">
            {track.majelisNote}
          </p>
        )}

        {error && (
          <p className="text-[10.5px] text-amber-200 bg-amber-950/60 border border-amber-500/40 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{error}</span>
          </p>
        )}
      </div>
    );
  }

  // ========================================================
  // VARIANT: CARD (full player on List & Cover screens)
  // ========================================================
  const qiyamChapter = track.chapters.find((c) => c.isMahallulQiyam);
  const doaChapter = track.chapters.find((c) => c.isDoa);

  return (
    <section
      aria-label={`Pemutar Audio Rekaman Asli ${track.shortTitle}`}
      className="rounded-3xl bg-gradient-to-br from-[#06381e] via-[#0a4c2a] to-[#00574b] text-white border border-amber-400/35 shadow-lg overflow-hidden"
    >
      <div className="p-4 sm:p-5 space-y-3.5">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400 text-[#06381e] text-[10px] font-extrabold">
                <Volume2 className="w-3 h-3" />
                <span>Audio Asli</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-100/85 bg-white/10 px-2 py-0.5 rounded-full">
                {track.fileLabel}
              </span>
              {offline.isCached ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-200 bg-emerald-500/25 border border-emerald-400/40 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Tersedia Offline</span>
                </span>
              ) : !isOnline ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-200 bg-rose-500/25 border border-rose-400/40 px-2 py-0.5 rounded-full">
                  <WifiOff className="w-3 h-3" />
                  <span>Offline</span>
                </span>
              ) : null}
            </div>
            <h3 className="text-sm sm:text-[15px] font-extrabold leading-snug text-white">
              {hasStarted ? activeChapter.label : track.title}
            </h3>
            {hasStarted && activeChapter.arabicHint && (
              <p dir="rtl" className="font-arabic text-base text-amber-200/95 truncate leading-relaxed text-left">
                {activeChapter.arabicHint}
              </p>
            )}
          </div>

          <button
            onClick={cycleSpeed}
            className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-mono font-bold text-amber-200 shrink-0 active:scale-95 transition-all cursor-pointer"
            title="Kecepatan putar audio"
          >
            {playbackRate}x
          </button>
        </div>

        {/* Seek Bar */}
        <div className="space-y-1">
          <input
            type="range"
            min={0}
            max={safeDuration}
            step={1}
            value={Math.min(displayTime, safeDuration)}
            onMouseDown={handleScrubStart}
            onTouchStart={handleScrubStart}
            onChange={(e) => handleScrubChange(Number(e.target.value))}
            onMouseUp={(e) => handleScrubEnd(Number((e.target as HTMLInputElement).value))}
            onTouchEnd={(e) => handleScrubEnd(Number((e.target as HTMLInputElement).value))}
            aria-label={`Geser waktu rekaman ${track.shortTitle}`}
            className="w-full h-2 accent-amber-400 cursor-pointer"
          />
          <div className="flex items-center justify-between text-[11px] font-mono text-emerald-100/90">
            <span>{formatAudioTime(displayTime)}</span>
            <span className="text-[10px] font-sans text-emerald-200/80">
              {isLoading
                ? 'Memuat audio...'
                : isPlaying
                ? 'Sedang diputar'
                : hasStarted
                ? 'Dijeda'
                : offline.isCached
                ? 'Siap diputar offline'
                : 'Siap diputar'}
            </span>
            <span>{formatAudioTime(duration)}</span>
          </div>
        </div>

        {/* Main Playback Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => skip(-15)}
              disabled={!isCurrentTrack}
              className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold flex items-center gap-1 active:scale-95 transition-all cursor-pointer disabled:opacity-45"
              title="Mundur 15 detik"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="font-mono text-[11px]">-15s</span>
            </button>

            <button
              onClick={() => togglePlay(trackId)}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#06381e] font-extrabold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
              <span>{isPlaying ? 'Jeda' : hasStarted ? 'Lanjutkan' : 'Putar Rekaman'}</span>
            </button>

            <button
              onClick={() => skip(15)}
              disabled={!isCurrentTrack}
              className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold flex items-center gap-1 active:scale-95 transition-all cursor-pointer disabled:opacity-45"
              title="Maju 15 detik"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span className="font-mono text-[11px]">+15s</span>
            </button>
          </div>

          <button
            onClick={() => setShowChapters((v) => !v)}
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-bold flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
          >
            <ListMusic className="w-3.5 h-3.5 text-amber-300" />
            <span>Daftar Bagian ({track.chapters.length})</span>
            {showChapters ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Offline Save & Status Bar */}
        <div className="rounded-2xl bg-black/20 border border-white/15 p-3 space-y-2">
          {offline.isDownloading && offline.progress ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-amber-200 flex items-center gap-1.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Menyimpan audio untuk offline...</span>
                </span>
                <button
                  onClick={() => cancelDownload(trackId)}
                  className="text-[10.5px] font-bold text-rose-200 hover:text-white cursor-pointer"
                >
                  Batal
                </button>
              </div>
              <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-150"
                  style={{ width: `${offline.progress.percent}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-emerald-100/85">
                <span>
                  {formatBytesMb(offline.progress.loadedBytes)} /{' '}
                  {formatBytesMb(offline.progress.totalBytes)}
                </span>
                <span>{offline.progress.percent}%</span>
              </div>
            </div>
          ) : offline.isCached ? (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-emerald-100 truncate">
                    Tersimpan di perangkat (Bisa diputar offline)
                  </p>
                  <p className="text-[10px] text-emerald-200/75 truncate">
                    Putar tanpa kuota internet kapan saja
                  </p>
                </div>
              </div>
              <button
                onClick={() => deleteOfflineCache(trackId)}
                className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-rose-500/30 border border-white/15 text-[10.5px] font-bold text-rose-200 flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
                title="Hapus file offline dari perangkat"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-white">
                  Simpan untuk Mode Offline
                </p>
                <p className="text-[10px] text-emerald-100/75">
                  Unduh sekali ({track.fileLabel.split('•')[0].trim()}) agar bisa diputar tanpa sinyal
                </p>
              </div>
              <button
                onClick={() => downloadForOffline(trackId)}
                disabled={offline.isChecking || !isOnline}
                className="px-3 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:bg-white/15 disabled:text-white/50 text-[#06381e] text-[11px] font-extrabold flex items-center gap-1.5 shrink-0 cursor-pointer transition-all active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Simpan Offline</span>
              </button>
            </div>
          )}

          {offline.error && (
            <p className="text-[10.5px] text-amber-200 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{offline.error}</span>
            </p>
          )}
        </div>

        {/* Quick Jump Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {qiyamChapter && (
            <button
              onClick={() => handleChapterClick(qiyamChapter)}
              className="px-2.5 py-1 rounded-full bg-amber-300/20 hover:bg-amber-300/30 border border-amber-300/45 text-amber-200 text-[10.5px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>Mahallul Qiyam ({qiyamChapter.timeLabel})</span>
            </button>
          )}
          {doaChapter && (
            <button
              onClick={() => handleChapterClick(doaChapter)}
              className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-emerald-50 text-[10.5px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <BookOpen className="w-3 h-3" />
              <span>Doa Penutup ({doaChapter.timeLabel})</span>
            </button>
          )}
          {hasStarted && onJumpToChapter && (
            <button
              onClick={() => onJumpToChapter(activeChapter)}
              className="px-2.5 py-1 rounded-full bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-300/45 text-emerald-100 text-[10.5px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Compass className="w-3 h-3" />
              <span>Buka Teks Aktif</span>
            </button>
          )}
        </div>

        {track.majelisNote && (
          <p className="text-[10.5px] text-emerald-100/75 leading-relaxed">
            {track.majelisNote}
          </p>
        )}

        {error && (
          <div className="p-2.5 rounded-xl bg-amber-950/75 border border-amber-500/45 text-[11px] text-amber-100 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Collapsible Chapter Jump List */}
      {showChapters && (
        <div className="bg-black/25 border-t border-white/15 px-3 sm:px-4 py-3 space-y-2">
          <p className="text-[10.5px] font-semibold text-emerald-100/85">
            Pilih bagian untuk langsung melompat ke menit tersebut{onJumpToChapter ? ' dan membuka teksnya' : ''}:
          </p>
          <div className="max-h-60 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {track.chapters.map((ch) => {
              const isActive = activeChapter.id === ch.id && hasStarted;
              return (
                <button
                  key={ch.id}
                  onClick={() => handleChapterClick(ch)}
                  className={`text-left px-3 py-2 rounded-xl border text-[11px] flex items-center gap-2 transition-all cursor-pointer active:scale-[0.99] ${
                    isActive
                      ? 'bg-amber-400 text-[#06381e] border-amber-300 font-extrabold shadow-xs'
                      : ch.isMahallulQiyam
                      ? 'bg-amber-400/15 hover:bg-amber-400/25 border-amber-300/45 text-amber-100 font-bold'
                      : 'bg-white/10 hover:bg-white/20 border-white/10 text-emerald-50 font-medium'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                      isActive ? 'bg-[#06381e] text-amber-300' : 'bg-black/30 text-amber-200'
                    }`}
                  >
                    {ch.timeLabel}
                  </span>
                  <span className="truncate flex-1">{ch.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

// ========================================================
// FLOATING MINI-PLAYER (shown outside the active track's inline players)
// ========================================================
export const MaulidFloatingPlayer: React.FC<{ isFullScreen?: boolean }> = ({
  isFullScreen = false,
}) => {
  const {
    activeTrack,
    activeTrackId,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    playbackRate,
    activeChapter,
    isFloatingVisible,
    offlineStates,
    togglePlay,
    skip,
    seek,
    stop,
    playAt,
    setPlaybackRate,
  } = useMaulidAudio();

  const [expanded, setExpanded] = useState(false);

  if (!isFloatingVisible) return null;

  const safeDuration = duration > 0 ? duration : 1;
  const offline = offlineStates[activeTrackId];

  const cycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate);
    setPlaybackRate(SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length]);
  };

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 w-full max-w-2xl px-3 z-45 transition-all duration-300 pointer-events-auto ${
        isFullScreen
          ? 'bottom-[max(1.85rem,calc(1.55rem+env(safe-area-inset-bottom)))]'
          : 'bottom-[calc(5.6rem+env(safe-area-inset-bottom))]'
      }`}
    >
      <div className="bg-[#052916]/95 backdrop-blur-md border border-amber-400/50 rounded-2xl shadow-2xl text-white p-3 space-y-2">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => togglePlay(activeTrackId)}
            className="w-9 h-9 rounded-full bg-amber-400 hover:bg-amber-300 text-[#06381e] flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-all cursor-pointer"
            aria-label={isPlaying ? 'Jeda Audio Maulid' : 'Putar Audio Maulid'}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-400 text-[#06381e]">
                {activeTrack.shortTitle}
              </span>
              {offline.isCached && (
                <CheckCircle2 className="w-3 h-3 text-emerald-300 shrink-0" />
              )}
              <span className="text-[10px] font-mono text-emerald-200/90">
                {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
              </span>
            </div>
            <p className="text-xs font-bold text-white truncate mt-0.5">
              {activeChapter.label}
            </p>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              onClick={() => skip(-15)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-200 cursor-pointer"
              title="Mundur 15 detik"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => skip(15)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-200 cursor-pointer"
              title="Maju 15 detik"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setExpanded((v) => !v)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-amber-200 cursor-pointer"
              title="Tampilkan daftar bagian"
            >
              {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
            <button
              onClick={stop}
              className="p-1.5 rounded-lg hover:bg-red-500/20 text-rose-300 cursor-pointer"
              title="Tutup pemutar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={safeDuration}
          step={1}
          value={Math.min(currentTime, safeDuration)}
          onChange={(e) => seek(Number(e.target.value), activeTrackId)}
          aria-label={`Geser audio ${activeTrack.shortTitle}`}
          className="w-full h-1.5 accent-amber-400 cursor-pointer"
        />

        {expanded && (
          <div className="pt-1 border-t border-emerald-700/50 space-y-2">
            <div className="flex items-center justify-between text-[10.5px] text-emerald-200">
              <span>Lompat ke Bagian:</span>
              <button
                onClick={cycleSpeed}
                className="px-2 py-0.5 rounded bg-white/10 font-mono font-bold text-amber-200 cursor-pointer"
              >
                Kecepatan {playbackRate}x
              </button>
            </div>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {activeTrack.chapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => playAt(ch.startSec, activeTrackId)}
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-semibold border cursor-pointer ${
                    activeChapter.id === ch.id
                      ? 'bg-amber-400 text-[#06381e] border-amber-300 font-bold'
                      : 'bg-white/10 text-emerald-50 border-white/15'
                  }`}
                >
                  {ch.timeLabel} • {ch.shortLabel}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
