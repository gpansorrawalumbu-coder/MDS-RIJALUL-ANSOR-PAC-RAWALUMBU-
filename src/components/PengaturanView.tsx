import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Volume2,
  Type,
  Maximize2,
  Sun,
  Play,
  Square,
  Calendar,
  Hash,
  Sparkles,
  Wifi,
  Smartphone,
  Minus,
  Plus,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import {
  useTextToSpeech,
  TtsMode,
  TtsVoicePersona,
  TtsEngineMode,
} from '../context/TextToSpeechContext';
import { useReadingFullscreen } from '../context/ReadingFullscreenContext';
import { MdsEmblem } from './MdsEmblem';

interface PengaturanViewProps {
  onBack: () => void;
  onOpenJadwal: () => void;
  onOpenTasbih: () => void;
  onOpenSplash: () => void;
}

const VOICE_OPTIONS: { id: TtsVoicePersona; label: string; desc: string }[] = [
  { id: 'Charon', label: 'Tenang', desc: 'Bariton hangat' },
  { id: 'Fenrir', label: 'Mantap', desc: 'Tegas & jelas' },
  { id: 'Puck', label: 'Ramah', desc: 'Ringan & lembut' },
];

const SAMPLE_TRACK = {
  id: 'tts-sample-basmalah',
  title: 'Uji Suara Basmalah',
  subtitle: 'Contoh pelafalan pria Indonesia',
  arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ',
  latin: "Bismillâhirrahmânirrahîm. Allâhumma shalli 'alâ sayyidinâ Muhammad.",
  translation:
    'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Ya Allah, limpahkanlah shalawat kepada junjungan kami Nabi Muhammad.',
};

function readInitialFontSize(): number {
  try {
    const rawTahlil = localStorage.getItem('mds_reading_preferences');
    if (rawTahlil) {
      const parsed = JSON.parse(rawTahlil);
      if (typeof parsed?.arabicFontSize === 'number') return parsed.arabicFontSize;
    }
    const rawBarzanji = localStorage.getItem('mds_nu_barzanji_font_size');
    if (rawBarzanji) {
      const parsed = parseInt(rawBarzanji, 10);
      if (Number.isFinite(parsed)) return parsed;
    }
  } catch {}
  return 26;
}

function readInitialBool(key: string, field: string, fallback: boolean): boolean {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed?.[field] === 'boolean') return parsed[field];
    }
  } catch {}
  return fallback;
}

