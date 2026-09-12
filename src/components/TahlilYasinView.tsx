import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Type,
  RotateCcw,
  Bookmark,
  BookmarkCheck,
  Play,
  Pause,
  Sun,
  Moon,
  Volume2,
  Share2,
  Check,
  Copy,
  Sparkles,
  BookOpen,
  UserCheck,
  Maximize2,
  Minimize2
} from 'lucide-react';
import {
  SURAT_YASIN_VERSES,
  SURAT_YASIN_BASMALAH,
  TAHLIL_SECTIONS,
  DOA_SETELAH_YASIN,
  DOA_KHUSUSON_ARWAH
} from '../data/appData';
import {
  TAHLIL_LIRBOYO_SECTIONS,
  DOA_TAHLIL_LIRBOYO,
  TAHLIL_LIRBOYO_META
} from '../data/tahlilLirboyoData';
import { useReadingFullscreen } from '../context/ReadingFullscreenContext';

interface TahlilYasinViewProps {
  onBack: () => void;
}

type TabType = 'tahlil' | 'doa-tahlil' | 'yasin' | 'doa-yasin' | 'doa-khususon';
type ThemeMode = 'light' | 'sepia' | 'dark';

export const TahlilYasinView: React.FC<TahlilYasinViewProps> = ({ onBack }) => {
  const [subTab, setSubTab] = useState<TabType>('tahlil');
  const [tahlilMode, setTahlilMode] = useState<'lirboyo' | 'standar'>('lirboyo');
  const [namaFulan, setNamaFulan] = useState<string>('');
  const [isEditingFulan, setIsEditingFulan] = useState<boolean>(false);
  const [doaRepeatCounter, setDoaRepeatCounter] = useState<number>(0);
  const [arabicFontSize, setArabicFontSize] = useState<number>(24);
  const [showLatin, setShowLatin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [tahlilCounters, setTahlilCounters] = useState<Record<number, number>>({});
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mds_tahlil_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);
  const { isFullScreen, toggleFullScreen, bindDoubleClick } = useReadingFullscreen();

  // Audio Recitation Simulator State
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingAudio) {
      interval = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            return 0;
          }
          return prev + 1;
        });
      }, 600);
    }
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  const ALL_SUB_TABS: TabType[] = ['tahlil', 'doa-tahlil', 'yasin', 'doa-yasin', 'doa-khususon'];

  const handleNextSubTab = () => {
    const currentIndex = ALL_SUB_TABS.indexOf(subTab);
    if (currentIndex < ALL_SUB_TABS.length - 1) {
      setSubTab(ALL_SUB_TABS[currentIndex + 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevSubTab = () => {
    const currentIndex = ALL_SUB_TABS.indexOf(subTab);
    if (currentIndex > 0) {
      setSubTab(ALL_SUB_TABS[currentIndex - 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleBookmark = (id: string) => {
    let updated: string[];
    if (bookmarks.includes(id)) {
      updated = bookmarks.filter((b) => b !== id);
      showToast('Dihapus dari Bookmark');
    } else {
      updated = [...bookmarks, id];
      showToast('Disimpan ke Bookmark');
    }
    setBookmarks(updated);
    try {
      localStorage.setItem('mds_tahlil_bookmarks', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const showToast = (msg: string) => {
    setCopiedNotification(msg);
    setTimeout(() => setCopiedNotification(null), 2000);
  };

  const copyToClipboard = async (text: string, msg: string = 'Berhasil disalin') => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      showToast('Gagal menyalin');
    }
  };

  const handleIncrement = (secNumber: number, max?: number) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(20);
      } catch {
        // ignore
      }
    }
    setTahlilCounters((prev) => {
      const current = prev[secNumber] || 0;
      if (max && current >= max) {
        return { ...prev, [secNumber]: 0 };
      }
      return { ...prev, [secNumber]: current + 1 };
    });
  };

  const handleReset = (secNumber: number) => {
    setTahlilCounters((prev) => ({ ...prev, [secNumber]: 0 }));
  };

  // Theme container classes
  const getThemeClass = () => {
    switch (theme) {
      case 'sepia':
        return 'bg-[#f8f5eb] text-[#3d3224]';
      case 'dark':
        return 'bg-[#0f1f17] text-[#e3ece7]';
      default:
        return 'bg-stone-50 text-slate-800';
    }
  };

  const getCardClass = () => {
    switch (theme) {
      case 'sepia':
        return 'bg-[#fffdf7] border-[#e8dec7] shadow-xs text-[#3a2f20]';
      case 'dark':
        return 'bg-[#152c21] border-[#224434] shadow-xs text-stone-100';
      default:
        return 'bg-white border-stone-200 shadow-xs text-slate-800';
    }
  };

  const getArabicTextColor = () => {
    switch (theme) {
      case 'sepia':
        return 'text-[#2a1d0c]';
      case 'dark':
        return 'text-[#f0fbf5]';
      default:
        return 'text-[#06381e]';
    }
  };

  return (
    <div className={`w-full min-h-screen pb-28 select-none transition-colors duration-200 ${getThemeClass()}`}>
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#09532e] text-white shadow-md">
        <div className="flex items-center justify-between px-3 py-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-semibold"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Beranda</span>
          </button>
          <h1 className="text-sm font-bold font-display tracking-wide uppercase">
            TAHLIL & YASIN
          </h1>
          {/* Audio Recitation Toggle */}
          <button
            onClick={() => setIsPlayingAudio(!isPlayingAudio)}
            className={`flex items-center gap-1 py-1 px-2 rounded-full text-xs font-bold transition-colors ${
              isPlayingAudio
                ? 'bg-amber-400 text-stone-900 shadow-sm'
                : 'bg-white/10 text-emerald-200 hover:text-white'
            }`}
            title="Audio Murottal"
          >
            {isPlayingAudio ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span className="text-[10px]">Jeda</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span className="text-[10px]">Murottal</span>
              </>
            )}
          </button>
        </div>

        {/* Audio Player Indicator Bar if playing */}
        {isPlayingAudio && (
          <div className="px-4 py-1.5 bg-[#074023] border-b border-emerald-700/50 flex items-center gap-2 text-[11px] text-emerald-200">
            <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="truncate flex-1">
              Audio Tilawah Surat Yasin & Dzikir Tahlil
            </span>
            <span className="font-mono text-[10px] text-amber-300">
              {Math.floor(audioProgress / 60)}:
              {String(audioProgress % 60).padStart(2, '0')}
            </span>
            <div className="w-20 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full"
                style={{ width: `${audioProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Scrollable Sub-Tabs Navigation (Scrollable Kanan & Kiri) */}
        <div className="px-3 pb-2 overflow-x-auto no-scrollbar horizontal-scroll-smooth touch-pan-x">
          <div className="flex items-center gap-1.5 min-w-max p-1 rounded-xl bg-black/20 backdrop-blur-xs">
            <button
              onClick={() => setSubTab('tahlil')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                subTab === 'tahlil'
                  ? 'bg-white text-[#09532e] shadow-sm'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <span>📜 Tahlil Lirboyo</span>
            </button>
            <button
              onClick={() => setSubTab('doa-tahlil')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                subTab === 'doa-tahlil'
                  ? 'bg-white text-[#09532e] shadow-sm'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <span>🤲 Doa Tahlil Lirboyo</span>
            </button>
            <button
              onClick={() => setSubTab('yasin')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                subTab === 'yasin'
                  ? 'bg-white text-[#09532e] shadow-sm'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Surat Yasin
            </button>
            <button
              onClick={() => setSubTab('doa-yasin')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                subTab === 'doa-yasin'
                  ? 'bg-white text-[#09532e] shadow-sm'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Doa Yasin
            </button>
            <button
              onClick={() => setSubTab('doa-khususon')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                subTab === 'doa-khususon'
                  ? 'bg-white text-[#09532e] shadow-sm'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Doa Khususon
            </button>
          </div>
        </div>

        {/* Quick Toolbar (Font size, Theme, Latin, Arti) */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#074526] text-xs text-stone-200 border-t border-emerald-700/40">
          {/* Font Controls */}
          <div className="flex items-center gap-1">
            <Type className="w-3.5 h-3.5 text-amber-400" />
            <button
              onClick={() => setArabicFontSize((p) => Math.max(18, p - 2))}
              className="w-6 h-6 rounded bg-white/10 active:bg-white/20 text-xs font-bold"
            >
              A-
            </button>
            <span className="text-[11px] font-mono px-0.5">{arabicFontSize}</span>
            <button
              onClick={() => setArabicFontSize((p) => Math.min(36, p + 2))}
              className="w-6 h-6 rounded bg-white/10 active:bg-white/20 text-xs font-bold"
            >
              A+
            </button>
          </div>

          {/* Theme Mode Selector */}
          <div className="flex items-center gap-1 bg-black/20 p-0.5 rounded-lg">
            <button
              onClick={() => setTheme('light')}
              className={`px-1.5 py-0.5 rounded text-[10px] ${
                theme === 'light' ? 'bg-white text-emerald-950 font-bold' : 'text-stone-300'
              }`}
              title="Mode Terang"
            >
              <Sun className="w-3 h-3" />
            </button>
            <button
              onClick={() => setTheme('sepia')}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                theme === 'sepia' ? 'bg-[#e0d6be] text-stone-900' : 'text-stone-300'
              }`}
              title="Mode Sepia (Krem)"
            >
              Sepia
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`px-1.5 py-0.5 rounded text-[10px] ${
                theme === 'dark' ? 'bg-emerald-900 text-white font-bold' : 'text-stone-300'
              }`}
              title="Mode Gelap"
            >
              <Moon className="w-3 h-3" />
            </button>
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowLatin(!showLatin)}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                showLatin ? 'bg-amber-400 text-stone-900 font-bold' : 'bg-white/10 text-white'
              }`}
            >
              Latin
            </button>
            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                showTranslation ? 'bg-amber-400 text-stone-900 font-bold' : 'bg-white/10 text-white'
              }`}
            >
              Arti
            </button>
            <button
              onClick={() => toggleFullScreen()}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold transition-all ${
                isFullScreen
                  ? 'bg-amber-400 text-stone-900 shadow-xs'
                  : 'bg-emerald-600/50 hover:bg-emerald-600 text-amber-200 hover:text-white border border-emerald-400/30'
              }`}
              title={isFullScreen ? 'Keluar Layar Penuh (atau klik 2x)' : 'Layar Penuh (atau klik 2x)'}
            >
              {isFullScreen ? (
                <>
                  <Minimize2 className="w-3 h-3" />
                  <span className="hidden xs:inline">Keluar</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden xs:inline">Layar Penuh</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {copiedNotification && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-emerald-900 text-white text-xs font-semibold shadow-lg border border-emerald-500/40 flex items-center gap-2 animate-in fade-in">
          <Check className="w-3.5 h-3.5 text-amber-400" />
          <span>{copiedNotification}</span>
        </div>
      )}

      {/* Content Area - Double-click / Double-tap toggles Fullscreen & Swipe Kanan/Kiri */}
      <div
        className="p-4 space-y-3.5 touch-pan-y"
        {...bindDoubleClick({
          onSwipeLeft: handleNextSubTab,
          onSwipeRight: handlePrevSubTab,
        })}
      >
        {/* Double-click & Swipe Tip Banner */}
        <div className="flex items-center justify-between text-[11px] px-3 py-1.5 bg-emerald-900/10 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 rounded-xl border border-emerald-600/20 select-none">
          <span className="flex items-center gap-1.5 font-medium truncate">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="truncate">
              Ketuk 2x {isFullScreen ? 'keluar' : 'Layar Penuh'} • Geser ◀ Kiri / Kanan ▶ ganti bacaan
            </span>
          </span>
          <button
            onClick={() => toggleFullScreen()}
            className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-700/10 dark:bg-emerald-700/30 hover:bg-emerald-700/20 text-emerald-800 dark:text-emerald-200 underline ml-2"
          >
            {isFullScreen ? 'Mode Normal' : 'Layar Penuh'}
          </button>
        </div>
        {/* TAB 1: SURAT YASIN */}
        {subTab === 'yasin' && (
          <>
            {/* Header Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-800 to-emerald-950 text-white text-center shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" />
                </svg>
              </div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                Surat Ke-36 • Makkiyyah • 77 Ayat (Lengkap)
              </span>
              <h2 className="text-3xl font-bold font-arabic mt-1">سُوْرَةُ يٰسٓ</h2>
              <p className="text-xs text-emerald-200 mt-1 max-w-sm mx-auto leading-relaxed">
                Jantung Al-Qur'an — Keberkahan, ampunan dosa, kemudahan segala urusan, dan ketenangan jiwa bagi yang membacanya.
              </p>
            </div>

            {/* Basmalah Card */}
            <div className={`p-4 rounded-2xl border text-center space-y-2 transition-colors ${getCardClass()}`}>
              <p
                className={`font-arabic leading-loose ${getArabicTextColor()}`}
                style={{ fontSize: `${arabicFontSize + 2}px` }}
              >
                {SURAT_YASIN_BASMALAH.arabic}
              </p>
              {showLatin && (
                <p className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-300 italic">
                  {SURAT_YASIN_BASMALAH.latin}
                </p>
              )}
              {showTranslation && (
                <p className="text-xs opacity-75">
                  {SURAT_YASIN_BASMALAH.translation}
                </p>
              )}
            </div>

            {/* Verses List */}
            {SURAT_YASIN_VERSES.map((v) => {
              const bookmarkKey = `yasin-${v.number}`;
              const isBookmarked = bookmarks.includes(bookmarkKey);

              return (
                <div
                  key={v.number}
                  className={`p-4 rounded-2xl border transition-colors space-y-2.5 ${getCardClass()}`}
                >
                  {/* Verse Header Badge & Bookmark */}
                  <div className="flex items-center justify-between border-b border-stone-200/50 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-emerald-700 text-white font-mono font-bold text-xs flex items-center justify-center shadow-xs">
                        {v.number}
                      </span>
                      <span className="text-[11px] text-stone-400 font-semibold">
                        Ayat ke-{v.number}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleBookmark(bookmarkKey)}
                      className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-white/10 text-stone-400 active:scale-95"
                      aria-label="Bookmark Ayat"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-stone-400" />
                      )}
                    </button>
                  </div>

                  {/* Arabic */}
                  <p
                    className={`font-arabic text-right leading-loose py-1 ${getArabicTextColor()}`}
                    style={{ fontSize: `${arabicFontSize}px` }}
                  >
                    {v.arabic}
                  </p>

                  {/* Latin */}
                  {showLatin && (
                    <p className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-300 italic leading-relaxed bg-emerald-50/50 dark:bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-200/40">
                      {v.latin}
                    </p>
                  )}

                  {/* Translation */}
                  {showTranslation && (
                    <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
                      {v.translation}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Bottom Proceed to Doa Yasin */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 text-white text-center shadow-md space-y-2">
              <h4 className="text-sm font-bold font-display">Selesai Membaca Surat Yasin?</h4>
              <p className="text-xs text-emerald-100/90">
                Sempurnakan dengan membaca Doa Setelah Yasin (Doa Mubarokah) untuk keberkahan hajat dan keluarga.
              </p>
              <button
                onClick={() => {
                  setSubTab('doa-yasin');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-1 px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-stone-900 font-bold text-xs shadow-sm inline-flex items-center gap-1.5 transition-all"
              >
                <span>🤲 Lanjut Doa Setelah Yasin</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        )}

        {/* TAB 2: SUSUNAN TAHLIL (LIRBOYO & STANDAR) */}
        {subTab === 'tahlil' && (
          <>
            {/* Header Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0c6337] via-[#09532e] to-[#063b20] text-white shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-900 uppercase tracking-wider">
                  Tradisi Aswaja An-Nahdliyyah
                </span>
                <span className="text-[10px] text-emerald-200 font-medium">
                  {tahlilMode === 'lirboyo' ? '18 Urutan Lengkap' : '10 Urutan Standar'}
                </span>
              </div>

              <div className="text-center">
                <h2 className="text-2xl font-bold font-arabic tracking-wide">تَرْتِيْبُ التَّهْلِيْلِ الْمُبَارَكْ</h2>
                <p className="text-xs font-semibold text-amber-200 mt-1">
                  {tahlilMode === 'lirboyo'
                    ? 'Tahlil Lirboyo — Masyayikh Pondok Pesantren Lirboyo Kediri'
                    : 'Susunan Tahlil Standar Majelis Dzikir dan Sholawat'}
                </p>
                <p className="text-[11px] text-emerald-100/80 mt-1 max-w-sm mx-auto">
                  {tahlilMode === 'lirboyo'
                    ? 'Dilengkapi Hadlorot Khusus Syaikhona Kholil & Pendiri Lirboyo, wirid bilangan 21x, 33x, 45x serta Tasbih interaktif.'
                    : 'Rangkaian bacaan tahlil umum yang ringkas untuk majelis dan tahlilan keluarga.'}
                </p>
              </div>

              {/* Mode Selector & Quick Links */}
              <div className="pt-2 border-t border-emerald-700/50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center bg-black/25 p-1 rounded-xl gap-1">
                  <button
                    onClick={() => setTahlilMode('lirboyo')}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      tahlilMode === 'lirboyo'
                        ? 'bg-amber-400 text-stone-900 shadow-xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    📜 Tahlil Lirboyo
                  </button>
                  <button
                    onClick={() => setTahlilMode('standar')}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      tahlilMode === 'standar'
                        ? 'bg-amber-400 text-stone-900 shadow-xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Standar
                  </button>
                </div>

                <button
                  onClick={() => setSubTab('doa-tahlil')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-xs font-bold text-amber-200 transition-all border border-white/10"
                >
                  <span>🤲 Langsung ke Doa Tahlil</span>
                  <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
                </button>
              </div>

              {/* Ahli Kubur Name Personalization Card */}
              <div className="pt-2 border-t border-emerald-700/40">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-emerald-200 font-medium flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-amber-300" />
                    <span>Nama Ahli Kubur / Khususon Fulan:</span>
                  </span>
                  <button
                    onClick={() => setIsEditingFulan(!isEditingFulan)}
                    className="text-amber-300 hover:underline font-bold text-[10px]"
                  >
                    {isEditingFulan ? 'Tutup' : namaFulan ? 'Ubah Nama' : '+ Tulis Nama'}
                  </button>
                </div>

                {isEditingFulan ? (
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="text"
                      value={namaFulan}
                      onChange={(e) => setNamaFulan(e.target.value)}
                      placeholder="Contoh: Alm. H. Ahmad bin Shalih"
                      className="flex-1 px-3 py-1.5 rounded-xl bg-white/10 border border-emerald-400/40 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-amber-300"
                    />
                    <button
                      onClick={() => {
                        setIsEditingFulan(false);
                        if (namaFulan.trim()) {
                          showToast('Nama tersimpan di bacaan Hadlorot & Doa');
                        }
                      }}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 text-stone-900 font-bold text-xs"
                    >
                      Simpan
                    </button>
                  </div>
                ) : namaFulan ? (
                  <div className="mt-1.5 p-2 rounded-xl bg-emerald-950/60 border border-amber-400/30 flex items-center justify-between text-xs">
                    <div className="truncate">
                      <span className="text-[10px] text-amber-300 block font-semibold">Khususon Terpasang:</span>
                      <span className="font-bold text-white text-xs truncate">{namaFulan}</span>
                    </div>
                    <button
                      onClick={() => {
                        setNamaFulan('');
                        showToast('Nama ahli kubur direset');
                      }}
                      className="text-[10px] text-rose-300 hover:text-rose-100 underline px-1"
                    >
                      Hapus
                    </button>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Tahlil Sections List */}
            {(tahlilMode === 'lirboyo' ? TAHLIL_LIRBOYO_SECTIONS : TAHLIL_SECTIONS).map((sec) => {
              const currentCount = tahlilCounters[sec.number] || 0;
              const bookmarkKey = `tahlil-${tahlilMode}-${sec.number}`;
              const isBookmarked = bookmarks.includes(bookmarkKey);

              // If this is Hadlorot Ahli Kubur (Section 3) and user provided custom name, adjust display
              const isHadlorotFulan = sec.number === 3;

              return (
                <div
                  key={`${tahlilMode}-${sec.number}`}
                  className={`p-4 rounded-2xl border transition-colors space-y-3 ${getCardClass()}`}
                >
                  {/* Title & Badge */}
                  <div className="flex items-center justify-between border-b border-stone-200/50 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-900 font-mono font-bold text-xs flex items-center justify-center">
                        {sec.number}
                      </span>
                      <div>
                        <h3 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 font-display">
                          {sec.title}
                        </h3>
                        {sec.note && (
                          <span className="text-[10px] text-stone-500 dark:text-stone-400">
                            {sec.note}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {sec.recommendedRepeat && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold border border-amber-300">
                          {sec.recommendedRepeat}x
                        </span>
                      )}
                      <button
                        onClick={() => copyToClipboard(sec.arabic, `Bagian ${sec.number} disalin`)}
                        className="p-1 text-stone-400 hover:text-emerald-600 transition-colors"
                        title="Salin Teks Arab"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toggleBookmark(bookmarkKey)}
                        className="p-1 text-stone-400 hover:text-amber-500 transition-colors"
                        aria-label="Bookmark bagian"
                      >
                        {isBookmarked ? (
                          <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Ahli Kubur Highlight Indicator */}
                  {isHadlorotFulan && namaFulan && (
                    <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between">
                      <span className="font-semibold text-[11px]">Nama Ahli Kubur:</span>
                      <span className="font-bold text-emerald-800">{namaFulan}</span>
                    </div>
                  )}

                  {/* Arabic */}
                  <div
                    className={`font-arabic text-right leading-loose py-1 whitespace-pre-line ${getArabicTextColor()}`}
                    style={{ fontSize: `${arabicFontSize}px` }}
                  >
                    {isHadlorotFulan && namaFulan
                      ? sec.arabic.replace('فُلَانُ بْنُ فُلَانٍ', `[ ${namaFulan} ]`)
                      : sec.arabic}
                  </div>

                  {/* Latin */}
                  {showLatin && (
                    <p className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-300 italic leading-relaxed bg-emerald-50/50 dark:bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-200/40 whitespace-pre-line">
                      {isHadlorotFulan && namaFulan
                        ? sec.latin.replace('(Fulan bin Fulan)', `(${namaFulan})`)
                        : sec.latin}
                    </p>
                  )}

                  {/* Translation */}
                  {showTranslation && (
                    <p className="text-xs sm:text-sm opacity-80 leading-relaxed whitespace-pre-line">
                      {isHadlorotFulan && namaFulan
                        ? sec.translation.replace('(Fulan bin Fulan)', `(${namaFulan})`)
                        : sec.translation}
                    </p>
                  )}

                  {/* Counter if recommended repeat exists */}
                  {sec.recommendedRepeat && (
                    <div className="pt-2 flex items-center justify-between border-t border-stone-200/50">
                      <button
                        onClick={() => handleReset(sec.number)}
                        className="text-stone-400 hover:text-stone-600 p-1.5 rounded active:bg-stone-100 dark:hover:bg-white/10 text-[11px] flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Ulang</span>
                      </button>

                      <button
                        onClick={() => handleIncrement(sec.number, sec.recommendedRepeat)}
                        className={`px-4 py-1.5 rounded-xl font-bold text-xs flex items-center gap-2 active:scale-95 transition-transform ${
                          currentCount >= sec.recommendedRepeat
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 hover:bg-emerald-200'
                        }`}
                      >
                        <span>Ketuk Tasbih:</span>
                        <span className="font-mono text-sm px-2 py-0.5 rounded bg-white/70 text-emerald-900">
                          {currentCount} / {sec.recommendedRepeat}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Bottom Button to Proceed to Doa Tahlil Lirboyo */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 text-white text-center shadow-md space-y-2">
              <h4 className="text-sm font-bold font-display">Selesai Membaca Rangkaian Tahlil?</h4>
              <p className="text-xs text-emerald-100/90">
                Lanjutkan ke pembacaan Doa Tahlil Lirboyo (Doa Arwah Lengkap) untuk menghadiahkan pahala kepada ahli kubur.
              </p>
              <button
                onClick={() => {
                  setSubTab('doa-tahlil');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-1 px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-stone-900 font-bold text-xs shadow-sm inline-flex items-center gap-1.5 transition-all"
              >
                <span>🤲 Buka Doa Tahlil Lirboyo</span>
                <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
              </button>
            </div>
          </>
        )}

        {/* TAB 3: DOA SETELAH YASIN */}
        {subTab === 'doa-yasin' && (
          <div className={`p-4 rounded-2xl border transition-colors space-y-4 ${getCardClass()}`}>
            <div className="text-center pb-3 border-b border-stone-200/50">
              <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900 uppercase">
                Doa Mubarokah
              </span>
              <h2 className="text-xl font-bold font-arabic mt-2 text-emerald-800 dark:text-emerald-300">
                {DOA_SETELAH_YASIN.arabicTitle}
              </h2>
              <h3 className="text-xs font-bold font-display mt-1 text-stone-700 dark:text-stone-300">
                {DOA_SETELAH_YASIN.title}
              </h3>
            </div>

            {/* Arabic */}
            <div
              className={`font-arabic text-right leading-loose py-2 whitespace-pre-line ${getArabicTextColor()}`}
              style={{ fontSize: `${arabicFontSize}px` }}
            >
              {DOA_SETELAH_YASIN.arabic}
            </div>

            {/* Latin */}
            {showLatin && (
              <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200/40 space-y-1">
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 block">
                  Transliterasi Latin:
                </span>
                <p className="text-xs sm:text-sm italic leading-relaxed text-emerald-900 dark:text-emerald-200 whitespace-pre-line">
                  {DOA_SETELAH_YASIN.latin}
                </p>
              </div>
            )}

            {/* Translation */}
            {showTranslation && (
              <div className="space-y-1">
                <span className="text-[11px] font-bold opacity-70 block">
                  Terjemahan Indonesia:
                </span>
                <p className="text-xs sm:text-sm opacity-90 leading-relaxed whitespace-pre-line">
                  {DOA_SETELAH_YASIN.translation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: DOA TAHLIL LIRBOYO LENGKAP */}
        {subTab === 'doa-tahlil' && (
          <div className="space-y-4">
            {/* Header Card */}
            <div className={`p-4 rounded-2xl border transition-colors space-y-3 ${getCardClass()}`}>
              <div className="text-center pb-3 border-b border-stone-200/50">
                <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 uppercase">
                  Doa Arwah Lengkap
                </span>
                <h2 className="text-2xl font-bold font-arabic mt-2 text-emerald-800 dark:text-emerald-300">
                  {DOA_TAHLIL_LIRBOYO.arabicTitle}
                </h2>
                <h3 className="text-xs font-bold font-display mt-1 text-stone-700 dark:text-stone-300">
                  {DOA_TAHLIL_LIRBOYO.title}
                </h3>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 max-w-sm mx-auto">
                  Doa tawasul penutup tahlil tradisi Masyayikh Pondok Pesantren Lirboyo Kediri untuk para ahli kubur, orang tua, guru, masyayikh, dan segenap kaum muslimin.
                </p>
              </div>

              {/* Ahli Kubur input / display */}
              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div className="text-xs">
                  <span className="font-bold text-emerald-900 dark:text-emerald-200 block text-[11px]">
                    Khususon Doa untuk:
                  </span>
                  <span className="text-emerald-800 dark:text-emerald-300 font-semibold">
                    {namaFulan || 'فُلَانُ بْنُ فُلَانٍ (Belum diisi nama)'}
                  </span>
                </div>
                <button
                  onClick={() => setIsEditingFulan(!isEditingFulan)}
                  className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-bold text-[10px] hover:bg-emerald-600 transition-colors"
                >
                  {namaFulan ? 'Ganti Nama' : '+ Tulis Nama Almarhum'}
                </button>
              </div>

              {isEditingFulan && (
                <div className="p-3 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center gap-2">
                  <input
                    type="text"
                    value={namaFulan}
                    onChange={(e) => setNamaFulan(e.target.value)}
                    placeholder="Nama Almarhum/Almarhumah (Contoh: Alm. H. Ahmad bin Shalih)"
                    className="flex-1 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-900 text-xs"
                  />
                  <button
                    onClick={() => {
                      setIsEditingFulan(false);
                      if (namaFulan) showToast('Nama tersimpan di doa');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold"
                  >
                    Simpan
                  </button>
                </div>
              )}

              {/* Action Toolbar for Doa */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => copyToClipboard(DOA_TAHLIL_LIRBOYO.arabic, 'Doa Tahlil Lirboyo disalin')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Salin Teks Arab</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: 'Doa Tahlil Lirboyo',
                          text: `${DOA_TAHLIL_LIRBOYO.title}\n\n${DOA_TAHLIL_LIRBOYO.arabic}\n\n${DOA_TAHLIL_LIRBOYO.translation}`
                        }).catch(() => {});
                      } else {
                        copyToClipboard(`${DOA_TAHLIL_LIRBOYO.title}\n\n${DOA_TAHLIL_LIRBOYO.arabic}`, 'Doa Tahlil disalin untuk dibagikan');
                      }
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 text-xs font-bold hover:bg-emerald-200 transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Bagikan Doa</span>
                  </button>
                </div>
              </div>

              {/* Special Repeat Box for: Allahummaj'al qabrahu raudhatan (3x) */}
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-amber-900 dark:text-amber-200">
                    Wirid Pengulangan Doa Kubur (3x):
                  </span>
                  <span className="font-mono font-bold px-2 py-0.5 rounded bg-amber-200/80 text-amber-950 text-xs">
                    {doaRepeatCounter} / 3
                  </span>
                </div>
                <p className="font-arabic text-base text-right text-amber-950 dark:text-amber-100 leading-loose">
                  اللَّهُمَّ اجْعَلْ قَبْرَهُ رَوْضَةً مِنْ رِيَاضِ الْجِنَانِ، وَلَا تَجْعَلْ قَبْرَهُ حُفْرَةً مِنْ حُفَرِ النِّيْرَانِ (٣ مَرَّاتٍ)
                </p>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={() => setDoaRepeatCounter(0)}
                    className="px-2 py-1 text-[11px] text-stone-500 hover:text-stone-700"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => {
                      if (typeof window !== 'undefined' && 'vibrate' in navigator) {
                        try { navigator.vibrate(20); } catch {}
                      }
                      setDoaRepeatCounter((prev) => (prev >= 3 ? 0 : prev + 1));
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      doaRepeatCounter >= 3
                        ? 'bg-emerald-700 text-white'
                        : 'bg-amber-400 text-stone-900 hover:bg-amber-300 active:scale-95'
                    }`}
                  >
                    {doaRepeatCounter >= 3 ? 'Selesai 3x ✓' : 'Ketuk 3x'}
                  </button>
                </div>
              </div>

              {/* Arabic Full Text */}
              <div
                className={`font-arabic text-right leading-loose py-2 whitespace-pre-line ${getArabicTextColor()}`}
                style={{ fontSize: `${arabicFontSize}px` }}
              >
                {namaFulan
                  ? DOA_TAHLIL_LIRBOYO.arabic.replace('فُلَانُ بْنُ فُلَانٍ', `[ ${namaFulan} ]`)
                  : DOA_TAHLIL_LIRBOYO.arabic}
              </div>

              {/* Latin */}
              {showLatin && (
                <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200/40 space-y-1">
                  <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 block">
                    Transliterasi Latin Lengkap:
                  </span>
                  <p className="text-xs sm:text-sm italic leading-relaxed text-emerald-900 dark:text-emerald-200 whitespace-pre-line">
                    {namaFulan
                      ? DOA_TAHLIL_LIRBOYO.latin.replace('(Fulan bin Fulan)', `(${namaFulan})`)
                      : DOA_TAHLIL_LIRBOYO.latin}
                  </p>
                </div>
              )}

              {/* Translation */}
              {showTranslation && (
                <div className="space-y-1 pt-1">
                  <span className="text-[11px] font-bold opacity-70 block">
                    Terjemahan Indonesia Lengkap:
                  </span>
                  <p className="text-xs sm:text-sm opacity-90 leading-relaxed whitespace-pre-line">
                    {namaFulan
                      ? DOA_TAHLIL_LIRBOYO.translation.replace('(Sebutkan: Fulan bin Fulan)', `(${namaFulan})`)
                      : DOA_TAHLIL_LIRBOYO.translation}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: DOA KHUSUSON */}
        {subTab === 'doa-khususon' && (
          <div className={`p-4 rounded-2xl border transition-colors space-y-4 ${getCardClass()}`}>
            <div className="text-center pb-3 border-b border-stone-200/50">
              <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900 uppercase">
                Doa Khususon
              </span>
              <h2 className="text-xl font-bold font-arabic mt-2 text-emerald-800 dark:text-emerald-300">
                {DOA_KHUSUSON_ARWAH.arabicTitle}
              </h2>
              <h3 className="text-xs font-bold font-display mt-1 text-stone-700 dark:text-stone-300">
                {DOA_KHUSUSON_ARWAH.title}
              </h3>
            </div>

            {/* Arabic */}
            <div
              className={`font-arabic text-right leading-loose py-2 whitespace-pre-line ${getArabicTextColor()}`}
              style={{ fontSize: `${arabicFontSize}px` }}
            >
              {DOA_KHUSUSON_ARWAH.arabic}
            </div>

            {/* Latin */}
            {showLatin && (
              <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200/40">
                <p className="text-xs sm:text-sm italic leading-relaxed text-emerald-900 dark:text-emerald-200 whitespace-pre-line">
                  {DOA_KHUSUSON_ARWAH.latin}
                </p>
              </div>
            )}

            {/* Translation */}
            {showTranslation && (
              <p className="text-xs sm:text-sm opacity-90 leading-relaxed whitespace-pre-line">
                {DOA_KHUSUSON_ARWAH.translation}
              </p>
            )}
          </div>
        )}

        {/* Sub-tab Navigation Footer Controls */}
        <div className="mt-6 p-3.5 rounded-2xl bg-emerald-950/20 dark:bg-emerald-950/60 border border-emerald-600/30 flex items-center justify-between gap-2 shadow-xs">
          <button
            onClick={handlePrevSubTab}
            disabled={ALL_SUB_TABS.indexOf(subTab) === 0}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              ALL_SUB_TABS.indexOf(subTab) === 0
                ? 'opacity-30 bg-stone-200/40 text-stone-400 cursor-not-allowed'
                : 'bg-white/90 dark:bg-emerald-900 text-[#09532e] dark:text-emerald-100 shadow-xs active:scale-95'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <div className="text-center">
            <span className="text-[11px] font-bold text-emerald-900 dark:text-emerald-200 block">
              {ALL_SUB_TABS.indexOf(subTab) + 1} / {ALL_SUB_TABS.length}
            </span>
            <span className="text-[10px] text-emerald-700/80 dark:text-emerald-400 block">
              Geser ◀ Kiri / Kanan ▶
            </span>
          </div>

          <button
            onClick={handleNextSubTab}
            disabled={ALL_SUB_TABS.indexOf(subTab) === ALL_SUB_TABS.length - 1}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              ALL_SUB_TABS.indexOf(subTab) === ALL_SUB_TABS.length - 1
                ? 'opacity-30 bg-stone-200/40 text-stone-400 cursor-not-allowed'
                : 'bg-[#09532e] hover:bg-[#073f22] text-white shadow-xs active:scale-95'
            }`}
          >
            <span>Selanjutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
