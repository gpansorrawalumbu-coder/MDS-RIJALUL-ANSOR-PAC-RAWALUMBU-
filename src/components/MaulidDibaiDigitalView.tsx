import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Search,
  ChevronRight,
  ChevronLeft,
  Info,
  X,
  Sliders,
  Type,
  Check,
  Volume2,
  Play,
  Pause,
  BookOpen,
  Maximize2,
  Minimize2,
  Sparkles,
} from 'lucide-react';
import {
  DIBAI_DIGITAL_CHAPTERS,
  DIBAI_DIGITAL_META,
  DibaiDigitalChapter,
} from '../data/dibaiDigitalData';
import { useTextToSpeech, TtsTrackItem } from '../context/TextToSpeechContext';
import { useMaulidAudio } from '../context/MaulidAudioContext';
import { TtsCardButton } from './TtsCardButton';
import { MaulidAudioPlayer } from './MaulidAudioPlayer';
import { getDibaiAudioChapterForDigital } from '../data/dibaiAudioData';
import { MaulidAudioChapter } from '../data/maulidAudioTracks';
import { useReadingFullscreen } from '../context/ReadingFullscreenContext';
import { dibaiChapterToTts, getMaulidStyleLabel } from '../utils/maulidAudio';

interface MaulidDibaiDigitalViewProps {
  onBack: () => void;
  onOpenManuscript?: (page?: number) => void;
}

