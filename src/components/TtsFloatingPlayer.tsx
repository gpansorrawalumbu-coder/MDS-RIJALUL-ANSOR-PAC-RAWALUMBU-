import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  X,
  Gauge,
  Languages,
  ChevronUp,
  ChevronDown,
  Info,
  RotateCcw,
  Sparkles,
  AlertCircle,
  Loader2,
  UserCheck,
  Wifi,
  Smartphone,
} from 'lucide-react';
import {
  useTextToSpeech,
  TtsMode,
  TtsVoicePersona,
  TtsEngineMode,
} from '../context/TextToSpeechContext';

interface TtsFloatingPlayerProps {
  isFullScreen?: boolean;
}

const VOICE_OPTIONS: { id: TtsVoicePersona; label: string; desc: string }[] = [
  { id: 'Charon', label: 'Tenang', desc: 'Bariton hangat' },
  { id: 'Fenrir', label: 'Mantap', desc: 'Tegas & jelas' },
  { id: 'Puck', label: 'Ramah', desc: 'Ringan & lembut' },
];

export const TtsFloatingPlayer: React.FC<TtsFloatingPlayerProps> = ({ isFullScreen = false }) => {
  const {
    isSupported,
    isPlaying,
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
    pause,
    resume,
    stop,
    nextTrack,
    prevTrack,
    setMode,
    setRate,
    setVoicePersona,
    setEngineMode,
    showTtsBar,
    setShowTtsBar,
    dismissFallbackNotice,
  } = useTextToSpeech();

  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [showVoiceTip, setShowVoiceTip] = useState<boolean>(false);

  if (!isSupported || !showTtsBar || !currentTrack) {
    return null;
  }

  const selectMode = (newMode: TtsMode) => {
    setMode(newMode);
    playTrack(currentTrack, playlist, newMode);
  };

  const selectVoice = (voice: TtsVoicePersona) => {
    setVoicePersona(voice);
    if (engineMode !== 'hd') {
      setEngineMode('hd');
    }
    // Replay current track with the chosen voice
    setTimeout(() => {
      playTrack(currentTrack, playlist, mode);
    }, 20);
  };

  const selectEngine = (nextEngine: TtsEngineMode) => {
    setEngineMode(nextEngine);
    setTimeout(() => {
      playTrack(currentTrack, playlist, mode);
    }, 20);
  };

  const getModeLabel = (m: TtsMode) => {
    switch (m) {
      case 'arabic':
        return 'Arab';
      case 'latin':
        return 'Latin';
      case 'translation':
        return 'Arti';
      case 'arabic_and_translation':
        return 'Arab+Arti';
      default:
        return 'Arab';
    }
  };

  const restartCurrentTrack = () => {
    playTrack(currentTrack, playlist, mode);
  };

  const activeBadge = isUsingFallback
    ? 'TTS Latin'
    : activeEngine === 'hd'
    ? `Pria HD • ${getModeLabel(mode)}`
    : `TTS HP • ${getModeLabel(mode)}`;

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 w-full max-w-2xl px-3 z-45 transition-all duration-300 pointer-events-auto ${
        isFullScreen
          ? 'bottom-[max(1.85rem,calc(1.55rem+env(safe-area-inset-bottom)))]'
          : 'bottom-[calc(5.6rem+env(safe-area-inset-bottom))]'
      }`}
    >
      <div className="bg-[#052916]/95 backdrop-blur-md border border-emerald-500/50 rounded-2xl shadow-2xl text-white p-3 overflow-hidden transition-all duration-200">
        {/* Fallback Notice Banner */}
        {fallbackNotice && (
          <div className="mb-2 p-1.5 px-2.5 rounded-lg bg-amber-950/80 border border-amber-500/40 text-[11px] text-amber-200 flex items-center justify-between gap-1.5 animate-fadeIn">
            <div className="flex items-center gap-1.5 min-w-0">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{fallbackNotice}</span>
            </div>
            <button
              onClick={dismissFallbackNotice}
              className="text-amber-400 hover:text-white text-[10px] shrink-0 font-bold px-1"
              title="Tutup pesan"
            >
              ✕
            </button>
          </div>
        )}

        {/* Top Mini Bar / Track Info */}
        <div className="flex items-center justify-between gap-2">
          {/* Audio Visualizer & Title */}
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-full bg-emerald-700/60 border border-emerald-400/50 flex items-center justify-center shrink-0 shadow-inner">
              {isLoadingAudio ? (
                <Loader2 className="w-4 h-4 text-amber-300 animate-spin" />
              ) : isPlaying ? (
                <div className="flex items-center gap-0.5 h-3">
                  <span className="w-0.5 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s] h-3" />
                  <span className="w-0.5 bg-amber-300 rounded-full animate-bounce [animation-delay:-0.15s] h-4" />
                  <span className="w-0.5 bg-amber-400 rounded-full animate-bounce h-2" />
                </div>
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-300" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded border ${
                    activeEngine === 'hd' && !isUsingFallback
                      ? 'text-emerald-950 bg-amber-400 border-amber-300'
                      : 'text-amber-300 bg-amber-950/70 border-amber-600/40'
                  }`}
                >
                  {activeBadge}
                </span>
                {isLoadingAudio && (
                  <span className="text-[9px] text-emerald-200/90 animate-pulse">
                    Menyiapkan suara...
                  </span>
                )}
                {playlist.length > 1 && (
                  <span className="text-[10px] font-mono text-emerald-300/90">
                    {currentIndex + 1}/{playlist.length}
                  </span>
                )}
              </div>
              <h4 className="text-xs font-bold text-white truncate leading-tight mt-0.5">
                {currentTrack.title}
              </h4>
              {currentTrack.subtitle && (
                <p className="text-[10px] text-emerald-200/80 truncate">{currentTrack.subtitle}</p>
              )}
            </div>
          </div>

          {/* Quick Play/Pause & Close Controls */}
          <div className="flex items-center gap-1 shrink-0">
            {playlist.length > 1 && (
              <button
                onClick={prevTrack}
                disabled={currentIndex === 0}
                className="p-1.5 rounded-lg hover:bg-white/10 active:bg-white/20 text-emerald-200 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                title="Sebelumnya"
              >
                <SkipBack className="w-4 h-4" />
              </button>
            )}

            {isPlaying ? (
              <button
                onClick={pause}
                className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-400 active:scale-95 text-emerald-950 flex items-center justify-center font-bold shadow-md transition-all ring-2 ring-amber-300/40"
                title="Jeda (Pause)"
              >
                {isLoadingAudio ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Pause className="w-4 h-4 fill-current" />
                )}
              </button>
            ) : (
              <button
                onClick={resume}
                className="w-8 h-8 rounded-full bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white flex items-center justify-center font-bold shadow-md transition-all ring-2 ring-emerald-300/40"
                title="Lanjutkan (Play)"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </button>
            )}

            {playlist.length > 1 && (
              <button
                onClick={nextTrack}
                disabled={currentIndex >= playlist.length - 1}
                className="p-1.5 rounded-lg hover:bg-white/10 active:bg-white/20 text-emerald-200 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                title="Selanjutnya"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-300 transition-colors"
              title={isExpanded ? 'Sembunyikan Pengaturan' : 'Pengaturan Suara'}
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                stop();
                setShowTtsBar(false);
              }}
              className="p-1.5 rounded-lg hover:bg-red-500/20 active:bg-red-500/30 text-rose-300 transition-colors"
              title="Tutup Audio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Expanded Options */}
        {isExpanded && (
          <div className="mt-3 pt-2.5 border-t border-emerald-600/40 flex flex-col gap-2.5 text-xs">
            {/* Mode selection buttons */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] text-emerald-200 flex items-center gap-1 font-medium">
                  <Languages className="w-3.5 h-3.5 text-amber-300" />
                  <span>Mode Bacaan:</span>
                </span>
                <button
                  onClick={restartCurrentTrack}
                  className="text-[10px] text-emerald-300 hover:text-amber-300 flex items-center gap-1 transition-colors"
                  title="Ulangi dari awal"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Ulangi</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: 'arabic', label: 'Arab' },
                    { id: 'latin', label: 'Latin' },
                    { id: 'translation', label: 'Arti' },
                    { id: 'arabic_and_translation', label: 'Arab+Arti' },
                  ] as { id: TtsMode; label: string }[]
                ).map((m) => {
                  const isSelected = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => selectMode(m.id)}
                      className={`py-1 px-1.5 rounded-lg text-[10px] font-bold text-center transition-all ${
                        isSelected
                          ? 'bg-amber-400 text-emerald-950 shadow-sm ring-1 ring-amber-300'
                          : 'bg-emerald-900/60 hover:bg-emerald-800/80 text-emerald-200 border border-emerald-700/50'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Male Voice Persona Selector */}
            <div className="pt-1 border-t border-emerald-800/40">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] text-emerald-200 flex items-center gap-1 font-medium">
                  <UserCheck className="w-3.5 h-3.5 text-amber-300" />
                  <span>Karakter Suara Pria:</span>
                </span>
                <span className="text-[9px] text-emerald-300/80">Fasih Arab &amp; Indonesia</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {VOICE_OPTIONS.map((v) => {
                  const isSelected = voicePersona === v.id && engineMode === 'hd';
                  return (
                    <button
                      key={v.id}
                      onClick={() => selectVoice(v.id)}
                      className={`py-1.5 px-2 rounded-lg text-center transition-all border ${
                        isSelected
                          ? 'bg-emerald-400 text-emerald-950 border-emerald-300 font-bold shadow-sm'
                          : 'bg-emerald-900/60 hover:bg-emerald-800/80 text-emerald-100 border-emerald-700/50'
                      }`}
                    >
                      <div className="text-[10px] font-bold leading-tight">{v.label}</div>
                      <div
                        className={`text-[9px] leading-tight ${
                          isSelected ? 'text-emerald-900' : 'text-emerald-300/80'
                        }`}
                      >
                        {v.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Speed selection */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-emerald-800/40">
              <span className="text-[11px] text-emerald-200 flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5 text-emerald-400" />
                <span>Kecepatan:</span>
              </span>

              <div className="flex items-center gap-1">
                {[
                  { r: 0.75, label: '0.75x' },
                  { r: 0.9, label: 'Tartil' },
                  { r: 1.0, label: '1.0x' },
                  { r: 1.25, label: '1.25x' },
                ].map((speed) => (
                  <button
                    key={speed.r}
                    onClick={() => setRate(speed.r)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-all ${
                      rate === speed.r
                        ? 'bg-emerald-400 text-emerald-950 font-bold'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    {speed.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Engine Toggle (HD Online vs Device Offline) */}
            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-emerald-800/40">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => selectEngine('hd')}
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                    engineMode === 'hd'
                      ? 'bg-amber-400/95 text-emerald-950 border-amber-300'
                      : 'bg-white/5 hover:bg-white/15 text-emerald-200 border-emerald-700/50'
                  }`}
                >
                  <Wifi className="w-3 h-3" />
                  <span>Pria HD</span>
                </button>
                <button
                  onClick={() => selectEngine('device')}
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                    engineMode === 'device'
                      ? 'bg-emerald-400 text-emerald-950 border-emerald-300'
                      : 'bg-white/5 hover:bg-white/15 text-emerald-200 border-emerald-700/50'
                  }`}
                >
                  <Smartphone className="w-3 h-3" />
                  <span>Offline HP</span>
                </button>
              </div>

              <button
                onClick={() => setShowVoiceTip(!showVoiceTip)}
                className="text-amber-300 underline hover:text-amber-200 flex items-center gap-0.5 cursor-pointer font-medium text-[10px]"
              >
                <Info className="w-3 h-3" />
                <span>Tips Offline</span>
              </button>
            </div>

            {showVoiceTip && (
              <div className="p-2.5 rounded-xl bg-emerald-950/95 border border-amber-500/50 text-[10px] text-amber-200 leading-relaxed shadow-lg">
                <p className="font-bold text-amber-300 mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Agar Suara Offline Lebih Nyaman di Android:
                </p>
                <ol className="list-decimal list-inside space-y-0.5 text-amber-100/90">
                  <li>
                    Gunakan mode <b>Pria HD</b> saat terhubung internet untuk pelafalan Arab fasih
                    dan suara pria bariton alami.
                  </li>
                  <li>
                    Untuk mode offline, buka <b>Pengaturan HP</b> &gt; <b>Keluaran TTS</b> &gt;
                    <b>Layanan Suara Google</b> &gt; <b>Pasang data suara</b>.
                  </li>
                  <li>
                    Unduh paket <b>Bahasa Arab (Arab Saudi)</b> dan <b>Indonesia</b>, lalu pilih
                    suara pria jika tersedia.
                  </li>
                </ol>
                {!availableVoices.arabic && (
                  <p className="mt-1 text-[9px] text-emerald-300 italic">
                    *Di perangkat ini paket suara Arab offline belum terdeteksi; mode Offline akan
                    otomatis membacakan transliterasi Latin dengan nada tenang.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
