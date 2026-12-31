import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  List,
  BookOpen,
  ScrollText,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Bookmark,
  BookmarkCheck,
  Maximize2,
  Minimize2,
  Info,
  X,
  Sun,
  Moon,
  Sparkles,
  FileText,
  Volume2,
  Pause,
} from 'lucide-react';
import {
  DIBAI_MANUSCRIPT_META,
  DIBAI_MANUSCRIPT_SECTIONS,
  getDibaiPageImage,
  getDibaiBookPage,
  getActiveDibaiSectionForPage,
  toArabicDigits,
} from '../data/dibaiManuskripData';
import { useReadingFullscreen } from '../context/ReadingFullscreenContext';
import { useMaulidAudio } from '../context/MaulidAudioContext';
import { getDibaiAudioChapterForManuscriptPage } from '../data/dibaiAudioData';
import { MaulidAudioChapter } from '../data/maulidAudioTracks';
import { MaulidAudioPlayer } from './MaulidAudioPlayer';
import { MushafPageFlip, MushafPageFlipHandle } from './MushafPageFlip';

interface MaulidDibaiManuskripViewProps {
  onBack: () => void;
  initialPage?: number | null;
  onSwitchToDigital?: () => void;
}

type ViewScreen = 'cover' | 'reader';
type ReadMode = 'page' | 'scroll';
type PaperTheme = 'light' | 'sepia' | 'night';

const STORAGE_LAST_PAGE = 'mds_dibai_manuskrip_last_page';
const STORAGE_BOOKMARKS = 'mds_dibai_manuskrip_bookmarks';
const STORAGE_READ_MODE = 'mds_dibai_manuskrip_mode';
const STORAGE_THEME = 'mds_dibai_manuskrip_theme';

