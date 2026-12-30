import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Check,
  Bookmark,
  BookmarkCheck,
  UserCheck,
  ArrowUp,
  Plus,
  Trash2,
  ListOrdered
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CANONICAL_TAHLIL_ITEMS, TahlilItem } from '../data/tahlilStandardData';
import {
  SURAT_YASIN_VERSES,
  SURAT_YASIN_BASMALAH
} from '../data/yasinData';
import { DOA_SETELAH_YASIN } from '../data/appData';
import {
  PreferensiMembacaModal,
  ReadingPreferences
} from './PreferensiMembacaModal';
import { useReadingFullscreen } from '../context/ReadingFullscreenContext';
import { useTextToSpeech, TtsTrackItem } from '../context/TextToSpeechContext';
import { TtsCardButton } from './TtsCardButton';
import { Volume2, Play, Maximize2, Minimize2, Sparkles } from 'lucide-react';

interface TahlilYasinViewProps {
  onBack: () => void;
}

type MainTab = 'tahlil' | 'yasin';

const DEFAULT_PREFERENCES: ReadingPreferences = {
  arabicFontSize: 26,
  latinFontSize: 14,
  showTransliterasi: false, // Default off as in Screenshot 1
  showTerjemah: false,      // Default off as in Screenshot 1
  selectedLanguage: 'Bahasa Indonesia',
  keepScreenOn: false,
};

