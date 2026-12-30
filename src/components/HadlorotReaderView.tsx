import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  Check,
  Sparkles,
  Share2,
  X,
  Maximize2,
  Minimize2
} from 'lucide-react';
import {
  HADLOROT_BAGIAN_DATA,
  HADLOROT_ISTIGHOTSAH_META,
  HadlorotBagian,
  HadlorotSection
} from '../data/hadlorotIstighotsahData';
import { PreferensiMembacaModal, ReadingPreferences } from './PreferensiMembacaModal';
import { useReadingFullscreen } from '../context/ReadingFullscreenContext';
import { useTextToSpeech, TtsTrackItem } from '../context/TextToSpeechContext';
import { TtsCardButton } from './TtsCardButton';
import { Play, Volume2 } from 'lucide-react';

interface HadlorotReaderViewProps {
  onBack?: () => void;
  initialBagianIndex?: number;
}

const DEFAULT_PREFS: ReadingPreferences = {
  arabicFontSize: 28,
  latinFontSize: 14,
  showTransliterasi: false, // In the screenshot, only Arabic is visible by default!
  showTerjemah: false,      // In the screenshot, only Arabic is visible by default!
  selectedLanguage: 'Bahasa Indonesia',
  keepScreenOn: false,
};

export const HadlorotReaderView: React.FC<HadlorotReaderViewProps> = ({
  onBack,
  initialBagianIndex = 0,
}) => {
  const [activeBagianIdx, setActiveBagianIdx] = useState<number>(initialBagianIndex);
  const [isPrefsOpen, setIsPrefsOpen] = useState<boolean>(false);
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { isFullScreen, toggleFullScreen, bindDoubleClick } = useReadingFullscreen();
  const { isItemPlaying, playPlaylist, isSupported: isTtsSupported } = useTextToSpeech();

  // Persistent Reading Preferences
  const [prefs, setPrefs] = useState<ReadingPreferences>(() => {
    try {
      const saved = localStorage.getItem('hadlorot_reading_prefs');
      if (saved) return { ...DEFAULT_PREFS, ...JSON.parse(saved) };
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_PREFS;
  });

  // Tap Dzikir Counters
  const [tapCounts, setTapCounts] = useState<Record<string, number>>({});

  // Bookmarks
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('hadlorot_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const currentBagian: HadlorotBagian =
    HADLOROT_BAGIAN_DATA[activeBagianIdx] || HADLOROT_BAGIAN_DATA[0];

  const isMaulidBarzanji =
    currentBagian.id === 'bagian-5' ||
    currentBagian.shortTitle.toLowerCase().includes('barzanji') ||
    currentBagian.fullTitle.toLowerCase().includes('barzanji');

  const updatePreferences = (updated: Partial<ReadingPreferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...updated };
      try {
        localStorage.setItem('hadlorot_reading_prefs', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2200);
  };

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    let updated: string[];
    if (bookmarkedIds.includes(id)) {
      updated = bookmarkedIds.filter((item) => item !== id);
      showToast('Dihapus dari Favorit');
    } else {
      updated = [...bookmarkedIds, id];
      showToast('Disimpan ke Favorit');
    }
    setBookmarkedIds(updated);
    try {
      localStorage.setItem('hadlorot_bookmarks', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  const handleTapCounter = (sectionId: string, max?: number) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(25);
      } catch {
        // ignore
      }
    }
    setTapCounts((prev) => {
      const cur = prev[sectionId] || 0;
      if (max && cur >= max) {
        return { ...prev, [sectionId]: 0 }; // cycle back to 0
      }
      return { ...prev, [sectionId]: cur + 1 };
    });
  };

  const handleResetCounter = (sectionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTapCounts((prev) => ({ ...prev, [sectionId]: 0 }));
  };

  const handlePrevBagian = () => {
    if (activeBagianIdx > 0) {
      setActiveBagianIdx(activeBagianIdx - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextBagian = () => {
    if (activeBagianIdx < HADLOROT_BAGIAN_DATA.length - 1) {
      setActiveBagianIdx(activeBagianIdx + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-full bg-white text-gray-900 flex flex-col select-none pb-[calc(6rem+env(safe-area-inset-bottom))]">
      {/* 
        Top App Bar 
        Teal Color #00897b matching Screenshot_20260910-124905.png & Screenshot_20260910-103415.png
      */}
      <header className="sticky top-0 z-30 bg-[#00897b] text-white shadow-xs">
        <div className="flex items-center justify-between px-3 sm:px-4 pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5">
          {/* Left: Back Button */}
          <button
            onClick={onBack}
            className="p-1.5 -ml-1 text-white hover:bg-white/10 rounded-full active:scale-95 transition-transform"
            aria-label="Kembali"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
          </button>

          {/* Center: Segmented Pills (Matching Screenshot 3) */}
          <div className="flex-1 max-w-[340px] sm:max-w-md mx-1 sm:mx-2 overflow-x-auto horizontal-scroll-smooth touch-pan-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="bg-white/20 p-0.5 rounded-full flex items-center justify-between text-xs font-semibold min-w-full">
              {HADLOROT_BAGIAN_DATA.map((bagian, idx) => (
                <button
                  key={bagian.id}
                  onClick={() => {
                    setActiveBagianIdx(idx);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex-1 py-1 px-1.5 sm:px-2 rounded-full text-[10.5px] sm:text-xs text-center transition-all whitespace-nowrap ${
                    activeBagianIdx === idx
                      ? 'bg-white text-[#00897b] font-bold shadow-xs'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {bagian.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Right Action Icons (Matching Screenshot 1 & 2): (i), Bookmark, and aA */}
          <div className="flex items-center gap-1.5 text-white">
            {/* Info Icon */}
            <button
              onClick={() => setIsInfoOpen(true)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors active:scale-95"
              title="Informasi Kitab & Sumber"
              aria-label="Info Kitab"
            >
              <Info className="w-5 h-5 stroke-[2.2]" />
            </button>

            {/* Bookmark Current Bagian */}
            <button
              onClick={(e) => toggleBookmark(currentBagian.id, e)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors active:scale-95"
              title="Simpan Bookmark"
              aria-label="Bookmark"
            >
              {bookmarkedIds.includes(currentBagian.id) ? (
                <BookmarkCheck className="w-5 h-5 fill-white text-white" />
              ) : (
                <Bookmark className="w-5 h-5 stroke-[2.2]" />
              )}
            </button>

            {/* aA Font Settings Icon (Opens Preferensi Membaca matching Screenshot 2) */}
            <button
              onClick={() => setIsPrefsOpen(true)}
              className="px-1.5 py-0.5 font-bold font-sans text-sm tracking-tighter hover:bg-white/10 rounded active:scale-95 transition-transform flex items-center"
              title="Preferensi Membaca"
              aria-label="Pengaturan Font"
            >
              aA
            </button>

            {/* Layar Penuh Toggle */}
            <button
              onClick={() => toggleFullScreen()}
              className="p-1 hover:bg-white/10 rounded-full transition-colors active:scale-95 text-white"
              title={isFullScreen ? 'Keluar Layar Penuh (atau klik 2x)' : 'Mode Layar Penuh (atau klik 2x)'}
              aria-label="Layar Penuh"
            >
              {isFullScreen ? (
                <Minimize2 className="w-5 h-5 stroke-[2.2] text-amber-300" />
              ) : (
                <Maximize2 className="w-5 h-5 stroke-[2.2]" />
              )}
            </button>
          </div>
        </div>

        {/* Sub-bar with Part Indicator & Navigation (< 1/3 Title >) matching Screenshot 1 */}
        <div className="bg-[#00796b] text-white/95 px-3 py-2 flex items-center justify-between border-t border-teal-600/40 text-xs">
          <button
            onClick={handlePrevBagian}
            disabled={activeBagianIdx === 0}
            className={`p-1 rounded-full ${
              activeBagianIdx === 0
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-white/10 active:scale-90'
            }`}
            aria-label="Bagian Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <div className="text-center px-2 flex-1">
            <div className="text-[11px] font-mono tracking-wide opacity-80">
              {activeBagianIdx + 1}/{HADLOROT_BAGIAN_DATA.length}
            </div>
            <div className="font-semibold text-xs sm:text-sm truncate">
              {currentBagian.fullTitle.replace(/^BAGIAN \d+:\s*/, '')}
            </div>
          </div>

          <button
            onClick={handleNextBagian}
            disabled={activeBagianIdx === HADLOROT_BAGIAN_DATA.length - 1}
            className={`p-1 rounded-full ${
              activeBagianIdx === HADLOROT_BAGIAN_DATA.length - 1
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-white/10 active:scale-90'
            }`}
            aria-label="Bagian Selanjutnya"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-gray-900/90 backdrop-blur-xs text-white text-xs font-semibold shadow-lg flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Double click & Swipe instruction banner */}
      <div className="px-4 py-1.5 bg-teal-50/80 border-b border-teal-100 flex items-center justify-between text-[11px] text-[#00695c] select-none">
        <span className="flex items-center gap-1.5 font-medium truncate">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span className="truncate">
            Ketuk 2x {isFullScreen ? 'keluar' : 'Layar Penuh'} • Geser ◀ Kiri / Kanan ▶ ganti bagian
          </span>
        </span>
        <button
          onClick={() => toggleFullScreen()}
          className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-teal-600/10 hover:bg-teal-600/20 text-[#00695c] underline ml-2"
        >
          {isFullScreen ? 'Mode Normal' : 'Layar Penuh'}
        </button>
      </div>

      {/* Audio Pembacaan Bar */}
      {isTtsSupported && (
        <div className="px-4 py-2 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between text-xs">
          <span className="text-[11px] font-semibold text-emerald-900 flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>Audio TTS ({currentBagian.sections.length} Bacaan)</span>
          </span>
          <button
            onClick={() => {
              const playlist: TtsTrackItem[] = currentBagian.sections.map((s, sIdx) => ({
                id: s.id,
                title: s.title || `${currentBagian.shortTitle} #${sIdx + 1}`,
                subtitle: currentBagian.shortTitle,
                arabic: s.arabic,
                latin: s.latin,
                translation: s.translation,
                repeat: s.repeat,
              }));
              playPlaylist(playlist, 0);
            }}
            className="px-2.5 py-1 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs active:scale-95 transition-all"
            title="Putar semua bacaan di bagian ini secara otomatis"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Putar Semua</span>
          </button>
        </div>
      )}

      {/* 
        Reading Verses List 
        White background with horizontal dividing lines exactly matching Screenshot 1 & 3
      */}
      <main
        className="w-full max-w-3xl mx-auto bg-white divide-y divide-gray-200 touch-pan-y"
        {...bindDoubleClick({
          onSwipeLeft: handleNextBagian,
          onSwipeRight: handlePrevBagian,
        })}
      >
        {currentBagian.sections.map((section, idx) => {
          const isSectionBookmarked = bookmarkedIds.includes(section.id);
          const currentCount = tapCounts[section.id] || 0;
          const maxCount = section.counterMax;
          const isCurrentPlaying = isItemPlaying(section.id);

          const trackItem: TtsTrackItem = {
            id: section.id,
            title: section.title || `${currentBagian.shortTitle} - No. ${idx + 1}`,
            subtitle: currentBagian.shortTitle,
            arabic: section.arabic,
            latin: section.latin,
            translation: section.translation,
            repeat: section.repeat,
          };

          const fullBagianPlaylist: TtsTrackItem[] = currentBagian.sections.map((s, sIdx) => ({
            id: s.id,
            title: s.title || `${currentBagian.shortTitle} #${sIdx + 1}`,
            subtitle: currentBagian.shortTitle,
            arabic: s.arabic,
            latin: s.latin,
            translation: s.translation,
            repeat: s.repeat,
          }));

          return (
            <article
              key={section.id}
              className={`py-4 px-4 sm:px-6 transition-all duration-200 ${
                isCurrentPlaying
                  ? 'bg-emerald-50/80 ring-2 ring-emerald-500/50 shadow-xs'
                  : 'hover:bg-gray-50/40'
              }`}
            >
              {/* Section Header with Title / Number and Audio + Bookmark actions */}
              <div className="mb-2.5 flex items-center justify-between text-xs text-teal-800 font-medium">
                <span className="font-semibold text-[11px] sm:text-xs text-gray-500 uppercase tracking-wide truncate max-w-[210px]">
                  {section.title || `BACAAN #${idx + 1}`}
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  {section.repeat && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-teal-50 text-[#00796b] font-bold border border-teal-200/60 font-mono">
                      {section.repeat}
                    </span>
                  )}

                  {/* Per-card TTS Audio Trigger */}
                  <TtsCardButton
                    compact
                    item={trackItem}
                    playlist={fullBagianPlaylist}
                  />

                  <button
                    onClick={(e) => toggleBookmark(section.id, e)}
                    className="p-1 text-gray-300 hover:text-amber-500 transition-colors"
                    title="Bookmark Doa"
                  >
                    {isSectionBookmarked ? (
                      <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ) : (
                      <Bookmark className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                </div>
              </div>

              {/* 
                Arabic Text 
                Rendered with Scheherazade New / Amiri / LPMQ font, high contrast black text,
                Rata tengah (text-center) untuk teks Maulid Al-Barzanji, text-right untuk dzikir/wirid lainnya
              */}
              <div
                className={`font-arabic font-bold text-gray-950 leading-[2.2] tracking-wide select-text py-1 ${
                  isMaulidBarzanji ? 'text-center' : 'text-right'
                }`}
                style={{
                  fontSize: `${prefs.arabicFontSize}px`,
                  wordSpacing: '2px',
                }}
              >
                {section.arabic.split('\n\n').map((paragraph, pIdx) => (
                  <p key={pIdx} className="mb-3 last:mb-0">
                    {paragraph}
                    {pIdx === section.arabic.split('\n\n').length - 1 &&
                      section.repeat && (
                        <span className={`inline-block font-mono text-base font-bold text-[#00897b] bg-teal-50/80 px-2 py-0.5 rounded border border-teal-100 ${
                          isMaulidBarzanji ? 'mx-2' : 'mr-2'
                        }`}>
                          {section.repeat}
                        </span>
                      )}
                  </p>
                ))}
              </div>

              {/* Latin Transliteration (Toggled in Settings) */}
              {prefs.showTransliterasi && section.latin && (
                <div
                  className={`mt-3 text-emerald-800 font-medium italic leading-relaxed bg-emerald-50/40 p-3 rounded-lg border border-emerald-100 select-text ${
                    isMaulidBarzanji ? 'text-center' : 'text-left'
                  }`}
                  style={{ fontSize: `${prefs.latinFontSize}px` }}
                >
                  {section.latin}
                </div>
              )}

              {/* Indonesian Translation (Toggled in Settings) */}
              {prefs.showTerjemah && section.translation && (
                <div
                  className={`mt-2 text-gray-600 leading-relaxed select-text pt-1 ${
                    isMaulidBarzanji ? 'text-center' : 'text-left'
                  }`}
                  style={{ fontSize: `${Math.max(12, prefs.latinFontSize - 1)}px` }}
                >
                  {section.translation}
                </div>
              )}

              {/* Interactive Tap Dzikir Counter (If repetition is required) */}
              {maxCount && (
                <div className="mt-3 pt-2.5 flex items-center justify-between border-t border-gray-100 text-xs">
                  <button
                    onClick={(e) => handleResetCounter(section.id, e)}
                    className="flex items-center gap-1 text-gray-400 hover:text-gray-600 active:scale-95 text-[11px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Hitungan</span>
                  </button>

                  <button
                    onClick={() => handleTapCounter(section.id, maxCount)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-bold text-xs transition-all active:scale-95 shadow-2xs ${
                      currentCount >= maxCount
                        ? 'bg-[#00897b] text-white'
                        : 'bg-teal-50 text-[#00796b] hover:bg-teal-100 border border-teal-200'
                    }`}
                  >
                    <span>Ketuk Dzikir:</span>
                    <span className="font-mono px-1.5 py-0.5 rounded bg-white text-[#00796b] shadow-2xs">
                      {currentCount} / {maxCount}
                    </span>
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </main>

      {/* Bagian Navigation Controls (Scroll / Geser Kanan-Kiri) */}
      <div className="mx-4 md:mx-auto max-w-3xl mt-6 p-4 rounded-2xl bg-teal-50/70 border border-teal-200/80 flex items-center justify-between gap-3 shadow-xs">
        <button
          onClick={handlePrevBagian}
          disabled={activeBagianIdx === 0}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
            activeBagianIdx === 0
              ? 'opacity-30 bg-stone-100 text-stone-400 cursor-not-allowed'
              : 'bg-white hover:bg-teal-100 text-[#00796b] shadow-xs border border-teal-200 active:scale-95'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <div className="text-center">
          <span className="text-[11px] font-bold text-teal-800 block">
            Bagian {activeBagianIdx + 1} dari {HADLOROT_BAGIAN_DATA.length}
          </span>
          <span className="text-[10px] text-teal-600 block">
            Geser ◀ Kiri / Kanan ▶
          </span>
        </div>

        <button
          onClick={handleNextBagian}
          disabled={activeBagianIdx === HADLOROT_BAGIAN_DATA.length - 1}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
            activeBagianIdx === HADLOROT_BAGIAN_DATA.length - 1
              ? 'opacity-30 bg-stone-100 text-stone-400 cursor-not-allowed'
              : 'bg-[#00796b] hover:bg-[#00695c] text-white shadow-xs active:scale-95'
          }`}
        >
          <span>Selanjutnya</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Official Booklet Adab Notice */}
      <div className="mx-4 md:mx-auto max-w-3xl my-2 p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-center">
        <p className="text-[11px] font-bold tracking-wider text-amber-900 uppercase flex items-center justify-center gap-1.5">
          <span>📖</span>
          <span>{currentBagian.adabNotice || HADLOROT_ISTIGHOTSAH_META.adabNotice}</span>
        </p>
      </div>

      {/* Bottom Footer Source Note */}
      <footer className="mt-4 px-4 py-6 bg-gray-50 border-t border-gray-200 text-center text-xs text-gray-500 space-y-2">
        <p className="font-semibold text-gray-700">
          🕌 {HADLOROT_ISTIGHOTSAH_META.title}
        </p>
        <p className="text-[11px] text-teal-800 font-bold">
          {HADLOROT_ISTIGHOTSAH_META.subtitle}
        </p>
        <p className="text-[11px] text-gray-500 max-w-sm mx-auto">
          {HADLOROT_ISTIGHOTSAH_META.fullSource}
        </p>
      </footer>

      {/* Modal: Preferensi Membaca (Matching Screenshot 2) */}
      <PreferensiMembacaModal
        isOpen={isPrefsOpen}
        onClose={() => setIsPrefsOpen(false)}
        preferences={prefs}
        onUpdatePreferences={updatePreferences}
      />

      {/* Modal: Informasi & Sumber */}
      {isInfoOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl space-y-4 text-gray-800">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-[#00897b] flex items-center gap-2">
                <Info className="w-5 h-5" />
                <span>Tentang Bacaan Ini</span>
              </h3>
              <button
                onClick={() => setIsInfoOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-gray-600">
              <div className="bg-teal-50 p-3 rounded-xl border border-teal-100 text-teal-900 space-y-1">
                <p className="font-extrabold text-sm text-[#00897b]">
                  {HADLOROT_ISTIGHOTSAH_META.title}
                </p>
                <p className="font-semibold">{HADLOROT_ISTIGHOTSAH_META.subtitle}</p>
                <p className="text-[11px] opacity-80">{HADLOROT_ISTIGHOTSAH_META.source}</p>
              </div>

              <p className="text-gray-700">
                Susunan Hadlorot, Istighosah, Rotib, dan Maulid resmi yang memuat lima bagian utama:
              </p>

              <ol className="list-decimal pl-4 space-y-1.5 text-gray-700 font-medium">
                <li>
                  <span className="font-bold">BAGIAN 1:</span> Hadlorot An-Nahdliyyah (Tawasul Lengkap kepada Nabi ﷺ, Para Nabi, Sahabat, Imam Madzhab, Masyayikh Tarekat, Wali Songo, & Muassis NU — Idarah Syu'biyyah JATMAN Kota Bekasi).
                </li>
                <li>
                  <span className="font-bold">BAGIAN 2:</span> Istighotsah Hadrotus Syeikh KH. Muhammad Hasyim Asy'ari (Asma'ul Husna & Wirid Pertolongan).
                </li>
                <li>
                  <span className="font-bold">BAGIAN 3:</span> Istighotsah KH. Romli Tamim (Hishnul Mukmin & Munajat Pembelaan Umat).
                </li>
                <li>
                  <span className="font-bold">BAGIAN 4:</span> Rotib Syaikhona Kholil Bangkalan (KH. Muhammad Kholil bin Yasin — Kepang, Bangkalan: Wirid Istighfar, Dzikir Pengagungan Arsy, Tasbih Semesta, Shalawat Penyingkap Segala Perkara, & Doa Ziarah Haramain).
                </li>
                <li>
                  <span className="font-bold">BAGIAN 5:</span> Maulid Al-Barzanji (As-Sayyid Ja'far bin Hasan Al-Barzanji — Naskah Lengkap 18 Bab, Mahallul Qiyam & Doa Penutup Khatam Maulid).
                </li>
              </ol>

              <div className="pt-2 border-t text-[11px] text-gray-500 italic space-y-1">
                <div>✅ {HADLOROT_ISTIGHOTSAH_META.fullSource}</div>
                <div>✅ Sumber Rotib: Lajnah Turotsil Mursyidin Syaikhona Muhammad Kholil — Bangkalan, Madura</div>
              </div>
            </div>

            <button
              onClick={() => setIsInfoOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#00897b] text-white font-bold text-xs hover:bg-[#00796b] active:scale-98 transition-transform"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