export const MaulidDibaiDigitalView: React.FC<MaulidDibaiDigitalViewProps> = ({
  onBack,
  onOpenManuscript,
}) => {
  const [activeChapterIndex, setActiveChapterIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Display preferences
  const [arabicFontSize, setArabicFontSize] = useState<number>(() => {
    const saved = localStorage.getItem('mds_dibai_dig_font_size');
    return saved ? parseInt(saved, 10) : 25;
  });
  const [showLatin, setShowLatin] = useState<boolean>(() => {
    const saved = localStorage.getItem('mds_dibai_dig_show_latin');
    return saved !== null ? saved === 'true' : true;
  });
  const [showTranslation, setShowTranslation] = useState<boolean>(() => {
    const saved = localStorage.getItem('mds_dibai_dig_show_trans');
    return saved !== null ? saved === 'true' : true;
  });
  const [arabicFontFamily, setArabicFontFamily] = useState<string>(() => {
    return localStorage.getItem('mds_dibai_dig_font_family') || 'amiri';
  });

  const [isFontModalOpen, setIsFontModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const { isSupported: isTtsSupported } = useTextToSpeech();
  const {
    activeTrackId,
    isPlaying: isMaulidPlaying,
    activeChapter: activeAudioChapter,
    togglePlay: toggleMaulidPlay,
  } = useMaulidAudio();
  const isDibaiPlaying = activeTrackId === 'dibai' && isMaulidPlaying;
  const [autoFollowAudio, setAutoFollowAudio] = useState(false);
  const { isFullScreen, toggleFullScreen, bindDoubleClick } = useReadingFullscreen();

  useEffect(() => {
    localStorage.setItem('mds_dibai_dig_font_size', arabicFontSize.toString());
  }, [arabicFontSize]);

  useEffect(() => {
    localStorage.setItem('mds_dibai_dig_show_latin', showLatin.toString());
  }, [showLatin]);

  useEffect(() => {
    localStorage.setItem('mds_dibai_dig_show_trans', showTranslation.toString());
  }, [showTranslation]);

  useEffect(() => {
    localStorage.setItem('mds_dibai_dig_font_family', arabicFontFamily);
  }, [arabicFontFamily]);

  // Auto-follow chapter text when Ad-Diba'i MP3 progresses
  useEffect(() => {
    if (!autoFollowAudio || !isDibaiPlaying || !activeAudioChapter.digitalChapterId) return;
    const idx = DIBAI_DIGITAL_CHAPTERS.findIndex((c) => c.id === activeAudioChapter.digitalChapterId);
    if (idx !== -1 && idx !== activeChapterIndex) {
      setActiveChapterIndex(idx);
    }
  }, [autoFollowAudio, isDibaiPlaying, activeAudioChapter, activeChapterIndex]);

  const handleJumpToAudioChapter = (ch: MaulidAudioChapter) => {
    if (!ch.digitalChapterId) return;
    const idx = DIBAI_DIGITAL_CHAPTERS.findIndex((c) => c.id === ch.digitalChapterId);
    if (idx !== -1) {
      setActiveChapterIndex(idx);
    }
  };

  const filteredChapters = DIBAI_DIGITAL_CHAPTERS.filter((chap) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      chap.title.toLowerCase().includes(q) ||
      chap.arabicTitle.includes(searchQuery) ||
      chap.latin.toLowerCase().includes(q) ||
      chap.translation.toLowerCase().includes(q) ||
      String(chap.number) === q
    );
  });

  const currentChapter: DibaiDigitalChapter | null =
    activeChapterIndex !== null ? DIBAI_DIGITAL_CHAPTERS[activeChapterIndex] || null : null;

  const getFontFamilyClass = () => {
    switch (arabicFontFamily) {
      case 'scheherazade':
        return 'font-scheherazade';
      case 'noto':
        return 'font-noto-naskh';
      default:
        return 'font-amiri';
    }
  };

  const toTtsItem = (chap: DibaiDigitalChapter): TtsTrackItem => dibaiChapterToTts(chap);

  // ========================================================
  // VIEW 1: DAFTAR BAB MAULID AD-DIBA'I (TEKS DIGITAL)
  // ========================================================
  if (currentChapter === null) {
    return (
      <div className="min-h-full bg-[#faf6ed] text-stone-800 flex flex-col font-sans pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
        {/* Header Emerald-Tosca */}
        <header className="sticky top-0 z-30 bg-[#00897b] text-white shadow-md">
          <div className="px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                onClick={onBack}
                className="p-1.5 -ml-1 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer shrink-0"
                aria-label="Kembali ke Bacaan MDS"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.3]" />
              </button>
              <div className="min-w-0">
                <h1 className="font-bold text-sm sm:text-base leading-tight truncate">
                  Maulid Ad-Diba’i
                </h1>
                <p className="text-[11px] text-teal-100/90 truncate">
                  Versi Teks Digital • Arab, Latin &amp; Arti
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsInfoModalOpen(true)}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Info"
            >
              <Info className="w-5 h-5 stroke-[2.1]" />
            </button>
          </div>
        </header>

        <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-4 space-y-4">
          {/* Hero Card */}
          <div className="rounded-3xl p-4 sm:p-5 bg-gradient-to-br from-[#06381e] via-[#09532e] to-[#00695c] text-white shadow-lg border border-amber-400/35 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl shrink-0 p-1.5 bg-black/20 border border-amber-400/40 flex items-center justify-center">
              <img
                src={DIBAI_DIGITAL_META.coverImage}
                alt="Maulid Ad-Diba'i"
                className="w-full h-full object-contain drop-shadow-md"
              />
            </div>

            <div className="flex-1 text-center sm:text-left space-y-1.5">
              <p className="font-arabic text-2xl font-bold text-amber-300 leading-relaxed">
                {DIBAI_DIGITAL_META.arabicTitle}
              </p>
              <h2 className="text-sm sm:text-base font-extrabold">
                Maulid Ad-Diba’i Lengkap (14 Bagian)
              </h2>
              <p className="text-[11px] text-emerald-100/85 leading-relaxed">
                {DIBAI_DIGITAL_META.author} — Dilengkapi harakat, transliterasi latin, terjemahan
                Indonesia, rekaman audio asli majelis, serta tautan langsung ke scan kitab aslinya.
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1.5">
                <button
                  onClick={() => toggleMaulidPlay('dibai')}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#06381e] text-xs font-extrabold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  {isDibaiPlaying ? (
                    <Pause className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  <span>{isDibaiPlaying ? 'Jeda Rekaman' : 'Putar Rekaman Asli'}</span>
                </button>

                {onOpenManuscript && (
                  <button
                    onClick={() => onOpenManuscript(2)}
                    className="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Buka Manuskrip Asli (Mushaf)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Authentic Majelis MP3 Audio Player (Offline-ready) */}
          <MaulidAudioPlayer
            trackId="dibai"
            variant="card"
            onJumpToChapter={handleJumpToAudioChapter}
          />

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#8c7b64] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari bagian, qasidah, atau doa..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-[#e5dcce] text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1.5 focus:ring-[#00897b]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Chapter List */}
          <div className="space-y-2.5">
            {filteredChapters.map((chap) => {
              const realIdx = DIBAI_DIGITAL_CHAPTERS.findIndex((c) => c.id === chap.id);
              return (
                <button
                  key={chap.id}
                  onClick={() => setActiveChapterIndex(realIdx)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all active:scale-[0.99] cursor-pointer flex items-center gap-3 shadow-2xs ${
                    chap.isMahallulQiyam
                      ? 'bg-gradient-to-r from-amber-50 to-[#fffdf5] border-amber-300/80 hover:border-amber-500'
                      : 'bg-white border-[#e4dac8] hover:border-[#00897b]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl shrink-0 font-mono font-bold text-xs flex items-center justify-center ${
                      chap.isMahallulQiyam
                        ? 'bg-amber-400 text-[#06381e]'
                        : 'bg-[#eef7f5] text-[#00796b] border border-[#b2dfdb]'
                    }`}
                  >
                    {String(chap.number).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs sm:text-[13px] font-bold text-stone-800 truncate">
                        {chap.title}
                      </span>
                      {chap.isMahallulQiyam && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-200 text-amber-950">
                          Berdiri
                        </span>
                      )}
                      {chap.isQasidah && !chap.isMahallulQiyam && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          Qasidah
                        </span>
                      )}
                    </div>
                    <p
                      dir="rtl"
                      className="font-arabic text-base text-[#09532e] truncate leading-relaxed"
                    >
                      {chap.arabicTitle}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-col items-end gap-1">
                    <ChevronRight className="w-4 h-4 text-stone-400" />
                    <span className="text-[9.5px] font-mono text-stone-400">
                      Hlm. {chap.manuscriptPage}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </main>

        {isInfoModalOpen && <DigitalInfoModal onClose={() => setIsInfoModalOpen(false)} />}
      </div>
    );
  }

  // ========================================================
  // VIEW 2: READER VIEW PER BAGIAN (WITH TTS & FULLSCREEN)
  // ========================================================
  const fontClass = getFontFamilyClass();

  return (
    <div className="min-h-full bg-[#faf6ed] text-stone-800 flex flex-col font-sans pb-[calc(7rem+env(safe-area-inset-bottom))]">
      {/* Sticky Top Reader Bar */}
      <header className="sticky top-0 z-30 bg-[#00897b] text-white shadow-md">
        <div className="px-3 sm:px-4 pt-[max(0.65rem,env(safe-area-inset-top))] pb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <button
              onClick={() => setActiveChapterIndex(null)}
              className="p-1.5 -ml-1 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Kembali ke Daftar Bagian"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.3]" />
            </button>
            <div className="min-w-0">
              <div className="text-xs font-bold leading-tight truncate">
                {currentChapter.title}
              </div>
              <div className="text-[10px] text-teal-100 font-mono">
                Bagian {currentChapter.number} / {DIBAI_DIGITAL_CHAPTERS.length} • Kitab hlm.{' '}
                {currentChapter.manuscriptPage}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            {onOpenManuscript && (
              <button
                onClick={() => onOpenManuscript(currentChapter.manuscriptPage)}
                className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
                title={`Lihat scan asli halaman ${currentChapter.manuscriptPage}`}
                aria-label="Lihat Scan Asli"
              >
                <BookOpen className="w-4.5 h-4.5 text-amber-200" />
              </button>
            )}
            <button
              onClick={() => setIsFontModalOpen(true)}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
              title="Pengaturan Teks"
              aria-label="Pengaturan Teks"
            >
              <Sliders className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => toggleFullScreen()}
              className="p-1.5 rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
              title="Layar Penuh (ketuk 2x)"
              aria-label="Layar Penuh"
            >
              {isFullScreen ? (
                <Minimize2 className="w-4.5 h-4.5 text-amber-200" />
              ) : (
                <Maximize2 className="w-4.5 h-4.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-5 space-y-4"
        {...bindDoubleClick()}
      >
        {/* Title & TTS Bar */}
        <div
          className={`rounded-2xl p-4 border shadow-2xs flex flex-col gap-3 ${
            currentChapter.isMahallulQiyam
              ? 'bg-gradient-to-b from-amber-50 to-white border-amber-300'
              : 'bg-white border-[#e2d8c7]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              {currentChapter.isMahallulQiyam && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[10px] font-bold mb-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Disunnahkan Berdiri (Mahallul Qiyam)</span>
                </span>
              )}
              <p
                dir="rtl"
                className={`${fontClass} text-2xl sm:text-3xl font-bold text-[#06381e] leading-relaxed`}
              >
                {currentChapter.arabicTitle}
              </p>
              <h2 className="text-xs sm:text-sm font-bold text-stone-700 mt-0.5">
                {currentChapter.title}
              </h2>
            </div>

            {isTtsSupported && (() => {
              const ttsItem = toTtsItem(currentChapter);
              return (
                <div className="shrink-0 flex flex-col items-end gap-1">
                  <TtsCardButton
                    item={ttsItem}
                    playlist={DIBAI_DIGITAL_CHAPTERS.map(toTtsItem)}
                  />
                  <span className="text-[9.5px] font-semibold text-[#00695c] whitespace-nowrap">
                    {getMaulidStyleLabel(ttsItem.stylePreset)}
                  </span>
                </div>
              );
            })()}
          </div>

          {/* Authentic Majelis MP3 Player synced to this chapter */}
          <MaulidAudioPlayer
            trackId="dibai"
            variant="compact"
            targetChapter={getDibaiAudioChapterForDigital(currentChapter.id)}
            autoFollow={autoFollowAudio}
            onToggleAutoFollow={() => setAutoFollowAudio((v) => !v)}
            onJumpToChapter={handleJumpToAudioChapter}
          />

          {onOpenManuscript && (
            <button
              onClick={() => onOpenManuscript(currentChapter.manuscriptPage)}
              className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef7f5] hover:bg-[#d8efe9] text-[#00695c] border border-[#b2dfdb] text-[11px] font-semibold cursor-pointer transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Buka Scan Manuskrip Asli (Hlm. {currentChapter.manuscriptPage})</span>
            </button>
          )}
        </div>

        {/* Arabic Reading Card */}
        <article className="rounded-3xl bg-white border border-[#e3d9c6] p-5 sm:p-7 shadow-xs space-y-5">
          {currentChapter.tarji && (
            <div className="py-2 px-4 rounded-xl bg-emerald-50/80 border border-emerald-200/70 text-center">
              <p
                dir="rtl"
                className={`${fontClass} text-xl sm:text-2xl font-bold text-[#06381e] leading-loose`}
              >
                {currentChapter.tarji}
              </p>
            </div>
          )}

          <div
            dir="rtl"
            className={`${fontClass} text-stone-900 whitespace-pre-line ${
              currentChapter.isQasidah ? 'text-center' : 'text-right'
            }`}
            style={{
              fontSize: `${arabicFontSize}px`,
              lineHeight: currentChapter.isQasidah ? 2.35 : 2.25,
            }}
          >
            {currentChapter.arabic}
          </div>

          {showLatin && (
            <div className="pt-4 border-t border-[#efe6d6]">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#00897b] mb-1.5">
                Transliterasi Latin
              </p>
              <p className="text-xs sm:text-[13px] italic leading-relaxed text-stone-700 whitespace-pre-line">
                {currentChapter.latin}
              </p>
            </div>
          )}

          {showTranslation && (
            <div className="pt-4 border-t border-[#efe6d6]">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 mb-1.5">
                Terjemahan Indonesia
              </p>
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-stone-600">
                {currentChapter.translation}
              </p>
            </div>
          )}
        </article>

        <p className="text-center text-[10.5px] text-stone-400 pt-1">
          Ketuk 2x layar untuk mode baca penuh
        </p>
      </main>

      {/* Bottom Chapter Nav Bar */}
      <footer
        className={`fixed inset-x-0 z-30 border-t bg-white/95 backdrop-blur-md border-[#ded3be] px-3 py-2 flex items-center justify-between gap-2 ${
          isFullScreen
            ? 'bottom-[calc(1.38rem+env(safe-area-inset-bottom))]'
            : 'bottom-[calc(4.7rem+env(safe-area-inset-bottom))]'
        }`}
      >
        <button
          onClick={() =>
            activeChapterIndex !== null &&
            activeChapterIndex > 0 &&
            setActiveChapterIndex(activeChapterIndex - 1)
          }
          disabled={activeChapterIndex === null || activeChapterIndex <= 0}
          className="px-3 py-1.5 rounded-xl bg-[#00897b] text-white text-xs font-bold flex items-center gap-1 disabled:opacity-35 active:scale-95 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <span className="text-[11px] font-mono text-stone-500">
          {currentChapter.number} / {DIBAI_DIGITAL_CHAPTERS.length}
        </span>

        <button
          onClick={() =>
            activeChapterIndex !== null &&
            activeChapterIndex < DIBAI_DIGITAL_CHAPTERS.length - 1 &&
            setActiveChapterIndex(activeChapterIndex + 1)
          }
          disabled={
            activeChapterIndex === null ||
            activeChapterIndex >= DIBAI_DIGITAL_CHAPTERS.length - 1
          }
          className="px-3 py-1.5 rounded-xl bg-[#00897b] text-white text-xs font-bold flex items-center gap-1 disabled:opacity-35 active:scale-95 transition-all cursor-pointer"
        >
          <span>Berikutnya</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* Font Settings Modal */}
      {isFontModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setIsFontModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-t-3xl sm:rounded-2xl p-5 space-y-4 shadow-2xl pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
              <h3 className="font-bold text-sm text-stone-800 flex items-center gap-2">
                <Type className="w-4 h-4 text-[#00897b]" />
                <span>Tampilan Teks Arab</span>
              </h3>
              <button
                onClick={() => setIsFontModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-stone-600">
                <span>Ukuran Huruf Arab</span>
                <span className="font-mono text-[#00897b]">{arabicFontSize}px</span>
              </div>
              <input
                type="range"
                min={18}
                max={40}
                value={arabicFontSize}
                onChange={(e) => setArabicFontSize(Number(e.target.value))}
                className="w-full accent-[#00897b]"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-stone-600">Jenis Font Arab</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'amiri', label: 'Amiri' },
                  { id: 'scheherazade', label: 'Scheherazade' },
                  { id: 'noto', label: 'Noto Naskh' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setArabicFontFamily(f.id)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold border cursor-pointer transition-all ${
                      arabicFontFamily === f.id
                        ? 'bg-[#00897b] text-white border-[#00897b]'
                        : 'bg-stone-50 text-stone-700 border-stone-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => setShowLatin((v) => !v)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold cursor-pointer"
              >
                <span>Tampilkan Latin</span>
                {showLatin && <Check className="w-4 h-4 text-[#00897b]" />}
              </button>
              <button
                onClick={() => setShowTranslation((v) => !v)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold cursor-pointer"
              >
                <span>Tampilkan Terjemahan</span>
                {showTranslation && <Check className="w-4 h-4 text-[#00897b]" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {isInfoModalOpen && <DigitalInfoModal onClose={() => setIsInfoModalOpen(false)} />}
    </div>
  );
};

const DigitalInfoModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div
    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    onClick={onClose}
  >
    <div
      className="w-full max-w-md bg-[#fffef9] rounded-2xl p-5 shadow-2xl border border-[#dfd3bd] space-y-3 text-stone-800"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between pb-2.5 border-b border-[#ebdfcb]">
        <h3 className="font-bold text-sm text-[#00897b] flex items-center gap-2">
          <Volume2 className="w-4 h-4" />
          <span>Tentang Maulid Ad-Diba’i Digital</span>
        </h3>
        <button
          onClick={onClose}
          className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs leading-relaxed text-stone-600">
        {DIBAI_DIGITAL_META.source}. Tersedia 14 rangkaian bacaan inti lengkap dengan
        harakat, transliterasi latin, terjemahan bahasa Indonesia, pemutar audio TTS,
        dan tombol pintasan menuju halaman asli pada <strong>Versi Manuskrip Asli</strong>.
      </p>
      <button
        onClick={onClose}
        className="w-full py-2.5 rounded-xl bg-[#00897b] text-white font-bold text-xs cursor-pointer"
      >
        Tutup
      </button>
    </div>
  </div>
);