export const TahlilYasinView: React.FC<TahlilYasinViewProps> = ({ onBack }) => {
  const [mainTab, setMainTab] = useState<MainTab>('tahlil');
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('left');
  const [isPreferensiOpen, setIsPreferensiOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  const { isFullScreen, toggleFullScreen, bindDoubleClick } = useReadingFullscreen();
  const { isItemPlaying, playPlaylist, isSupported: isTtsSupported } = useTextToSpeech();

  // Custom Fulan bin Fulan names for Hadlorot & Doa (single or numbered list)
  const [fulanList, setFulanList] = useState<string[]>(() => {
    try {
      const savedList = localStorage.getItem('mds_tahlil_fulan_list');
      if (savedList) {
        const parsed = JSON.parse(savedList);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      const singleOld = localStorage.getItem('mds_tahlil_nama_fulan');
      if (singleOld && singleOld.trim()) {
        // Migration: split by newlines if already contains multiple lines
        const lines = singleOld
          .split(/[\n,;]+/)
          .map((s) => s.replace(/^[0-9]+[\.\)\-]\s*/, '').trim())
          .filter(Boolean);
        return lines.length > 0 ? lines : [singleOld.trim()];
      }
    } catch {}
    return [];
  });
  const [isEditingFulan, setIsEditingFulan] = useState<boolean>(false);
  const [tempFulanText, setTempFulanText] = useState<string>('');

  // Repetition counters for wirid/dhikr
  const [counters, setCounters] = useState<Record<string, number>>({});

  // Bookmarks
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mds_tahlil_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Reading Preferences
  const [preferences, setPreferences] = useState<ReadingPreferences>(() => {
    try {
      const saved = localStorage.getItem('mds_reading_preferences');
      if (saved) {
        return { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) };
      }
    } catch {
      // fallback
    }
    return DEFAULT_PREFERENCES;
  });

  // Save preferences whenever changed
  const handleUpdatePreferences = (updated: Partial<ReadingPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...updated };
      try {
        localStorage.setItem('mds_reading_preferences', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // Keep screen on if requested
  useEffect(() => {
    let wakeLockSentinel: any = null;
    if (preferences.keepScreenOn && 'wakeLock' in navigator) {
      try {
        // @ts-ignore
        navigator.wakeLock.request('screen').then((lock: any) => {
          wakeLockSentinel = lock;
        }).catch(() => {});
      } catch {
        // ignore
      }
    }
    return () => {
      if (wakeLockSentinel) {
        try {
          wakeLockSentinel.release();
        } catch {}
      }
    };
  }, [preferences.keepScreenOn]);

  // Scroll listener for back to top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parse raw text into clean array of lines without leading bullet/number
  const parseFulanLines = (rawText: string): string[] => {
    return rawText
      .split('\n')
      .map((line) => line.trim())
      .map((line) => line.replace(/^[0-9]+[\.\)\-:\s]+\s*/, '').trim())
      .filter((line) => line.length > 0);
  };

  // Save nama Fulan list
  const handleSaveFulanList = (items: string[]) => {
    const cleanItems = items.filter((x) => x && x.trim().length > 0);
    setFulanList(cleanItems);
    try {
      localStorage.setItem('mds_tahlil_fulan_list', JSON.stringify(cleanItems));
      localStorage.setItem('mds_tahlil_nama_fulan', cleanItems.join('\n'));
    } catch {}
    setIsEditingFulan(false);
  };

  const handleStartEditingFulan = () => {
    // If we have items, prefill with numbered format:
    // 1. Nama 1
    // 2. Nama 2
    if (fulanList.length > 0) {
      setTempFulanText(fulanList.map((name, i) => `${i + 1}. ${name}`).join('\n'));
    } else {
      setTempFulanText('');
    }
    setIsEditingFulan(true);
  };

  // Switch tab with slide direction animation
  const switchTab = (newTab: MainTab) => {
    if (newTab === mainTab) return;
    setSlideDirection(newTab === 'yasin' ? 'left' : 'right');
    setMainTab(newTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && mainTab === 'yasin') {
        switchTab('tahlil');
      } else if (e.key === 'ArrowLeft' && mainTab === 'tahlil') {
        switchTab('yasin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mainTab]);

  // Tasbih Counter increment
  const handleIncrement = (id: string, max?: number) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(20); } catch {}
    }
    setCounters((prev) => {
      const current = prev[id] || 0;
      if (max && current >= max) {
        return { ...prev, [id]: 0 };
      }
      return { ...prev, [id]: current + 1 };
    });
  };

  const handleResetCounter = (id: string) => {
    setCounters((prev) => ({ ...prev, [id]: 0 }));
  };

  // Bookmark toggle
  const toggleBookmark = (key: string) => {
    let next: string[];
    if (bookmarks.includes(key)) {
      next = bookmarks.filter((b) => b !== key);
    } else {
      next = [...bookmarks, key];
    }
    setBookmarks(next);
    try {
      localStorage.setItem('mds_tahlil_bookmarks', JSON.stringify(next));
    } catch {}
  };

  // Format Arabic text with Fulan name replacement (rendered as a vertical numbered list)
  const formatArabic = (arabicText: string) => {
    if (!arabicText.includes('{FULAN}')) return arabicText;
    if (fulanList.length === 0) {
      return arabicText.replace(/\{FULAN\}/g, '(فُلَانْ بِنْ فُلَانْ)');
    }
    // Numbered list formatted line by line downwards:
    // \n1. Nama A\n2. Nama B
    const formattedList = fulanList
      .map((name, i) => `\n${i + 1}. [ ${name} ]`)
      .join('');
    return arabicText.replace(/\{FULAN\}/g, formattedList);
  };

  const formatLatin = (latinText: string) => {
    if (!latinText.includes('{FULAN}')) return latinText;
    if (fulanList.length === 0) {
      return latinText.replace(/\{FULAN\}/g, '(Fulan bin Fulan)');
    }
    const formattedList = fulanList
      .map((name, i) => `\n${i + 1}. (${name})`)
      .join('');
    return latinText.replace(/\{FULAN\}/g, formattedList);
  };

  const formatTranslation = (transText: string) => {
    if (!transText.includes('{FULAN}')) return transText;
    if (fulanList.length === 0) {
      return transText.replace(/\{FULAN\}/g, '(Fulan bin Fulan)');
    }
    const formattedList = fulanList
      .map((name, i) => `\n${i + 1}. ${name}`)
      .join('');
    return transText.replace(/\{FULAN\}/g, formattedList);
  };

  // Pre-built TTS playlists
  const tahlilPlaylist: TtsTrackItem[] = CANONICAL_TAHLIL_ITEMS.map((item, idx) => ({
    id: item.id,
    title: `Tahlil - Bacaan #${idx + 1}`,
    subtitle: item.repeat ? `Diulang ${item.repeat}x` : 'Tahlil MDS Rijalul Ansor',
    arabic: formatArabic(item.arabic),
    latin: item.latin ? formatLatin(item.latin) : undefined,
    translation: item.translation ? formatTranslation(item.translation) : undefined,
    repeat: item.repeat ? `${item.repeat}x` : undefined,
  }));

  const yasinPlaylist: TtsTrackItem[] = [
    {
      id: 'yasin-basmalah',
      title: 'Surat Yasin - Basmalah',
      subtitle: 'Surat Yasin',
      arabic: SURAT_YASIN_BASMALAH.arabic,
      latin: SURAT_YASIN_BASMALAH.latin,
      translation: SURAT_YASIN_BASMALAH.translation,
    },
    ...SURAT_YASIN_VERSES.map((verse) => ({
      id: `yasin-${verse.number}`,
      title: `Surat Yasin - Ayat ${verse.number}`,
      subtitle: 'Al-Qur\'an Surat Ke-36',
      arabic: verse.arabic,
      latin: verse.latin,
      translation: verse.translation,
    })),
    {
      id: 'yasin-doa',
      title: 'Doa Setelah Surat Yasin',
      subtitle: 'Penutup Surat Yasin',
      arabic: DOA_SETELAH_YASIN.arabic,
      latin: DOA_SETELAH_YASIN.latin,
      translation: DOA_SETELAH_YASIN.translation,
    },
  ];

  return (
    <div
      className="w-full min-h-full bg-white text-gray-900 flex flex-col antialiased selection:bg-emerald-600 selection:text-white"
      {...bindDoubleClick({
        onSwipeLeft: () => {
          if (mainTab === 'tahlil') switchTab('yasin');
        },
        onSwipeRight: () => {
          if (mainTab === 'yasin') switchTab('tahlil');
        },
      })}
    >
      {/* TOP NAVBAR - GREEN ISLAMIC THEME WITH SAFE-AREA INSET FOR ALL PHONE SCREENS */}
      <header className="sticky top-0 z-40 bg-[#06381e] text-white px-3 sm:px-4 pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5 flex items-center justify-between shadow-xs select-none transition-all">
        {/* Left: Back Arrow */}
        <button
          onClick={onBack}
          className="p-1 -ml-1 text-white hover:bg-white/10 rounded-full transition-colors active:scale-95"
          aria-label="Kembali ke Beranda"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Center: Segmented Toggle Pill [ Tahlil | Yasin ] */}
        <div className="flex items-center bg-[#042413] p-1 rounded-full border border-emerald-700/40">
          <button
            onClick={() => switchTab('tahlil')}
            className={`px-5 py-1 text-sm font-semibold rounded-full transition-all duration-200 ${
              mainTab === 'tahlil'
                ? 'bg-white text-[#06381e] font-bold shadow-xs'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Tahlil
          </button>
          <button
            onClick={() => switchTab('yasin')}
            className={`px-5 py-1 text-sm font-semibold rounded-full transition-all duration-200 ${
              mainTab === 'yasin'
                ? 'bg-white text-[#06381e] font-bold shadow-xs'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Yasin
          </button>
        </div>

        {/* Right Action Icons: aA Button & Fullscreen Toggle */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsPreferensiOpen(true)}
            className="px-2 py-1 text-white hover:bg-white/10 rounded-lg active:scale-95 transition-all flex items-center justify-center font-bold"
            aria-label="Pengaturan Font dan Tampilan"
            title="Preferensi Membaca"
          >
            <span className="font-serif text-lg leading-none tracking-tight font-semibold">aA</span>
          </button>

          <button
            onClick={() => toggleFullScreen()}
            className="p-1.5 text-white hover:bg-white/10 rounded-full active:scale-95 transition-all"
            aria-label="Mode Layar Penuh"
            title={isFullScreen ? 'Keluar Layar Penuh (atau ketuk 2x)' : 'Mode Layar Penuh (atau ketuk 2x)'}
          >
            {isFullScreen ? (
              <Minimize2 className="w-5 h-5 text-amber-300 stroke-[2.2]" />
            ) : (
              <Maximize2 className="w-5 h-5 text-white stroke-[2.2]" />
            )}
          </button>
        </div>
      </header>

      {/* SUB-HEADER / KHUSUSON BANNER (NUMBERED LIST SUPPORT) */}
      <div className="bg-emerald-50/80 border-b border-emerald-100/90 px-3.5 py-2 text-xs text-emerald-950">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <UserCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span className="text-emerald-700 font-bold whitespace-nowrap">Khususon:</span>
            {fulanList.length === 0 ? (
              <span className="italic text-emerald-700/80 truncate">
                (Alm/Almh Fulan bin Fulan)
              </span>
            ) : fulanList.length === 1 ? (
              <span className="font-bold text-emerald-950 truncate">
                1. {fulanList[0]}
              </span>
            ) : (
              <span className="font-bold text-emerald-950 truncate">
                {fulanList.length} Nama Ahli Kubur (1 s/d {fulanList.length})
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => {
                if (isEditingFulan) {
                  setIsEditingFulan(false);
                } else {
                  handleStartEditingFulan();
                }
              }}
              className="text-[11px] text-[#06381e] hover:text-emerald-800 font-bold px-2 py-0.5 rounded-full hover:bg-emerald-100/70 border border-emerald-300/60 transition-colors"
            >
              {isEditingFulan ? 'Tutup' : fulanList.length > 0 ? 'Edit Daftar' : '+ Tulis Nama'}
            </button>
          </div>
        </div>

        {/* If multiple names are saved, show preview pill badges berbaris */}
        {fulanList.length > 1 && !isEditingFulan && (
          <div className="mt-1.5 pt-1.5 border-t border-emerald-100 flex flex-col gap-1 max-h-36 overflow-y-auto no-scrollbar">
            {fulanList.map((name, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-[11px] text-emerald-900 bg-white/70 px-2 py-0.5 rounded-md border border-emerald-200/50"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-600 text-white font-mono font-bold text-[9px] flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="font-semibold truncate">{name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MULTI-LINE NUMBERED KHUSUSON INPUT MODAL / PANEL */}
      {isEditingFulan && (
        <div className="bg-white border-b-2 border-emerald-500/40 px-4 py-3.5 shadow-sm animate-in slide-in-from-top-1 duration-150">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
              <ListOrdered className="w-4 h-4 text-emerald-700" />
              <span>Daftar Nama Khususon (Nomor 1 dan seterusnya ke bawah)</span>
            </span>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono">
              1 baris = 1 nama
            </span>
          </div>

          <p className="text-[11px] text-gray-500 mb-2 leading-relaxed">
            Ketik nama ahli kubur baris demi baris. Nomor urut otomatis disusun rapi dari nomor 1 ke bawah.
          </p>

          <textarea
            rows={5}
            value={tempFulanText}
            onChange={(e) => setTempFulanText(e.target.value)}
            placeholder={`1. Alm. H. Ahmad bin Shalih\n2. Almh. Hj. Siti Fatimah binti Usman\n3. Alm. Fulan bin Fulan`}
            className="w-full px-3 py-2 rounded-xl border border-emerald-300 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#06381e] font-sans leading-relaxed resize-y"
            autoFocus
          />

          <div className="flex items-center justify-between gap-2 mt-2.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const currentLines = parseFulanLines(tempFulanText);
                  const nextNum = currentLines.length + 1;
                  setTempFulanText((prev) => (prev.trim() ? `${prev.trim()}\n${nextNum}. ` : `${nextNum}. `));
                }}
                className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#06381e] font-semibold text-[11px] flex items-center gap-1 border border-emerald-200 transition-colors"
                title="Tambah baris baru"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Baris</span>
              </button>

              {fulanList.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    handleSaveFulanList([]);
                    setTempFulanText('');
                  }}
                  className="px-2 py-1 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg flex items-center gap-1 transition-colors"
                  title="Hapus semua nama"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Hapus Semua</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsEditingFulan(false)}
                className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 font-medium text-xs hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  const parsed = parseFulanLines(tempFulanText);
                  handleSaveFulanList(parsed);
                }}
                className="px-4 py-1.5 rounded-lg bg-[#06381e] hover:bg-emerald-900 text-white font-bold text-xs shadow-xs active:scale-95 transition-transform"
              >
                Simpan Urutan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode Layar Penuh & Geser Tips Banner */}
      <div className="px-4 py-1.5 bg-emerald-50/90 border-b border-emerald-100/90 flex items-center justify-between text-[11px] text-[#06381e] select-none">
        <span className="flex items-center gap-1.5 font-medium truncate">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span className="truncate">
            Ketuk 2x {isFullScreen ? 'keluar' : 'Layar Penuh'} • Geser ◀ Kiri / Kanan ▶ ganti bacaan
          </span>
        </span>
        <button
          onClick={() => toggleFullScreen()}
          className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-700/10 hover:bg-emerald-700/20 text-[#06381e] underline ml-2"
        >
          {isFullScreen ? 'Mode Normal' : 'Layar Penuh'}
        </button>
      </div>

      {/* SWIPEABLE MAIN CONTENT AREA */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-5">
        <AnimatePresence mode="wait" initial={false}>
          {mainTab === 'tahlil' ? (
            <motion.div
              key="tahlil-content"
              initial={{ opacity: 0, x: slideDirection === 'left' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'left' ? 20 : -20 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="space-y-0"
            >
              {/* Audio Tahlil Play All Header */}
              {isTtsSupported && (
                <div className="mb-4 p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-emerald-950 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-700" />
                    <span>Audio Tahlil ({CANONICAL_TAHLIL_ITEMS.length} Bacaan)</span>
                  </span>
                  <button
                    onClick={() => playPlaylist(tahlilPlaylist, 0)}
                    className="px-3 py-1 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs active:scale-95 transition-all"
                    title="Putar seluruh urutan bacaan Tahlil secara berurutan"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Putar Semua Tahlil</span>
                  </button>
                </div>
              )}

              {CANONICAL_TAHLIL_ITEMS.map((item, idx) => {
                const count = counters[item.id] || 0;
                const isBookmarked = bookmarks.includes(item.id);
                const isLast = idx === CANONICAL_TAHLIL_ITEMS.length - 1;
                const isCurrentPlaying = isItemPlaying(item.id);

                const trackItem: TtsTrackItem = {
                  id: item.id,
                  title: `Tahlil #${idx + 1}`,
                  subtitle: item.repeat ? `Diulang ${item.repeat}x` : 'Tahlil MDS Rijalul Ansor',
                  arabic: formatArabic(item.arabic),
                  latin: item.latin ? formatLatin(item.latin) : undefined,
                  translation: item.translation ? formatTranslation(item.translation) : undefined,
                  repeat: item.repeat ? `${item.repeat}x` : undefined,
                };

                return (
                  <article
                    key={item.id}
                    className={`py-3 px-3 rounded-2xl transition-all duration-200 ${
                      isCurrentPlaying
                        ? 'bg-emerald-50/90 ring-2 ring-emerald-500/50 shadow-xs mb-2'
                        : 'hover:bg-gray-50/60'
                    }`}
                  >
                    {/* Item Top Action Bar with TTS, Repeat, and Bookmark */}
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full font-mono">
                        #{idx + 1}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {item.repeat && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/60 font-mono">
                            {item.repeat}×
                          </span>
                        )}

                        <TtsCardButton
                          compact
                          item={trackItem}
                          playlist={tahlilPlaylist}
                        />

                        <button
                          onClick={() => toggleBookmark(item.id)}
                          className="p-1 text-gray-300 hover:text-amber-500 transition-colors"
                          title="Bookmark"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                          ) : (
                            <Bookmark className="w-4 h-4 text-gray-300" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Arabic Text - Clean, Spacious, Crisp Harakat with Multi-line Support */}
                    <div
                      className="font-arabic font-bold text-gray-950 text-right leading-[2.4] tracking-normal select-text whitespace-pre-line"
                      dir="rtl"
                      style={{
                        fontSize: `${preferences.arabicFontSize}px`,
                        lineHeight: 2.35,
                      }}
                    >
                      {formatArabic(item.arabic)}
                    </div>

                    {/* Transliterasi Latin (Shown if enabled in Preferensi Membaca) */}
                    {preferences.showTransliterasi && item.latin && (
                      <p
                        className="text-emerald-800 italic mt-2.5 text-left leading-relaxed select-text whitespace-pre-line"
                        dir="ltr"
                        style={{ fontSize: `${preferences.latinFontSize}px` }}
                      >
                        {formatLatin(item.latin)}
                      </p>
                    )}

                    {/* Terjemah Indonesia (Shown if enabled in Preferensi Membaca) */}
                    {preferences.showTerjemah && item.translation && (
                      <p
                        className="text-gray-700 mt-1.5 text-left leading-relaxed select-text whitespace-pre-line"
                        dir="ltr"
                        style={{ fontSize: `${preferences.latinFontSize}px` }}
                      >
                        {formatTranslation(item.translation)}
                      </p>
                    )}

                    {/* Interactive Tasbih Counter for repetitive dhikr */}
                    {item.repeat && item.repeat > 1 && (
                      <div className="mt-3 pt-2 flex items-center justify-between text-xs border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleResetCounter(item.id)}
                            className="text-gray-400 hover:text-gray-600 p-1 flex items-center gap-1 text-[11px]"
                            title="Reset Hitungan"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Reset</span>
                          </button>
                          <span className="text-[11px] text-gray-400">
                            Target: {item.repeat}×
                          </span>
                        </div>

                        <button
                          onClick={() => handleIncrement(item.id, item.repeat)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 ${
                            count >= (item.repeat || 1)
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                          }`}
                        >
                          <span>Ketuk:</span>
                          <span className="font-mono font-bold">
                            {count} / {item.repeat}
                          </span>
                        </button>
                      </div>
                    )}

                    {/* Divider Line Matching Screenshot 1 */}
                    {!isLast && !isCurrentPlaying && <hr className="border-t border-gray-200 mt-4 mb-1" />}
                  </article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="yasin-content"
              initial={{ opacity: 0, x: slideDirection === 'left' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'left' ? -20 : 20 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="space-y-0"
            >
              {/* Audio Yasin Play All Header */}
              {isTtsSupported && (
                <div className="mb-4 p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-emerald-950 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-emerald-700" />
                    <span>Murottal Audio Yasin (83 Ayat + Doa)</span>
                  </span>
                  <button
                    onClick={() => playPlaylist(yasinPlaylist, 0)}
                    className="px-3 py-1 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs active:scale-95 transition-all"
                    title="Putar seluruh Surat Yasin dari ayat 1 sampai selesai"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Putar Surat Yasin</span>
                  </button>
                </div>
              )}

              {/* Basmalah */}
              <div
                className={`py-4 text-center rounded-2xl transition-all duration-200 ${
                  isItemPlaying('yasin-basmalah')
                    ? 'bg-emerald-50/90 ring-2 ring-emerald-500/50 shadow-xs'
                    : ''
                }`}
              >
                <div className="flex justify-end mb-1 px-2">
                  <TtsCardButton
                    compact
                    item={{
                      id: 'yasin-basmalah',
                      title: 'Surat Yasin - Basmalah',
                      subtitle: 'Surat Yasin',
                      arabic: SURAT_YASIN_BASMALAH.arabic,
                      latin: SURAT_YASIN_BASMALAH.latin,
                      translation: SURAT_YASIN_BASMALAH.translation,
                    }}
                    playlist={yasinPlaylist}
                  />
                </div>
                <p
                  className="font-arabic font-bold text-gray-950 text-center leading-loose"
                  dir="rtl"
                  style={{
                    fontSize: `${preferences.arabicFontSize + 2}px`,
                  }}
                >
                  {SURAT_YASIN_BASMALAH.arabic}
                </p>
                {preferences.showTransliterasi && (
                  <p
                    className="text-emerald-800 italic mt-2 text-center"
                    style={{ fontSize: `${preferences.latinFontSize}px` }}
                  >
                    {SURAT_YASIN_BASMALAH.latin}
                  </p>
                )}
                {preferences.showTerjemah && (
                  <p
                    className="text-gray-700 mt-1 text-center"
                    style={{ fontSize: `${preferences.latinFontSize}px` }}
                  >
                    {SURAT_YASIN_BASMALAH.translation}
                  </p>
                )}
              </div>

              <hr className="border-t border-gray-200 mb-2" />

              {/* Verses 1 to 83 */}
              {SURAT_YASIN_VERSES.map((verse) => {
                const verseTrackId = `yasin-${verse.number}`;
                const isVersePlaying = isItemPlaying(verseTrackId);

                const trackItem: TtsTrackItem = {
                  id: verseTrackId,
                  title: `Surat Yasin - Ayat ${verse.number}`,
                  subtitle: 'Al-Qur\'an Surat Ke-36',
                  arabic: verse.arabic,
                  latin: verse.latin,
                  translation: verse.translation,
                };

                return (
                  <article
                    key={verseTrackId}
                    className={`py-3 px-3 rounded-2xl transition-all duration-200 ${
                      isVersePlaying
                        ? 'bg-emerald-50/90 ring-2 ring-emerald-500/50 shadow-xs mb-2'
                        : 'hover:bg-gray-50/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3" dir="rtl">
                      {/* Arabic Text with Verse Number */}
                      <div
                        className="font-arabic font-bold text-gray-950 text-right leading-[2.4] tracking-normal select-text flex-1"
                        style={{
                          fontSize: `${preferences.arabicFontSize}px`,
                          lineHeight: 2.35,
                        }}
                      >
                        {verse.arabic}{' '}
                        <span
                          dir="ltr"
                          className="inline-flex items-center justify-center font-mono font-medium text-xs text-emerald-900 bg-emerald-50/80 rounded-full border border-emerald-200/80 w-6 h-6 mr-1 align-middle select-none"
                        >
                          {verse.number}
                        </span>
                      </div>

                      {/* Verse Audio Play Trigger */}
                      <div dir="ltr" className="shrink-0 pt-1">
                        <TtsCardButton
                          compact
                          item={trackItem}
                          playlist={yasinPlaylist}
                        />
                      </div>
                    </div>

                    {/* Transliterasi Latin */}
                    {preferences.showTransliterasi && (
                      <p
                        className="text-emerald-800 italic mt-2.5 text-left leading-relaxed select-text"
                        dir="ltr"
                        style={{ fontSize: `${preferences.latinFontSize}px` }}
                      >
                        {verse.latin}
                      </p>
                    )}

                    {/* Terjemah Indonesia */}
                    {preferences.showTerjemah && (
                      <p
                        className="text-gray-700 mt-1.5 text-left leading-relaxed select-text"
                        dir="ltr"
                        style={{ fontSize: `${preferences.latinFontSize}px` }}
                      >
                        {verse.translation}
                      </p>
                    )}

                    {/* Divider Line */}
                    {!isVersePlaying && <hr className="border-t border-gray-200 mt-4 mb-0.5" />}
                  </article>
                );
              })}

              {/* DOA SETELAH YASIN */}
              <div
                className={`mt-8 pt-6 pb-10 rounded-2xl transition-all duration-200 ${
                  isItemPlaying('yasin-doa')
                    ? 'bg-emerald-50/90 ring-2 ring-emerald-500/50 p-4 shadow-xs'
                    : ''
                }`}
              >
                <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100 text-center mb-6 relative">
                  <div className="absolute top-3 right-3">
                    <TtsCardButton
                      item={{
                        id: 'yasin-doa',
                        title: 'Doa Setelah Surat Yasin',
                        subtitle: 'Penutup Surat Yasin',
                        arabic: DOA_SETELAH_YASIN.arabic,
                        latin: DOA_SETELAH_YASIN.latin,
                        translation: DOA_SETELAH_YASIN.translation,
                      }}
                      playlist={yasinPlaylist}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
                    Penutup Surat Yasin
                  </span>
                  <h3 className="font-arabic font-bold text-xl text-emerald-950 mt-3">
                    {DOA_SETELAH_YASIN.arabicTitle}
                  </h3>
                  <h4 className="text-xs font-semibold text-gray-700 mt-1">
                    {DOA_SETELAH_YASIN.title}
                  </h4>
                </div>

                <div
                  className="font-arabic font-bold text-gray-950 text-right leading-[2.4] select-text whitespace-pre-line"
                  dir="rtl"
                  style={{
                    fontSize: `${preferences.arabicFontSize}px`,
                    lineHeight: 2.35,
                  }}
                >
                  {DOA_SETELAH_YASIN.arabic}
                </div>

                {preferences.showTransliterasi && (
                  <div className="mt-4 p-4 rounded-xl bg-gray-50 border border-gray-200/70">
                    <span className="text-xs font-bold text-gray-700 block mb-1">
                      Transliterasi Latin:
                    </span>
                    <p
                      className="text-emerald-800 italic leading-relaxed whitespace-pre-line text-left"
                      dir="ltr"
                      style={{ fontSize: `${preferences.latinFontSize}px` }}
                    >
                      {DOA_SETELAH_YASIN.latin}
                    </p>
                  </div>
                )}

                {preferences.showTerjemah && (
                  <div className="mt-3 p-4 rounded-xl bg-gray-50 border border-gray-200/70">
                    <span className="text-xs font-bold text-gray-700 block mb-1">
                      Terjemahan Indonesia:
                    </span>
                    <p
                      className="text-gray-700 leading-relaxed whitespace-pre-line text-left"
                      dir="ltr"
                      style={{ fontSize: `${preferences.latinFontSize}px` }}
                    >
                      {DOA_SETELAH_YASIN.translation}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* SWIPE GUIDANCE FOOTER BAR */}
      <footer className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-xs border-t border-gray-200 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] px-4 flex items-center justify-between text-xs text-gray-500 shadow-sm">
        <button
          onClick={() => switchTab('tahlil')}
          className={`flex items-center gap-1 font-semibold px-3 py-1.5 rounded-full transition-colors ${
            mainTab === 'tahlil'
              ? 'bg-[#06381e] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Tahlil</span>
        </button>

        <span className="text-[11px] text-gray-400 select-none">
          Geser layar ◀ Kiri / Kanan ▶
        </span>

        <button
          onClick={() => switchTab('yasin')}
          className={`flex items-center gap-1 font-semibold px-3 py-1.5 rounded-full transition-colors ${
            mainTab === 'yasin'
              ? 'bg-[#06381e] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <span>Yasin</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </footer>

      {/* FLOATING SCROLL TO TOP BUTTON */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom))] right-4 z-40 p-2.5 rounded-full bg-[#06381e] text-white shadow-lg hover:bg-emerald-900 active:scale-95 transition-all"
          aria-label="Kembali ke atas"
        >
          <ArrowUp className="w-4 h-4 stroke-[2.5]" />
        </button>
      )}

      {/* PREFERENSI MEMBACA MODAL - EXACTLY MATCHING SCREENSHOT 2 */}
      <PreferensiMembacaModal
        isOpen={isPreferensiOpen}
        onClose={() => setIsPreferensiOpen(false)}
        preferences={preferences}
        onUpdatePreferences={handleUpdatePreferences}
      />
    </div>
  );
};