export const PengaturanView: React.FC<PengaturanViewProps> = ({
  onBack,
  onOpenJadwal,
  onOpenTasbih,
  onOpenSplash,
}) => {
  const {
    mode,
    setMode,
    rate,
    setRate,
    voicePersona,
    setVoicePersona,
    engineMode,
    setEngineMode,
    playTrack,
    stop,
    isItemPlaying,
    isPlaying,
  } = useTextToSpeech();

  const { isFullScreen, toggleFullScreen } = useReadingFullscreen();

  const [arabicFontSize, setArabicFontSize] = useState<number>(readInitialFontSize);
  const [showLatin, setShowLatin] = useState<boolean>(() =>
    readInitialBool('mds_reading_preferences', 'showTransliterasi', true)
  );
  const [showTranslation, setShowTranslation] = useState<boolean>(() =>
    readInitialBool('mds_reading_preferences', 'showTerjemah', true)
  );
  const [keepScreenOn, setKeepScreenOn] = useState<boolean>(() =>
    readInitialBool('mds_reading_preferences', 'keepScreenOn', false)
  );
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const flashSaved = (msg: string) => {
    setSavedToast(msg);
  };

  useEffect(() => {
    if (!savedToast) return;
    const t = setTimeout(() => setSavedToast(null), 1800);
    return () => clearTimeout(t);
  }, [savedToast]);

  // Sync reading preferences across all readers in the app
  const syncReadingPrefs = (next: {
    arabicFontSize?: number;
    showLatin?: boolean;
    showTranslation?: boolean;
    keepScreenOn?: boolean;
  }) => {
    const nextSize = next.arabicFontSize ?? arabicFontSize;
    const nextLatin = next.showLatin ?? showLatin;
    const nextTrans = next.showTranslation ?? showTranslation;
    const nextKeep = next.keepScreenOn ?? keepScreenOn;

    try {
      // Tahlil & Yasin prefs
      const prevTahlil = JSON.parse(localStorage.getItem('mds_reading_preferences') || '{}');
      localStorage.setItem(
        'mds_reading_preferences',
        JSON.stringify({
          latinFontSize: 14,
          selectedLanguage: 'Indonesia',
          ...prevTahlil,
          arabicFontSize: nextSize,
          showTransliterasi: nextLatin,
          showTerjemah: nextTrans,
          keepScreenOn: nextKeep,
        })
      );

      // Hadlorot prefs
      const prevHadlorot = JSON.parse(localStorage.getItem('hadlorot_reading_prefs') || '{}');
      localStorage.setItem(
        'hadlorot_reading_prefs',
        JSON.stringify({
          latinFontSize: 14,
          selectedLanguage: 'Indonesia',
          ...prevHadlorot,
          arabicFontSize: nextSize,
          showTransliterasi: nextLatin,
          showTerjemah: nextTrans,
          keepScreenOn: nextKeep,
        })
      );

      // Barzanji NU & Ad-Diba'i Digital prefs
      localStorage.setItem('mds_nu_barzanji_font_size', String(nextSize));
      localStorage.setItem('mds_nu_barzanji_show_latin', String(nextLatin));
      localStorage.setItem('mds_nu_barzanji_show_trans', String(nextTrans));

      localStorage.setItem('mds_dibai_dig_font_size', String(nextSize));
      localStorage.setItem('mds_dibai_dig_show_latin', String(nextLatin));
      localStorage.setItem('mds_dibai_dig_show_trans', String(nextTrans));
    } catch {}
  };

  const updateFontSize = (next: number) => {
    const clamped = Math.max(18, Math.min(44, next));
    setArabicFontSize(clamped);
    syncReadingPrefs({ arabicFontSize: clamped });
  };

  const handleToggleLatin = () => {
    const next = !showLatin;
    setShowLatin(next);
    syncReadingPrefs({ showLatin: next });
  };

  const handleToggleTranslation = () => {
    const next = !showTranslation;
    setShowTranslation(next);
    syncReadingPrefs({ showTranslation: next });
  };

  const handleToggleWakeLock = () => {
    const next = !keepScreenOn;
    setKeepScreenOn(next);
    syncReadingPrefs({ keepScreenOn: next });
    if (next && 'wakeLock' in navigator) {
      try {
        navigator.wakeLock.request('screen').catch(() => {});
      } catch {}
    }
    flashSaved(next ? 'Layar dijaga tetap menyala' : 'Pengaturan layar diperbarui');
  };

  const handleResetDefaults = () => {
    setArabicFontSize(26);
    setShowLatin(true);
    setShowTranslation(true);
    setKeepScreenOn(false);
    setMode('arabic');
    setRate(0.9);
    setVoicePersona('Charon');
    setEngineMode('hd');
    syncReadingPrefs({
      arabicFontSize: 26,
      showLatin: true,
      showTranslation: true,
      keepScreenOn: false,
    });
    flashSaved('Pengaturan dikembalikan ke bawaan');
  };

  const isSampleActive = isItemPlaying(SAMPLE_TRACK.id) && isPlaying;

  return (
    <div className="min-h-full islamic-ivory-clean flex flex-col pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
      {/* Emerald Header */}
      <header className="sticky top-0 z-30 bg-gradient-to-b from-[#04361b] via-[#075429] to-[#0b6f38] text-white pt-[max(0.65rem,env(safe-area-inset-top))] pb-3 px-3.5 sm:px-6 shadow-[0_4px_14px_rgba(4,42,20,0.28)] border-b border-[#e2be55]/45">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={onBack}
              aria-label="Kembali ke Beranda"
              className="w-10 h-10 rounded-xl bg-white/12 hover:bg-white/20 active:scale-95 flex items-center justify-center border border-white/15 transition-all shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight leading-tight truncate">
                Pengaturan
              </h1>
              <p className="text-[11px] text-emerald-100/90 leading-tight truncate">
                Suara Audio, Tampilan &amp; Bacaan
              </p>
            </div>
          </div>

          <button
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 active:scale-95 border border-white/15 text-[11px] font-semibold text-amber-200 transition-all shrink-0 cursor-pointer"
            title="Kembalikan pengaturan bawaan"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="w-full max-w-3xl mx-auto px-3.5 sm:px-6 pt-4 space-y-4">
        {savedToast && (
          <div className="px-3.5 py-2 rounded-xl bg-[#074d26] text-amber-200 text-xs font-semibold text-center shadow-md border border-amber-400/40">
            {savedToast}
          </div>
        )}

        {/* Section 1: Audio TTS Pria Indonesia */}
        <section className="rounded-2xl bg-white border border-[#e3d9c0] card-3d-white p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#138f4a] to-[#064a24] text-white flex items-center justify-center shadow-sm shrink-0">
                <Volume2 className="w-4.5 h-4.5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-[#073f20] leading-tight">
                  Audio TTS Pria Indonesia
                </h2>
                <p className="text-[11px] text-slate-500">
                  Pelafalan Arab fasih, tenang &amp; nyaman didengar
                </p>
              </div>
            </div>

            <button
              onClick={() => (isSampleActive ? stop() : playTrack(SAMPLE_TRACK))}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer shrink-0 ${
                isSampleActive
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'capsule-3d-emerald text-white active:translate-y-[1px]'
              }`}
            >
              {isSampleActive ? (
                <>
                  <Square className="w-3 h-3 fill-current" />
                  <span>Berhenti</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>Uji Suara</span>
                </>
              )}
            </button>
          </div>

          {/* Engine Selector */}
          <div>
            <p className="text-[11px] font-bold text-slate-700 mb-1.5">Sumber Suara</p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'hd', label: 'Pria HD (Online)', desc: 'Fasih Arab & bariton alami', Icon: Wifi },
                  { id: 'device', label: 'Offline HP', desc: 'Tetap jalan tanpa internet', Icon: Smartphone },
                ] as { id: TtsEngineMode; label: string; desc: string; Icon: React.ComponentType<{ className?: string }> }[]
              ).map(({ id, label, desc, Icon }) => {
                const active = engineMode === id;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      setEngineMode(id);
                      flashSaved(`Sumber suara: ${label}`);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-50 border-[#0c7a3f] ring-1 ring-[#0c7a3f]/40 shadow-xs'
                        : 'bg-stone-50/70 border-stone-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#085c2e]' : 'text-slate-500'}`} />
                      <span className={`text-xs font-extrabold ${active ? 'text-[#073f20]' : 'text-slate-700'}`}>
                        {label}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Voice Persona Selector */}
          <div>
            <p className="text-[11px] font-bold text-slate-700 mb-1.5">Karakter Suara Pria</p>
            <div className="grid grid-cols-3 gap-2">
              {VOICE_OPTIONS.map((v) => {
                const active = voicePersona === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => {
                      setVoicePersona(v.id);
                      if (engineMode !== 'hd') setEngineMode('hd');
                      flashSaved(`Karakter suara: ${v.label}`);
                    }}
                    className={`py-2 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                      active
                        ? 'pill-3d-gold border-[#a87810]/70 text-[#073f20]'
                        : 'bg-stone-50 border-stone-200 text-slate-700 hover:border-amber-300'
                    }`}
                  >
                    <div className="text-xs font-extrabold leading-tight">{v.label}</div>
                    <div className={`text-[10px] leading-tight mt-0.5 ${active ? 'text-[#1c4b2d]' : 'text-slate-500'}`}>
                      {v.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Default Reading Audio Mode & Speed */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-stone-100">
            <div>
              <p className="text-[11px] font-bold text-slate-700 mb-1.5">Mode Bacaan Default</p>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: 'arabic', label: 'Arab' },
                    { id: 'latin', label: 'Latin' },
                    { id: 'translation', label: 'Arti' },
                    { id: 'arabic_and_translation', label: 'Arab+Arti' },
                  ] as { id: TtsMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    className={`py-1.5 px-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                      mode === m.id
                        ? 'bg-[#075329] text-white border-[#053c1d]'
                        : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold text-slate-700 mb-1.5">Kecepatan Bacaan</p>
              <div className="grid grid-cols-4 gap-1">
                {[
                  { r: 0.75, label: '0.75x' },
                  { r: 0.9, label: 'Tartil' },
                  { r: 1.0, label: '1.0x' },
                  { r: 1.25, label: '1.25x' },
                ].map((s) => (
                  <button
                    key={s.r}
                    onClick={() => setRate(s.r)}
                    className={`py-1.5 px-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer tabular-nums ${
                      rate === s.r
                        ? 'bg-[#075329] text-white border-[#053c1d]'
                        : 'bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Tampilan & Preferensi Bacaan */}
        <section className="rounded-2xl bg-white border border-[#e3d9c0] card-3d-white p-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#f3cb50] to-[#c79118] text-[#073f20] flex items-center justify-center shadow-sm shrink-0">
              <Type className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-[#073f20] leading-tight">
                Tampilan &amp; Bacaan
              </h2>
              <p className="text-[11px] text-slate-500">
                Otomatis tersimpan untuk semua menu kitab &amp; dzikir
              </p>
            </div>
          </div>

          {/* Arabic Font Size Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-slate-700">Ukuran Teks Arab</span>
              <span className="text-xs font-mono font-bold text-[#085c2e] tabular-nums">
                {arabicFontSize}px
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => updateFontSize(arabicFontSize - 2)}
                aria-label="Kecilkan Huruf Arab"
                className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                type="range"
                min={18}
                max={44}
                step={1}
                value={arabicFontSize}
                onChange={(e) => updateFontSize(Number(e.target.value))}
                className="flex-1 h-1.5 rounded-lg appearance-none bg-stone-200 cursor-pointer accent-[#085c2e]"
              />
              <button
                onClick={() => updateFontSize(arabicFontSize + 2)}
                aria-label="Besarkan Huruf Arab"
                className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-2.5 py-2.5 px-3 rounded-xl bg-[#faf8f0] border border-[#e6dcc0] text-center overflow-x-hidden">
              <p
                className="font-arabic font-bold text-[#083e1f]"
                style={{ fontSize: `${arabicFontSize}px`, lineHeight: 1.85 }}
              >
                بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
              </p>
            </div>
          </div>

          {/* Toggles */}
          <div className="divide-y divide-stone-100">
            <div className="py-2.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-800">Tampilkan Teks Latin</p>
                <p className="text-[10px] text-slate-500">Transliterasi di bawah lafadz Arab</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={showLatin}
                onClick={handleToggleLatin}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                  showLatin ? 'bg-[#085c2e]' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    showLatin ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-800">Tampilkan Terjemahan</p>
                <p className="text-[10px] text-slate-500">Arti Bahasa Indonesia pada bacaan</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={showTranslation}
                onClick={handleToggleTranslation}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                  showTranslation ? 'bg-[#085c2e]' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    showTranslation ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-[#085c2e] shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Mode Layar Penuh</p>
                  <p className="text-[10px] text-slate-500">Sembunyikan bilah bawah saat membaca</p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isFullScreen}
                onClick={() => toggleFullScreen()}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                  isFullScreen ? 'bg-[#085c2e]' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    isFullScreen ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-600 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Layar Tetap Menyala</p>
                  <p className="text-[10px] text-slate-500">Cegah layar mati saat majelis berlangsung</p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={keepScreenOn}
                onClick={handleToggleWakeLock}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                  keepScreenOn ? 'bg-[#085c2e]' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    keepScreenOn ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Pintasan Cepat */}
        <section className="rounded-2xl bg-white border border-[#e3d9c0] card-3d-white divide-y divide-stone-100 overflow-hidden">
          <button
            onClick={onOpenJadwal}
            className="w-full px-4 py-3 flex items-center justify-between hover:bg-emerald-50/70 active:bg-emerald-100/70 transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#085c2e] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-800">Jadwal MDS</p>
                <p className="text-[10px] text-slate-500">Buka agenda rutin, waktu &amp; lokasi majelis</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={onOpenTasbih}
            className="w-full px-4 py-3 flex items-center justify-between hover:bg-amber-50/70 active:bg-amber-100/70 transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Hash className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-800">Tasbih Digital</p>
                <p className="text-[10px] text-slate-500">Hitung dzikir &amp; sholawat mandiri</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={onOpenSplash}
            className="w-full px-4 py-3 flex items-center justify-between hover:bg-stone-50 active:bg-stone-100 transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-stone-100 text-[#085c2e] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-800">Lihat Layar Pembuka</p>
                <p className="text-[10px] text-slate-500">Putar ulang animasi pembuka aplikasi</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </section>

        {/* App Identity Card */}
        <section className="rounded-2xl bg-gradient-to-br from-[#064a24] to-[#042d16] text-white p-4 flex items-center gap-3 shadow-md border border-[#d6ad45]/40">
          <MdsEmblem size={54} withGlow={false} />
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-widest text-amber-300 uppercase">
              BUKU SAKU MDS
            </p>
            <h3 className="text-sm font-extrabold leading-tight truncate">
              Majelis Dzikir Dan Sholawat “Rijalul Ansor”
            </h3>
            <p className="text-[11px] text-emerald-100/90 mt-0.5 leading-snug">
              PAC GP Ansor Rawalumbu · Kota Bekasi
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