export const MaulidDibaiManuskripView: React.FC<MaulidDibaiManuskripViewProps> = ({
  onBack,
  initialPage = null,
  onSwitchToDigital,
}) => {
  const [screen, setScreen] = useState<ViewScreen>(initialPage ? 'reader' : 'cover');
  const [currentPage, setCurrentPage] = useState<number>(() => {
    if (initialPage && initialPage >= 1 && initialPage <= DIBAI_MANUSCRIPT_META.totalPages) {
      return initialPage;
    }
    try {
      const saved = parseInt(localStorage.getItem(STORAGE_LAST_PAGE) || '1', 10);
      return Number.isFinite(saved) && saved >= 1 && saved <= DIBAI_MANUSCRIPT_META.totalPages
        ? saved
        : 1;
    } catch {
      return 1;
    }
  });
  const [hasSavedProgress, setHasSavedProgress] = useState<boolean>(() => {
    try {
      const saved = parseInt(localStorage.getItem(STORAGE_LAST_PAGE) || '0', 10);
      return saved > 1 && saved <= DIBAI_MANUSCRIPT_META.totalPages;
    } catch {
      return false;
    }
  });
  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [readMode, setReadMode] = useState<ReadMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_READ_MODE);
      return saved === 'scroll' ? 'scroll' : 'page';
    } catch {
      return 'page';
    }
  });
  const [paperTheme, setPaperTheme] = useState<PaperTheme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      return saved === 'sepia' || saved === 'night' ? saved : 'light';
    } catch {
      return 'light';
    }
  });
  const [zoom, setZoom] = useState<number>(1);
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);
  const [tocFilter, setTocFilter] = useState<'all' | 'pembuka' | 'inti' | 'penutup' | 'bookmarks'>('all');

  const { isFullScreen, toggleFullScreen, bindDoubleClick } = useReadingFullscreen();
  const {
    activeTrackId,
    isPlaying: isMaulidPlaying,
    hasStarted: isMaulidStarted,
    activeChapter: activeAudioChapter,
    togglePlay: toggleMaulidPlay,
  } = useMaulidAudio();
  const isDibaiPlaying = activeTrackId === 'dibai' && isMaulidPlaying;
  const isDibaiStarted = activeTrackId === 'dibai' && isMaulidStarted;
  const [showAudioStrip, setShowAudioStrip] = useState<boolean>(isDibaiStarted);
  const [autoFollowAudio, setAutoFollowAudio] = useState<boolean>(false);

  const currentAudioChapter = getDibaiAudioChapterForManuscriptPage(currentPage);

  const mushafRef = useRef<MushafPageFlipHandle | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pageElementRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // If opened with an explicit page (e.g. from digital version), jump directly
  useEffect(() => {
    if (initialPage && initialPage >= 1 && initialPage <= DIBAI_MANUSCRIPT_META.totalPages) {
      setCurrentPage(initialPage);
      setScreen('reader');
      setZoom(1);
    }
  }, [initialPage]);

  // Persist last read page
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LAST_PAGE, String(currentPage));
      if (currentPage > 1) setHasSavedProgress(true);
    } catch {
      // ignore storage errors
    }
  }, [currentPage]);

  // Persist reading mode & theme
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_READ_MODE, readMode);
    } catch {
      // ignore
    }
  }, [readMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_THEME, paperTheme);
    } catch {
      // ignore
    }
  }, [paperTheme]);

  // Keyboard navigation in Mushaf flip mode
  useEffect(() => {
    if (screen !== 'reader' || readMode !== 'page') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        mushafRef.current?.flipPrev();
      } else if (e.key === 'ArrowLeft') {
        mushafRef.current?.flipNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [screen, readMode]);

  const scrollToPage = useCallback((pageNum: number) => {
    const el = pageElementRefs.current[pageNum];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Preload adjacent pages (-2..+2) for instant zero-flash mushaf curls
  useEffect(() => {
    if (screen !== 'reader') return;
    const neighbors = [
      currentPage - 2,
      currentPage - 1,
      currentPage + 1,
      currentPage + 2,
    ].filter((p) => p >= 1 && p <= DIBAI_MANUSCRIPT_META.totalPages);
    neighbors.forEach((p) => {
      const img = new Image();
      img.src = getDibaiPageImage(p);
    });
  }, [screen, currentPage]);

  // Track visible page in vertical scroll mode
  useEffect(() => {
    if (screen !== 'reader' || readMode !== 'scroll') return;
    const observer = new IntersectionObserver(
      (entries) => {
        let bestPage: number | null = null;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const num = parseInt(entry.target.getAttribute('data-page') || '0', 10);
            if (num >= 1) {
              bestRatio = entry.intersectionRatio;
              bestPage = num;
            }
          }
        });
        if (bestPage !== null) {
          setCurrentPage(bestPage);
        }
      },
      { threshold: [0.35, 0.6, 0.85] }
    );

    Object.values(pageElementRefs.current).forEach((el) => {
      if (el instanceof Element) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [screen, readMode]);

  const openPage = (pageNum: number, modeOverride?: ReadMode) => {
    const target = Math.max(1, Math.min(DIBAI_MANUSCRIPT_META.totalPages, pageNum));
    const nextMode = modeOverride ?? readMode;
    setCurrentPage(target);
    setZoom(1);
    setScreen('reader');
    setIsTocOpen(false);
    if (nextMode === 'scroll') {
      setTimeout(() => scrollToPage(target), 80);
    }
  };

  // Auto-follow mushaf page when Ad-Diba'i MP3 progresses to another section
  useEffect(() => {
    if (
      screen !== 'reader' ||
      !autoFollowAudio ||
      !isDibaiPlaying ||
      !activeAudioChapter.manuscriptPage
    ) {
      return;
    }
    const target = activeAudioChapter.manuscriptPage;
    if (target !== currentPage && getDibaiAudioChapterForManuscriptPage(currentPage).id !== activeAudioChapter.id) {
      setCurrentPage(target);
      setZoom(1);
      if (readMode === 'scroll') {
        scrollToPage(target);
      }
    }
  }, [screen, autoFollowAudio, isDibaiPlaying, activeAudioChapter, currentPage, readMode, scrollToPage]);

  const handleJumpToAudioPage = (ch: MaulidAudioChapter) => {
    if (ch.manuscriptPage) {
      openPage(ch.manuscriptPage);
    }
  };

  const toggleBookmark = (pageNum: number) => {
    setBookmarks((prev) => {
      const next = prev.includes(pageNum)
        ? prev.filter((p) => p !== pageNum)
        : [...prev, pageNum].sort((a, b) => a - b);
      try {
        localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handlePrevPage = () => {
    if (currentPage <= 1) return;
    if (readMode === 'page') {
      setZoom(1);
      mushafRef.current?.flipPrev();
    } else {
      const target = currentPage - 1;
      setCurrentPage(target);
      scrollToPage(target);
    }
  };

  const handleNextPage = () => {
    if (currentPage >= DIBAI_MANUSCRIPT_META.totalPages) return;
    if (readMode === 'page') {
      setZoom(1);
      mushafRef.current?.flipNext();
    } else {
      const target = currentPage + 1;
      setCurrentPage(target);
      scrollToPage(target);
    }
  };

  const cycleTheme = () => {
    setPaperTheme((prev) =>
      prev === 'light' ? 'sepia' : prev === 'sepia' ? 'night' : 'light'
    );
  };

  const imageFilterClass =
    paperTheme === 'sepia'
      ? 'sepia-[.28] contrast-[1.03] brightness-[0.96]'
      : paperTheme === 'night'
      ? 'invert-[.88] hue-rotate-180 contrast-[1.08] brightness-[0.9]'
      : 'contrast-[1.03]';

  const bgSurfaceClass =
    paperTheme === 'night'
      ? 'bg-[#121210] text-stone-100'
      : paperTheme === 'sepia'
      ? 'bg-[#efe5d0] text-[#2f2618]'
      : 'bg-[#f4f1ea] text-stone-900';

  const activeSection = getActiveDibaiSectionForPage(currentPage);
  const currentBookPage = getDibaiBookPage(currentPage);
  const isCurrentBookmarked = bookmarks.includes(currentPage);

  // ========================================================
  // SCREEN 1: SAMPUL & DAFTAR ISI MANUSKRIP MAULID AD-DIBA'I
  // ========================================================
  if (screen === 'cover') {
    return (
      <div className="min-h-full bg-[#faf6ed] text-stone-900 flex flex-col font-sans pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
        {/* Header Hijau Tua Islami */}
        <header className="sticky top-0 z-30 bg-[#06381e] text-white px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 flex items-center gap-3 shadow-md">
          <button
            id="btn-back-dibai-manuskrip-cover"
            onClick={onBack}
            className="p-1.5 -ml-1 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
            aria-label="Kembali ke Bacaan MDS"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.3]" />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="font-bold text-sm sm:text-base leading-tight truncate">
              Maulid Ad-Diba’i (Manuskrip Asli)
            </h1>
            <p className="text-[11px] text-emerald-200/90 truncate">
              Scan Kitab Asli • 38 Halaman Lengkap Offline
            </p>
          </div>
          <button
            onClick={() => setIsInfoOpen(true)}
            className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
            aria-label="Info Manuskrip"
            title="Informasi Naskah & PDF"
          >
            <Info className="w-5 h-5 stroke-[2.1]" />
          </button>
        </header>

        <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-5 space-y-5">
          {/* Hero Cover Card */}
          <div className="rounded-3xl overflow-hidden bg-gradient-to-b from-[#06381e] via-[#094c2a] to-[#042815] shadow-xl border border-amber-500/40 text-white">
            <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-4 p-4 sm:p-5 items-center">
              <div className="mx-auto sm:mx-0 w-44 sm:w-full aspect-square rounded-2xl overflow-hidden flex items-center justify-center p-2 bg-[radial-gradient(circle,#0d6033_0%,#032011_100%)] shadow-2xl border border-amber-400/50">
                <img
                  src={DIBAI_MANUSCRIPT_META.coverImage}
                  alt="Lambang Kitab Maulid Ad-Diba'i"
                  className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="text-center sm:text-left space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[10px] font-bold tracking-wider uppercase">
                  <Sparkles className="w-3 h-3" />
                  <span>Efek Membuka Mushaf 3D</span>
                </div>

                <div>
                  <p className="font-arabic text-2xl sm:text-3xl font-bold text-amber-300 leading-relaxed">
                    {DIBAI_MANUSCRIPT_META.arabicTitle}
                  </p>
                  <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                    Kitab Maulid Ad-Diba’i
                  </h2>
                  <p className="text-xs text-emerald-100/85 mt-0.5">
                    Karya {DIBAI_MANUSCRIPT_META.author}
                  </p>
                </div>

                <p className="text-[11.5px] text-emerald-100/80 leading-relaxed">
                  Scan asli 38 halaman lengkap dari kitab <em>Majmu‘ah Al-Mawalid</em> (Salsabil
                  Indonesia): Sholawat Pembuka (hlm. ٢–٤), teks penuh Maulid Ad-Diba’i &amp;
                  Mahallul Qiyam (hlm. ٥–٣٣), Doa Penutup (hlm. ٣٤–٣٧), hingga{' '}
                  <em>Thala‘al Badru ‘Alainâ</em> (hlm. ٣٨).
                </p>

                {/* Primary CTA buttons */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                  {hasSavedProgress && (
                    <button
                      onClick={() => openPage(currentPage)}
                      className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#06381e] font-extrabold text-xs shadow-md active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>
                        Lanjutkan (Hlm. {currentPage}/{DIBAI_MANUSCRIPT_META.totalPages})
                      </span>
                    </button>
                  )}

                  <button
                    id="btn-start-dibai-manuskrip"
                    onClick={() => openPage(2)}
                    className={`px-4 py-2 rounded-xl font-bold text-xs shadow-md active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 ${
                      hasSavedProgress
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : 'bg-amber-400 hover:bg-amber-300 text-[#06381e]'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Mulai Baca (Hlm. ٢)</span>
                  </button>

                  <button
                    onClick={() => openPage(21)}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs active:scale-95 transition-all cursor-pointer"
                  >
                    Mahallul Qiyam
                  </button>

                  {onSwitchToDigital && (
                    <button
                      onClick={onSwitchToDigital}
                      className="px-3.5 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-950/80 border border-emerald-400/35 text-emerald-100 font-semibold text-xs active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Versi Digital</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Footer bar */}
            <div className="px-4 py-2.5 bg-black/25 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-emerald-100/90">
              <span className="font-mono">
                38 Lembar Scan • Offline &amp; Efek Mushaf
              </span>
              <span className="font-semibold text-amber-300/95">
                Siap Dibaca Lengkap
              </span>
            </div>
          </div>

          {/* Authentic Majelis MP3 Audio Player (Offline-ready) */}
          <MaulidAudioPlayer
            trackId="dibai"
            variant="card"
            onJumpToChapter={handleJumpToAudioPage}
          />

          {/* Saved Bookmarks Quick Row */}
          {bookmarks.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#e2d8c7] p-3.5 shadow-2xs space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#06381e]">
                <BookmarkCheck className="w-4 h-4 text-amber-500" />
                <span>Penanda Halaman Tersimpan ({bookmarks.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {bookmarks.map((p) => (
                  <button
                    key={p}
                    onClick={() => openPage(p)}
                    className="px-3 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300/70 text-amber-950 text-[11px] font-bold font-mono cursor-pointer transition-colors"
                  >
                    Hlm. {p} (Kitab {toArabicDigits(getDibaiBookPage(p))})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Daftar Isi Lengkap */}
          <div className="bg-white rounded-2xl border border-[#e2d8c7] shadow-2xs overflow-hidden">
            <div className="px-4 py-3 bg-[#f5efe1] border-b border-[#e5dac4] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <List className="w-4 h-4 text-[#06381e]" />
                <h3 className="font-bold text-xs sm:text-sm text-[#06381e]">
                  Daftar Isi Maulid Ad-Diba’i
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#6b5f4d] bg-white/80 px-2 py-0.5 rounded-full border border-[#ded3be]">
                {DIBAI_MANUSCRIPT_SECTIONS.length} Bagian
              </span>
            </div>

            <div className="divide-y divide-[#f0e9da]">
              {/* Group 1: Pembuka */}
              <div className="px-4 py-2 bg-emerald-50/60 text-[10px] font-extrabold uppercase tracking-wider text-emerald-900">
                Sampul &amp; Sholawat Pembuka (Hlm. ١–٤)
              </div>
              {DIBAI_MANUSCRIPT_SECTIONS.filter((s) => s.group === 'pembuka').map((sec) => (
                <TocRow key={sec.id} sec={sec} onOpen={() => openPage(sec.pdfPage)} />
              ))}

              {/* Group 2: Inti */}
              <div className="px-4 py-2 bg-emerald-50/60 text-[10px] font-extrabold uppercase tracking-wider text-emerald-900">
                Inti — Maulid Ad-Diba’i (Hlm. ٥–٣٣)
              </div>
              {DIBAI_MANUSCRIPT_SECTIONS.filter((s) => s.group === 'inti').map((sec) => (
                <TocRow key={sec.id} sec={sec} onOpen={() => openPage(sec.pdfPage)} />
              ))}

              {/* Group 3: Penutup */}
              <div className="px-4 py-2 bg-emerald-50/60 text-[10px] font-extrabold uppercase tracking-wider text-emerald-900">
                Doa Penutup &amp; Mahallul Qiyam (Hlm. ٣٤–٣٨)
              </div>
              {DIBAI_MANUSCRIPT_SECTIONS.filter((s) => s.group === 'penutup').map((sec) => (
                <TocRow key={sec.id} sec={sec} onOpen={() => openPage(sec.pdfPage)} />
              ))}
            </div>
          </div>
        </main>

        {isInfoOpen && (
          <DibaiInfoModal onClose={() => setIsInfoOpen(false)} />
        )}
      </div>
    );
  }

  // ========================================================
  // SCREEN 2: READER VIEW (3D MUSHAF FLIP & VERTICAL SCROLL)
  // ========================================================
  const filteredTocSections = DIBAI_MANUSCRIPT_SECTIONS.filter((s) => {
    if (tocFilter === 'pembuka') return s.group === 'pembuka';
    if (tocFilter === 'inti') return s.group === 'inti';
    if (tocFilter === 'penutup') return s.group === 'penutup';
    return true;
  });

  return (
    <div
      className={`min-h-full flex flex-col font-sans select-none transition-colors duration-200 ${bgSurfaceClass}`}
    >
      {/* Unified Sticky Top Reader Bar */}
      <div className="sticky top-0 z-40 shadow-md">
        <header className="bg-[#06381e] text-white px-3 sm:px-4 pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <button
              onClick={() => setScreen('cover')}
              className="p-1.5 -ml-1 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer shrink-0"
              title="Kembali ke Sampul & Daftar Isi"
              aria-label="Kembali ke Sampul"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.3]" />
            </button>
            <button
              onClick={() => setIsTocOpen(true)}
              className="min-w-0 text-left hover:bg-white/10 px-2 py-1 rounded-lg transition-colors cursor-pointer"
              title="Buka Daftar Isi Maulid Ad-Diba’i"
            >
              <div className="text-xs font-bold leading-tight truncate">
                {activeSection.title}
              </div>
              <div className="text-[10px] text-emerald-200 font-mono truncate">
                Hlm. {currentPage}/{DIBAI_MANUSCRIPT_META.totalPages} • Kitab{' '}
                {toArabicDigits(currentBookPage)}
              </div>
            </button>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            {/* Switch Mode: Mushaf Flip vs Scroll */}
            <button
              onClick={() => {
                const next: ReadMode = readMode === 'page' ? 'scroll' : 'page';
                setReadMode(next);
                setZoom(1);
                if (next === 'scroll') {
                  setTimeout(() => scrollToPage(currentPage), 80);
                }
              }}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
              title={
                readMode === 'page'
                  ? 'Ganti ke Mode Gulir Semua Halaman'
                  : 'Ganti ke Mode Mushaf (Geser Kanan/Kiri)'
              }
              aria-label="Ganti Mode Baca"
            >
              {readMode === 'page' ? (
                <ScrollText className="w-4.5 h-4.5" />
              ) : (
                <BookOpen className="w-4.5 h-4.5 text-amber-300" />
              )}
            </button>

            {/* Theme: Normal / Sepia / Malam */}
            <button
              onClick={cycleTheme}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
              title={`Tema Kertas: ${
                paperTheme === 'light'
                  ? 'Putih Asli'
                  : paperTheme === 'sepia'
                  ? 'Sepia Klasik'
                  : 'Mode Malam'
              }`}
              aria-label="Ganti Tema Kertas"
            >
              {paperTheme === 'night' ? (
                <Moon className="w-4.5 h-4.5 text-amber-300" />
              ) : (
                <Sun
                  className={`w-4.5 h-4.5 ${
                    paperTheme === 'sepia' ? 'text-amber-200' : 'text-white'
                  }`}
                />
              )}
            </button>

            {/* Authentic Maulid Ad-Diba'i MP3 Audio Toggle */}
            <button
              onClick={() => {
                if (!showAudioStrip && !isDibaiStarted) {
                  setShowAudioStrip(true);
                  toggleMaulidPlay('dibai');
                } else {
                  setShowAudioStrip((v) => !v);
                }
              }}
              className={`p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer ${
                isDibaiPlaying || showAudioStrip
                  ? 'bg-amber-400/25 ring-1 ring-amber-300/70'
                  : ''
              }`}
              title={`Rekaman Asli Majelis — ${currentAudioChapter.shortLabel} (${currentAudioChapter.timeLabel})`}
              aria-label="Putar Rekaman Asli Maulid Ad-Diba'i"
            >
              {isDibaiPlaying ? (
                <Pause className="w-4.5 h-4.5 text-amber-300 fill-amber-300" />
              ) : (
                <Volume2 className="w-4.5 h-4.5 text-amber-200" />
              )}
            </button>

            {/* Bookmark */}
            <button
              onClick={() => toggleBookmark(currentPage)}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
              title={isCurrentBookmarked ? 'Hapus Penanda' : 'Tandai Halaman Ini'}
              aria-label="Penanda Halaman"
            >
              {isCurrentBookmarked ? (
                <BookmarkCheck className="w-4.5 h-4.5 text-amber-300 fill-amber-300" />
              ) : (
                <Bookmark className="w-4.5 h-4.5" />
              )}
            </button>

            {/* TOC List */}
            <button
              onClick={() => setIsTocOpen(true)}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
              title="Daftar Isi Bab"
              aria-label="Daftar Isi"
            >
              <List className="w-4.5 h-4.5" />
            </button>

            {/* Fullscreen */}
            <button
              onClick={() => toggleFullScreen()}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
              title={
                isFullScreen
                  ? 'Keluar Layar Penuh (ketuk 2x)'
                  : 'Mode Layar Penuh (ketuk 2x)'
              }
              aria-label="Layar Penuh"
            >
              {isFullScreen ? (
                <Minimize2 className="w-4.5 h-4.5 text-amber-300" />
              ) : (
                <Maximize2 className="w-4.5 h-4.5" />
              )}
            </button>
          </div>
        </header>

        {/* Sub-toolbar: Zoom controls & mushaf swipe hint */}
        {readMode === 'page' && (
          <div
            className={`px-3 py-1.5 border-b flex items-center justify-between text-[11px] ${
              paperTheme === 'night'
                ? 'bg-[#1a1a16] border-stone-800 text-stone-300'
                : 'bg-[#ebe2cf] border-[#d8cbb0] text-[#5c4f39]'
            }`}
          >
            <span className="truncate font-medium">
              Geser kanan/kiri efek mushaf • Ketuk 2x layar penuh
            </span>
            <div className="flex items-center gap-1 shrink-0 ml-2">
              <button
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                disabled={zoom <= 1}
                className="p-1 rounded hover:bg-black/10 disabled:opacity-35 cursor-pointer"
                aria-label="Perkecil"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono font-bold text-[10px] min-w-[36px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                disabled={zoom >= 2.25}
                className="p-1 rounded hover:bg-black/10 disabled:opacity-35 cursor-pointer"
                aria-label="Perbesar"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              {zoom > 1 && (
                <button
                  onClick={() => setZoom(1)}
                  className="p-1 rounded hover:bg-black/10 cursor-pointer"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
        {/* Authentic MP3 Audio Strip (toggled from header audio icon) */}
        {showAudioStrip && (
          <MaulidAudioPlayer
            trackId="dibai"
            variant="strip"
            targetChapter={currentAudioChapter}
            theme={paperTheme}
            autoFollow={autoFollowAudio}
            onToggleAutoFollow={() => setAutoFollowAudio((v) => !v)}
            onJumpToChapter={handleJumpToAudioPage}
            onCloseStrip={() => setShowAudioStrip(false)}
          />
        )}
      </div>

      {/* Main Manuscript Canvas */}
      {readMode === 'page' ? (
        <main className="flex-1 w-full flex flex-col items-center justify-center px-2.5 sm:px-5 py-3 pb-[calc(7.5rem+env(safe-area-inset-bottom))] overflow-auto">
          <MushafPageFlip
            ref={mushafRef}
            currentPage={currentPage}
            totalPages={DIBAI_MANUSCRIPT_META.totalPages}
            paperTheme={paperTheme}
            imageFilterClass={imageFilterClass}
            zoom={zoom}
            isFullScreen={isFullScreen}
            getPageImage={getDibaiPageImage}
            getBookPage={getDibaiBookPage}
            aspectRatio="826 / 1169"
            aspectNumeric={0.7066}
            labelPrefix="Manuskrip Maulid Ad-Diba'i"
            onPageChange={(nextPage) => {
              setCurrentPage(nextPage);
              setZoom(1);
            }}
            onDoubleTap={() => toggleFullScreen()}
          />
        </main>
      ) : (
        <main
          ref={scrollContainerRef}
          className="flex-1 w-full max-w-3xl mx-auto px-2 sm:px-4 py-4 space-y-4 pb-[calc(7.25rem+env(safe-area-inset-bottom))]"
          {...bindDoubleClick()}
        >
          {Array.from({ length: DIBAI_MANUSCRIPT_META.totalPages }, (_, i) => i + 1).map(
            (pageNum) => {
              const bookPg = getDibaiBookPage(pageNum);
              return (
                <div
                  key={pageNum}
                  data-page={pageNum}
                  ref={(el) => {
                    pageElementRefs.current[pageNum] = el;
                  }}
                  className={`rounded-xl overflow-hidden shadow-md border ${
                    paperTheme === 'night'
                      ? 'border-stone-700 bg-[#1a1a17]'
                      : 'border-[#d6cab2] bg-white'
                  }`}
                >
                  <div
                    className={`px-3 py-1.5 flex items-center justify-between text-[10px] font-mono border-b ${
                      paperTheme === 'night'
                        ? 'bg-[#20201b] border-stone-700 text-stone-300'
                        : 'bg-[#f6f0e3] border-[#e4dac5] text-[#6b5f4d]'
                    }`}
                  >
                    <span>
                      Halaman {pageNum} / {DIBAI_MANUSCRIPT_META.totalPages}
                    </span>
                    <div className="flex items-center gap-2">
                      <span>Kitab hlm. {toArabicDigits(bookPg)}</span>
                      <button
                        onClick={() => toggleBookmark(pageNum)}
                        className="cursor-pointer"
                        title="Tandai halaman"
                      >
                        {bookmarks.includes(pageNum) ? (
                          <BookmarkCheck className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5 opacity-60" />
                        )}
                      </button>
                    </div>
                  </div>
                  <img
                    src={getDibaiPageImage(pageNum)}
                    alt={`Manuskrip Maulid Ad-Diba'i Halaman ${pageNum}`}
                    loading="lazy"
                    className={`w-full h-auto block ${imageFilterClass}`}
                  />
                </div>
              );
            }
          )}
        </main>
      )}

      {/* Sticky Bottom Page Navigation Bar (RTL Arabic Kitab Style + Safe Area) */}
      <footer
        className={`fixed inset-x-0 z-30 border-t backdrop-blur-md transition-all duration-200 ${
          isFullScreen
            ? 'bottom-[calc(1.38rem+env(safe-area-inset-bottom))] pb-1.5'
            : 'bottom-[calc(4.7rem+env(safe-area-inset-bottom))] pb-1.5'
        } ${
          paperTheme === 'night'
            ? 'bg-[#171714]/95 border-stone-800 text-stone-100'
            : 'bg-white/95 border-[#ded3be] text-stone-800'
        }`}
      >
        <div className="max-w-3xl mx-auto px-3 pt-2 flex items-center gap-2">
          <button
            onClick={handleNextPage}
            disabled={currentPage >= DIBAI_MANUSCRIPT_META.totalPages}
            className="px-2.5 py-1.5 rounded-xl bg-[#06381e] text-white text-[11px] font-bold flex items-center gap-1 disabled:opacity-35 active:scale-95 transition-all cursor-pointer shrink-0"
            title="Halaman Berikutnya"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden sm:inline">Berikutnya</span>
          </button>

          <div className="flex-1 flex flex-col items-center gap-0.5 px-1">
            <input
              type="range"
              dir="rtl"
              min={1}
              max={DIBAI_MANUSCRIPT_META.totalPages}
              value={currentPage}
              onChange={(e) => {
                const target = Number(e.target.value);
                setCurrentPage(target);
                setZoom(1);
                if (readMode === 'scroll') {
                  scrollToPage(target);
                }
              }}
              aria-label="Lompat ke halaman manuskrip Maulid Ad-Diba'i"
              className="w-full accent-[#06381e] cursor-pointer h-1.5"
            />
            <span className="text-[10px] font-mono opacity-75">
              Hlm. {currentPage} / {DIBAI_MANUSCRIPT_META.totalPages} • Kitab{' '}
              {toArabicDigits(currentBookPage)}
            </span>
          </div>

          <button
            onClick={handlePrevPage}
            disabled={currentPage <= 1}
            className="px-2.5 py-1.5 rounded-xl bg-[#06381e] text-white text-[11px] font-bold flex items-center gap-1 disabled:opacity-35 active:scale-95 transition-all cursor-pointer shrink-0"
            title="Halaman Sebelumnya"
          >
            <span className="hidden sm:inline">Sebelumnya</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </footer>

      {/* TOC Modal */}
      {isTocOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setIsTocOpen(false)}
        >
          <div
            className="w-full max-w-lg max-h-[82dvh] bg-[#fffef9] text-stone-900 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3.5 bg-[#06381e] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <List className="w-4.5 h-4.5 text-amber-300" />
                <h3 className="font-bold text-sm">Daftar Isi Maulid Ad-Diba’i</h3>
              </div>
              <button
                onClick={() => setIsTocOpen(false)}
                className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-4 py-2 bg-[#f5efe1] border-b border-[#e2d8c7] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'pembuka', label: 'Pembuka (1–4)' },
                  { id: 'inti', label: 'Inti (5–33)' },
                  { id: 'penutup', label: 'Doa & Qiyam (34–38)' },
                  { id: 'bookmarks', label: `Penanda (${bookmarks.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setTocFilter(tab.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap cursor-pointer border transition-all ${
                    tocFilter === tab.id
                      ? 'bg-[#06381e] text-white border-[#06381e]'
                      : 'bg-white text-stone-600 border-[#ddd1bc]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#f0e8da] pb-[max(1rem,env(safe-area-inset-bottom))]">
              {tocFilter === 'bookmarks' ? (
                bookmarks.length === 0 ? (
                  <div className="py-12 text-center text-xs text-stone-500 px-6">
                    Belum ada penanda halaman. Ketuk ikon penanda di kanan atas
                    saat membaca untuk menyimpan halaman.
                  </div>
                ) : (
                  bookmarks.map((p) => (
                    <button
                      key={p}
                      onClick={() => openPage(p)}
                      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-amber-50/70 cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#06381e]">
                          Halaman {p} (Kitab {toArabicDigits(getDibaiBookPage(p))})
                        </div>
                        <div className="text-[11px] text-stone-500">
                          {getActiveDibaiSectionForPage(p).title}
                        </div>
                      </div>
                      <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                    </button>
                  ))
                )
              ) : (
                filteredTocSections.map((sec) => {
                  const isActive = activeSection.id === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => openPage(sec.pdfPage)}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-emerald-50 border-l-4 border-[#06381e]'
                          : 'hover:bg-amber-50/50'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-stone-800 truncate">
                          {sec.title}
                        </div>
                        <div
                          dir="rtl"
                          className="font-arabic text-sm text-[#09532e] truncate mt-0.5"
                        >
                          {sec.arabicTitle}
                        </div>
                      </div>
                      <div className="shrink-0 text-right font-mono">
                        <span className="block text-[11px] font-bold text-[#06381e]">
                          Hlm. {sec.pdfPage}
                        </span>
                        <span className="block text-[10px] text-stone-400">
                          Kitab {toArabicDigits(sec.bookPage)}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {isInfoOpen && <DibaiInfoModal onClose={() => setIsInfoOpen(false)} />}
    </div>
  );
};

const TocRow: React.FC<{
  sec: (typeof DIBAI_MANUSCRIPT_SECTIONS)[number];
  onOpen: () => void;
}> = ({ sec, onOpen }) => (
  <button
    onClick={onOpen}
    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-amber-50/50 active:bg-amber-50 transition-colors cursor-pointer"
  >
    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs sm:text-[13px] font-bold text-[#27221b]">
          {sec.title}
        </span>
        {sec.badge && (
          <span
            className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
              sec.badge === 'Mahallul Qiyam'
                ? 'bg-amber-100 text-amber-900 border-amber-300/70'
                : 'bg-emerald-100 text-emerald-800 border-emerald-200/70'
            }`}
          >
            {sec.badge}
          </span>
        )}
      </div>
      <p dir="rtl" className="font-arabic text-sm text-[#09532e] mt-0.5 truncate">
        {sec.arabicTitle}
      </p>
    </div>
    <div className="shrink-0 text-right font-mono">
      <span className="block text-[11px] font-bold text-[#06381e]">
        Hlm. {sec.pdfPage}
      </span>
      <span className="block text-[10px] text-stone-400">
        Kitab {toArabicDigits(sec.bookPage)}
      </span>
    </div>
  </button>
);

const DibaiInfoModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div
    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
    onClick={onClose}
  >
    <div
      className="w-full max-w-md bg-[#fffef9] rounded-2xl p-5 shadow-2xl border border-[#dfd3bd] space-y-4 text-stone-800"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#ebdfcb]">
        <h3 className="font-bold text-sm text-[#06381e] flex items-center gap-2">
          <Info className="w-4 h-4" />
          <span>Tentang Maulid Ad-Diba’i (Manuskrip Asli)</span>
        </h3>
        <button
          onClick={onClose}
          className="p-1 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
          aria-label="Tutup"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="text-xs leading-relaxed space-y-3 text-stone-600">
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-950 space-y-1">
          <p className="font-arabic text-xl font-bold text-[#06381e]">
            {DIBAI_MANUSCRIPT_META.arabicTitle}
          </p>
          <p className="font-bold">Kitab Maulid Ad-Diba’i (Scan Naskah Asli)</p>
          <p className="text-[11px]">{DIBAI_MANUSCRIPT_META.author}</p>
        </div>

        <p>
          Seluruh 38 halaman dari berkas PDF kitab{' '}
          <strong>{DIBAI_MANUSCRIPT_META.publisher}</strong> telah dikonversi menjadi
          lembaran gambar tajam agar dapat dibaca <strong>100% offline</strong> dengan{' '}
          <strong>efek membuka mushaf 3D</strong> (geser kanan/kiri) di web maupun Android.
        </p>

        <ul className="space-y-1 text-[11.5px] list-disc pl-4">
          <li>
            <strong>Halaman 1–4:</strong> Sampul &amp; Sholawat Pembuka (<em>Yâ Rabbi Shalli</em>,{' '}
            <em>Yâ Rasûlallâh</em>, <em>Laqad Jâ’akum</em>).
          </li>
          <li>
            <strong>Halaman 5–33:</strong> Inti Maulid Ad-Diba’i lengkap, Qasidah, Dua Hadits,
            Kelahiran Nabi ﷺ &amp; Mahallul Qiyam, hingga <em>Yâ Badratimmin</em>.
          </li>
          <li>
            <strong>Halaman 34–38:</strong> Doa Penutup &amp; <em>Thala‘al Badru ‘Alainâ</em>.
          </li>
        </ul>

        <div className="w-full py-2.5 px-3 rounded-xl bg-amber-50 text-amber-950 border border-amber-200 font-semibold text-[11px] text-center">
          Seluruh 38 halaman scan tersedia langsung di dalam aplikasi (mode baca offline).
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full py-2.5 rounded-xl bg-[#06381e] hover:bg-emerald-900 text-white font-bold text-xs cursor-pointer transition-colors"
      >
        Tutup
      </button>
    </div>
  </div>
);
