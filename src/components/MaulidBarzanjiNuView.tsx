import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, ChevronRight, ChevronLeft, Info, X, Sliders, Type, Check, Volume2, Play } from 'lucide-react';
import { BARZANJI_NU_ONLINE_DATA, BarzanjiNuChapter } from '../data/barzanjiNuOnlineData';
import { useTextToSpeech } from '../context/TextToSpeechContext';
import { useMaulidAudio } from '../context/MaulidAudioContext';
import { TtsCardButton } from './TtsCardButton';
import { MaulidAudioPlayer } from './MaulidAudioPlayer';
import { getBarzanjiAudioChapterForDigital } from '../data/barzanjiAudioData';
import { MaulidAudioChapter } from '../data/maulidAudioTracks';
import { barzanjiChapterToTts, getMaulidStyleLabel } from '../utils/maulidAudio';

interface MaulidBarzanjiNuViewProps {
  onBack: () => void;
}

export const MaulidBarzanjiNuView: React.FC<MaulidBarzanjiNuViewProps> = ({ onBack }) => {
  // State: activeChapterIndex === null => Daftar Bab (Screenshot 1), number => Reader View (Screenshot 2)
  const [activeChapterIndex, setActiveChapterIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Display preferences
  const [arabicFontSize, setArabicFontSize] = useState<number>(() => {
    const saved = localStorage.getItem('mds_nu_barzanji_font_size');
    return saved ? parseInt(saved, 10) : 24;
  });
  const [showLatin, setShowLatin] = useState<boolean>(() => {
    const saved = localStorage.getItem('mds_nu_barzanji_show_latin');
    return saved !== null ? saved === 'true' : true;
  });
  const [showTranslation, setShowTranslation] = useState<boolean>(() => {
    const saved = localStorage.getItem('mds_nu_barzanji_show_trans');
    return saved !== null ? saved === 'true' : true;
  });
  const [arabicFontFamily, setArabicFontFamily] = useState<string>(() => {
    return localStorage.getItem('mds_nu_barzanji_font_family') || 'amiri';
  });

  const { isSupported: isTtsSupported } = useTextToSpeech();
  const {
    activeTrackId,
    isPlaying: isMaulidPlaying,
    activeChapter: activeAudioChapter,
  } = useMaulidAudio();
  const [autoFollowAudio, setAutoFollowAudio] = useState(false);

  // Modals
  const [isFontModalOpen, setIsFontModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('mds_nu_barzanji_font_size', arabicFontSize.toString());
  }, [arabicFontSize]);

  useEffect(() => {
    localStorage.setItem('mds_nu_barzanji_show_latin', showLatin.toString());
  }, [showLatin]);

  useEffect(() => {
    localStorage.setItem('mds_nu_barzanji_show_trans', showTranslation.toString());
  }, [showTranslation]);

  useEffect(() => {
    localStorage.setItem('mds_nu_barzanji_font_family', arabicFontFamily);
  }, [arabicFontFamily]);

  // Scroll to top on chapter change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeChapterIndex]);

  // Auto-follow text when Al-Barzanji MP3 moves to another chapter
  useEffect(() => {
    if (!autoFollowAudio || !isMaulidPlaying || activeTrackId !== 'barzanji') return;
    if (!activeAudioChapter.digitalChapterId) return;
    const idx = BARZANJI_NU_ONLINE_DATA.findIndex((c) => c.id === activeAudioChapter.digitalChapterId);
    if (idx !== -1 && idx !== activeChapterIndex) {
      setActiveChapterIndex(idx);
    }
  }, [autoFollowAudio, isMaulidPlaying, activeTrackId, activeAudioChapter, activeChapterIndex]);

  const handleJumpToAudioChapter = (ch: MaulidAudioChapter) => {
    if (!ch.digitalChapterId) return;
    const idx = BARZANJI_NU_ONLINE_DATA.findIndex((c) => c.id === ch.digitalChapterId);
    if (idx !== -1) {
      setActiveChapterIndex(idx);
    }
  };

  // Filtered chapters for search in Daftar Bab
  const filteredChapters = BARZANJI_NU_ONLINE_DATA.filter(chap => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      chap.title.toLowerCase().includes(query) ||
      chap.arabicTitle.includes(searchQuery) ||
      chap.latin.toLowerCase().includes(query) ||
      chap.translation.toLowerCase().includes(query) ||
      chap.number.toString() === query
    );
  });

  // Current active chapter object
  const currentChapter: BarzanjiNuChapter | null = 
    activeChapterIndex !== null ? BARZANJI_NU_ONLINE_DATA[activeChapterIndex] || null : null;

  // Handler for navigation between chapters
  const handlePrevChapter = () => {
    if (activeChapterIndex !== null && activeChapterIndex > 0) {
      setActiveChapterIndex(activeChapterIndex - 1);
    }
  };

  const handleNextChapter = () => {
    if (activeChapterIndex !== null && activeChapterIndex < BARZANJI_NU_ONLINE_DATA.length - 1) {
      setActiveChapterIndex(activeChapterIndex + 1);
    }
  };

  // Font family helper
  const getFontFamilyClass = () => {
    switch (arabicFontFamily) {
      case 'scheherazade':
        return 'font-scheherazade';
      case 'lateef':
        return 'font-lateef';
      case 'noto':
        return 'font-noto-naskh';
      default:
        return 'font-amiri';
    }
  };

  return (
    <div className="min-h-full bg-[#f8fafc] text-stone-900 flex flex-col font-sans select-text">
      {/* ========================================================
          SCREEN 1: DAFTAR BAB (TOC) — Identical to Screenshot 1
          ======================================================== */}
      {activeChapterIndex === null ? (
        <div className="flex-1 flex flex-col bg-white pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
          {/* Top Header - Authentic NU Online Teal #008b76 */}
          <header className="sticky top-0 z-30 bg-[#008b76] px-4 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 flex items-center gap-3 shadow-sm">
            <button
              id="btn-back-nu-barzanji-toc"
              onClick={onBack}
              className="p-1 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer"
              title="Kembali ke Bacaan MDS"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
            <h1 className="text-white font-medium text-lg tracking-normal flex-1">
              Maulid Barzanji
            </h1>
            <button
              onClick={() => setIsInfoModalOpen(true)}
              className="p-1 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer"
              title="Informasi Kitab"
            >
              <Info className="w-5 h-5 stroke-[2]" />
            </button>
          </header>

          {/* Authentic Offline MP3 Player for Maulid Al-Barzanji */}
          <div className="px-4 pt-3 pb-1 bg-white">
            <MaulidAudioPlayer
              trackId="barzanji"
              variant="card"
              onJumpToChapter={handleJumpToAudioChapter}
            />
          </div>

          {/* Search Bar - Identical to Screenshot 1 */}
          <div className="px-4 pt-3 pb-2.5 bg-white">
            <div className="bg-[#f2f4f6] rounded-xl flex items-center px-3.5 py-2.5 gap-2.5">
              <Search className="w-4 h-4 text-slate-400 shrink-0 stroke-[2.5]" />
              <input
                id="input-search-barzanji"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari"
                className="w-full bg-transparent border-none outline-none text-sm text-slate-800 placeholder:text-slate-400 font-normal"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Chapters List - Identical to Screenshot 1 */}
          <div className="flex-1 divide-y divide-slate-100 bg-white">
            {filteredChapters.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                Tidak ada bab yang sesuai dengan pencarian "{searchQuery}"
              </div>
            ) : (
              filteredChapters.map((chapter) => {
                // Find actual original index in full array
                const origIndex = BARZANJI_NU_ONLINE_DATA.findIndex(c => c.id === chapter.id);
                return (
                  <button
                    key={chapter.id}
                    id={`btn-chapter-row-${chapter.number}`}
                    onClick={() => setActiveChapterIndex(origIndex)}
                    className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 active:bg-emerald-50/40 transition-colors cursor-pointer group"
                  >
                    {/* Chapter Number in NU Online Teal */}
                    <span className="text-[#008b76] font-bold text-sm sm:text-base w-7 shrink-0 text-left">
                      {chapter.number}
                    </span>

                    {/* Chapter Title */}
                    <span className="text-[#1e293b] font-normal text-sm sm:text-[15px] flex-1 truncate pr-3 group-hover:text-[#008b76] transition-colors">
                      {chapter.title}
                    </span>

                    {/* Right Chevron */}
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                );
              })
            )}
          </div>

          {/* Bottom Footer Info */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 text-center text-xs text-slate-500">
            <p className="font-medium text-slate-600">Kitab Maulid Al-Barzanji • Versi NU Online</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Lajnah Ta'lif wan Nasyr (LTN) Nahdlatul Ulama & PAC Rawalumbu</p>
          </div>
        </div>
      ) : (
        /* ========================================================
           SCREEN 2: READER VIEW — Identical to Screenshot 2
           ======================================================== */
        <div className="flex-1 flex flex-col bg-white pb-[calc(6rem+env(safe-area-inset-bottom))]">
          {/* Unified Sticky Top Header & Chapter Switcher */}
          <div className="sticky top-0 z-30 shadow-xs">
            <header className="bg-[#008b76] px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 flex items-center justify-between">
              {/* Back to Daftar Bab */}
              <button
                id="btn-back-to-toc"
                onClick={() => setActiveChapterIndex(null)}
                className="p-1 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer flex items-center gap-1.5"
                title="Kembali ke Daftar Bab"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
              </button>

              {/* Right Action Icons: Info & aA Font Settings */}
              <div className="flex items-center gap-3">
                <button
                  id="btn-open-info-modal"
                  onClick={() => setIsInfoModalOpen(true)}
                  className="p-1 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer"
                  title="Info Kitab & Sanad"
                >
                  <Info className="w-5 h-5 stroke-[2]" />
                </button>

                <button
                  id="btn-open-font-modal"
                  onClick={() => setIsFontModalOpen(true)}
                  className="text-white font-semibold text-base px-2 py-0.5 rounded-md hover:bg-white/15 transition-colors cursor-pointer flex items-center justify-center tracking-tight"
                  title="Pengaturan Ukuran Font & Terjemahan"
                >
                  aA
                </button>
              </div>
            </header>

            {/* Subheader / Chapter Switcher */}
            <div className="bg-white border-b border-stone-200 px-4 py-2.5 flex items-center justify-between">
              {/* Prev Chapter Arrow */}
              <button
                id="btn-prev-chapter"
                onClick={handlePrevChapter}
                disabled={activeChapterIndex === 0}
                className={`p-1.5 rounded-full transition-colors ${
                  activeChapterIndex === 0 
                    ? 'text-stone-300 cursor-not-allowed' 
                    : 'text-[#008b76] hover:bg-emerald-50 active:bg-emerald-100 cursor-pointer'
                }`}
                title="Bab Sebelumnya"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>

              {/* Center: Chapter Index (1/20) & Title */}
              <button 
                onClick={() => setActiveChapterIndex(null)}
                className="flex flex-col items-center justify-center text-center max-w-[220px] sm:max-w-md px-2 cursor-pointer group"
                title="Klik untuk memilih bab lain"
              >
                <span className="text-[11px] font-medium text-stone-500 tracking-wide">
                  {currentChapter ? `${currentChapter.number}/20` : '1/20'}
                </span>
                <span className="text-xs sm:text-sm font-bold text-stone-800 truncate w-full group-hover:text-[#008b76] transition-colors">
                  {currentChapter ? currentChapter.title : ''}
                </span>
              </button>

              {/* Next Chapter Arrow */}
              <button
                id="btn-next-chapter"
                onClick={handleNextChapter}
                disabled={activeChapterIndex === BARZANJI_NU_ONLINE_DATA.length - 1}
                className={`p-1.5 rounded-full transition-colors ${
                  activeChapterIndex === BARZANJI_NU_ONLINE_DATA.length - 1
                    ? 'text-stone-300 cursor-not-allowed' 
                    : 'text-[#008b76] hover:bg-emerald-50 active:bg-emerald-100 cursor-pointer'
                }`}
                title="Bab Selanjutnya"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Reader Body Area - Identical to Screenshot 2 */}
          <main className="flex-1 bg-white px-4 sm:px-8 py-6 max-w-3xl mx-auto w-full">
            {/* Arabic Title Calligraphy - Centered as in Screenshot 2 */}
            <div className="text-center pt-2 pb-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-arabic text-stone-900 tracking-wide select-text">
                مَوْلِدُ الْبَرْزَنْجِيْ
              </h2>
            </div>

            {/* Decorative Sholawat / Tarji' Banner (Bronze #98592b) - Screenshot 2 */}
            <div className="text-center py-2 px-3 my-4 border-y border-stone-200/90 bg-[#fdfbf7]/70">
              <p className="text-base sm:text-lg font-arabic font-bold text-[#98592b] leading-relaxed select-text">
                ۞ الْجَنَّةُ وَنَعِيْمُهَا سَعْدٌ لِمَنْ يُصَلِّيْ وَيُسَلِّمُ وَيُبَارِكُ عَلَيْهِ ۞
              </p>
            </div>

            {/* Authentic Offline MP3 Player synced to this chapter */}
            {currentChapter && (() => {
              const syncInfo = getBarzanjiAudioChapterForDigital(currentChapter.id);
              return (
                <div className="my-3 space-y-2">
                  <MaulidAudioPlayer
                    trackId="barzanji"
                    variant="compact"
                    targetChapter={syncInfo.chapter}
                    isExactChapterMatch={syncInfo.isExactMatch}
                    autoFollow={autoFollowAudio}
                    onToggleAutoFollow={() => setAutoFollowAudio((v) => !v)}
                    onJumpToChapter={handleJumpToAudioChapter}
                  />
                  {isTtsSupported && (() => {
                    const ttsItem = barzanjiChapterToTts(currentChapter);
                    return (
                      <div className="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between gap-2 text-xs">
                        <div className="min-w-0 flex items-center gap-2">
                          <Volume2 className="w-4 h-4 text-[#008b76] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-emerald-950 truncate">
                              TTS AI • {getMaulidStyleLabel(ttsItem.stylePreset)}
                            </p>
                            <p className="text-[10px] text-emerald-700/90 truncate">
                              Alternatif suara otomatis per bab
                            </p>
                          </div>
                        </div>
                        <TtsCardButton
                          item={ttsItem}
                          playlist={BARZANJI_NU_ONLINE_DATA.map(barzanjiChapterToTts)}
                        />
                      </div>
                    );
                  })()}
                </div>
              );
            })()}

            {/* Arabic Main Content */}
            {currentChapter && (
              <div className="mt-6 mb-8">
                {/* Paragraphs */}
                <div 
                  className={`text-right leading-[2.5] text-stone-900 font-medium ${getFontFamilyClass()}`}
                  style={{ 
                    fontSize: `${arabicFontSize}px`,
                    direction: 'rtl'
                  }}
                >
                  {currentChapter.arabic.split('\n\n').map((paragraph, pIdx) => (
                    <p key={pIdx} className="mb-6 whitespace-pre-line tracking-wide select-text">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Latin Transliteration (Toggleable) */}
                {showLatin && currentChapter.latin && (
                  <div className="mt-8 pt-5 border-t border-dashed border-stone-200">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="w-1.5 h-3.5 bg-[#008b76] rounded-full" />
                      <h4 className="text-[11px] font-bold tracking-wider uppercase text-[#008b76]">
                        Transliterasi Latin
                      </h4>
                    </div>
                    <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 text-xs sm:text-[13px] text-stone-700 leading-relaxed italic font-serif select-text">
                      {currentChapter.latin}
                    </div>
                  </div>
                )}

                {/* Indonesian Translation (Toggleable) */}
                {showTranslation && currentChapter.translation && (
                  <div className="mt-6">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="w-1.5 h-3.5 bg-emerald-600 rounded-full" />
                      <h4 className="text-[11px] font-bold tracking-wider uppercase text-emerald-800">
                        Terjemahan Bahasa Indonesia
                      </h4>
                    </div>
                    <div className="p-3.5 sm:p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/70 text-xs sm:text-[13px] text-stone-800 leading-relaxed select-text">
                      {currentChapter.translation}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Chapter Navigation Controls */}
            <div className="mt-10 pt-6 border-t border-stone-200 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={handlePrevChapter}
                  disabled={activeChapterIndex === 0}
                  className={`flex-1 py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeChapterIndex === 0
                      ? 'border-stone-200 text-stone-300 bg-stone-50 cursor-not-allowed'
                      : 'border-[#008b76] text-[#008b76] bg-white hover:bg-emerald-50'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                  <span>Bab Sebelumnya</span>
                </button>

                <button
                  onClick={handleNextChapter}
                  disabled={activeChapterIndex === BARZANJI_NU_ONLINE_DATA.length - 1}
                  className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeChapterIndex === BARZANJI_NU_ONLINE_DATA.length - 1
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      : 'bg-[#008b76] text-white hover:bg-[#007463] shadow-sm'
                  }`}
                >
                  <span>Bab Selanjutnya</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <button
                onClick={() => setActiveChapterIndex(null)}
                className="w-full py-2.5 text-center text-xs font-semibold text-stone-600 hover:text-[#008b76] transition-colors cursor-pointer"
              >
                Lihat Semua Daftar Bab (1–20)
              </button>
            </div>
          </main>
        </div>
      )}

      {/* ========================================================
          FONT & DISPLAY SETTINGS MODAL (`aA`)
          ======================================================== */}
      {isFontModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setIsFontModalOpen(false)}
        >
          <div 
            className="w-full max-w-md bg-white rounded-t-2xl sm:rounded-2xl p-5 shadow-2xl border border-slate-100 flex flex-col gap-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Type className="w-5 h-5 text-[#008b76]" />
                <h3 className="font-bold text-stone-800 text-base">Pengaturan Tampilan</h3>
              </div>
              <button
                onClick={() => setIsFontModalOpen(false)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Arabic Font Size Slider */}
            <div>
              <div className="flex items-center justify-between text-xs text-stone-600 mb-2">
                <span className="font-semibold">Ukuran Huruf Arab</span>
                <span className="font-mono font-bold text-[#008b76] bg-emerald-50 px-2 py-0.5 rounded-full">
                  {arabicFontSize}px
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-stone-400">A-</span>
                <input
                  type="range"
                  min={18}
                  max={38}
                  step={2}
                  value={arabicFontSize}
                  onChange={(e) => setArabicFontSize(parseInt(e.target.value, 10))}
                  className="flex-1 accent-[#008b76] cursor-pointer"
                />
                <span className="text-base font-bold text-stone-700">A+</span>
              </div>
              {/* Preview */}
              <div className="mt-2.5 p-3 rounded-xl bg-slate-50 text-right font-arabic text-stone-800 border border-slate-200/60" style={{ fontSize: `${arabicFontSize}px` }}>
                بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ
              </div>
            </div>

            {/* Toggle Latin */}
            <div className="flex items-center justify-between py-2 border-t border-slate-100">
              <div>
                <p className="text-sm font-semibold text-stone-800">Transliterasi Latin</p>
                <p className="text-xs text-stone-500">Tampilkan teks latin pembacaan</p>
              </div>
              <button
                onClick={() => setShowLatin(!showLatin)}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                  showLatin ? 'bg-[#008b76] justify-end' : 'bg-slate-200 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
              </button>
            </div>

            {/* Toggle Translation */}
            <div className="flex items-center justify-between py-2 border-t border-slate-100">
              <div>
                <p className="text-sm font-semibold text-stone-800">Terjemahan Indonesia</p>
                <p className="text-xs text-stone-500">Tampilkan arti dan makna bab</p>
              </div>
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                  showTranslation ? 'bg-[#008b76] justify-end' : 'bg-slate-200 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
              </button>
            </div>

            {/* Arabic Font Style Choice */}
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-stone-600 mb-2">Gaya Font Arab</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'amiri', name: 'Amiri (Standar NU)' },
                  { id: 'scheherazade', name: 'Scheherazade' },
                  { id: 'lateef', name: 'Lateef' },
                  { id: 'noto', name: 'Noto Naskh' }
                ].map(font => (
                  <button
                    key={font.id}
                    onClick={() => setArabicFontFamily(font.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border flex items-center justify-between cursor-pointer transition-colors ${
                      arabicFontFamily === font.id
                        ? 'border-[#008b76] bg-emerald-50/80 text-[#008b76] font-bold'
                        : 'border-slate-200 text-stone-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{font.name}</span>
                    {arabicFontFamily === font.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={() => setIsFontModalOpen(false)}
              className="w-full mt-2 py-2.5 rounded-xl bg-[#008b76] text-white font-semibold text-sm hover:bg-[#007463] transition-colors cursor-pointer"
            >
              Simpan & Terapkan
            </button>
          </div>
        </div>
      )}

      {/* ========================================================
          INFO MODAL (`(i)`)
          ======================================================== */}
      {isInfoModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setIsInfoModalOpen(false)}
        >
          <div 
            className="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl border border-slate-100 flex flex-col gap-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-[#008b76]" />
                <h3 className="font-bold text-stone-800 text-base">Tentang Kitab Al-Barzanji</h3>
              </div>
              <button
                onClick={() => setIsInfoModalOpen(false)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs sm:text-sm text-stone-600 space-y-3 leading-relaxed">
              <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200/60">
                <p className="font-bold text-[#008b76] text-sm mb-1">
                  عِقْدُ الْجَوْهَرِ فِي مَوْلِدِ النَّبِيِّ الْأَزْهَرِ
                </p>
                <p className="text-xs text-stone-700">
                  Kitab Maulid Al-Barzanji karangan <strong>Sayyid Ja'far bin Hasan bin Abdul Karim Al-Husaini Al-Barzanji</strong> (1716–1763 M / 1126–1177 H), Mufti Madinah Al-Munawwarah.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-800 mb-1">Layout & Tampilan:</h4>
                <p>
                  Mengadopsi tata letak antarmuka resmi <strong>Quran NU Online</strong> (Lajnah Ta'lif wan Nasyr PBNU) dengan pembagian 20 bab terstruktur, ornamen sholawat tarji', serta kemudahan navigasi bab dan pembacaan.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-800 mb-1">Sumber Rujukan:</h4>
                <p className="font-mono text-xs text-[#008b76]">
                  https://quran.nu.or.id/maulid/maulidul-barzanji
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 text-[11px] text-stone-400 text-center">
                PAC GP Ansor Rawalumbu • Majelis Dzikir dan Sholawat Rijalul Ansor
              </div>
            </div>

            <button
              onClick={() => setIsInfoModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-stone-700 font-semibold text-sm transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
