import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookMarked, Layers, Share2, Maximize2, Minimize2, Sparkles, Volume2 } from 'lucide-react';
import { BEDAH_KITAB_DATA } from '../data/appData';
import { KitabItem } from '../types';
import { useReadingFullscreen } from '../context/ReadingFullscreenContext';
import { useTextToSpeech, TtsTrackItem } from '../context/TextToSpeechContext';
import { TtsCardButton } from './TtsCardButton';

interface BedahKitabViewProps {
  onBack: () => void;
}

export const BedahKitabView: React.FC<BedahKitabViewProps> = ({ onBack }) => {
  const [selectedKitab, setSelectedKitab] = useState<KitabItem | null>(null);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const { isFullScreen, toggleFullScreen, bindDoubleClick } = useReadingFullscreen();
  const { isItemPlaying, playPlaylist, isSupported: isTtsSupported } = useTextToSpeech();

  const handleShare = () => {
    if (selectedKitab) {
      navigator.clipboard.writeText(
        `Kajian ${selectedKitab.title} oleh ${selectedKitab.author} - Majelis Dzikir Dan Sholawat Rijalul Ansor PAC Rawalumbu`
      );
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2000);
    }
  };

  const handleNextChapter = () => {
    if (selectedKitab && activeChapterIndex < selectedKitab.chapters.length - 1) {
      setActiveChapterIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevChapter = () => {
    if (activeChapterIndex > 0) {
      setActiveChapterIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (selectedKitab) {
    const chapter = selectedKitab.chapters[activeChapterIndex];
    return (
      <div className="w-full min-h-full bg-stone-50 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-slate-800">
        {/* Detail Header */}
        <header className="sticky top-0 z-30 bg-[#09532e] text-white shadow-md px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 flex items-center justify-between">
          <button
            onClick={() => setSelectedKitab(null)}
            className="flex items-center gap-1 py-1 px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-semibold"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Daftar Kitab</span>
          </button>
          <h2 className="text-sm font-bold truncate max-w-[180px] text-center font-display">
            {selectedKitab.title}
          </h2>
          <div className="flex items-center gap-1">
            <button
              onClick={() => toggleFullScreen()}
              className="p-1.5 rounded-lg bg-white/10 active:bg-white/20 text-white"
              title={isFullScreen ? 'Keluar Layar Penuh (atau klik 2x)' : 'Mode Layar Penuh (atau klik 2x)'}
            >
              {isFullScreen ? (
                <Minimize2 className="w-4 h-4 text-amber-300" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={handleShare}
              className="p-1.5 rounded-lg bg-white/10 active:bg-white/20 text-white"
              title="Bagikan Kajian"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </header>

        {copiedNotification && (
          <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-stone-900/90 text-white text-xs px-3 py-1.5 rounded-full shadow-lg">
            Info kajian berhasil disalin!
          </div>
        )}

        {/* Tip Banner */}
        <div className="px-4 py-1.5 bg-emerald-950/20 text-emerald-800 text-[11px] flex items-center justify-between border-b border-emerald-200/50 select-none">
          <span className="flex items-center gap-1.5 font-medium truncate">
            <Sparkles className="w-3 h-3 text-amber-600 shrink-0" />
            <span className="truncate">
              Ketuk 2x {isFullScreen ? 'keluar' : 'Layar Penuh'} • Geser ◀ Kiri / Kanan ▶ ganti bab
            </span>
          </span>
          <button
            onClick={() => toggleFullScreen()}
            className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-700/10 text-emerald-800 underline ml-2"
          >
            {isFullScreen ? 'Mode Normal' : 'Layar Penuh'}
          </button>
        </div>

        {/* Kitab Header Banner */}
        <div className="p-4 bg-gradient-to-b from-emerald-100/70 to-stone-50 border-b border-emerald-200">
          <div className="flex items-center gap-2">
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-800 text-white font-extrabold uppercase">
              {selectedKitab.category}
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Muallif: {selectedKitab.author}
            </span>
          </div>

          <h3 className="text-2xl font-bold font-arabic text-emerald-950 mt-2">
            {selectedKitab.arabicTitle}
          </h3>
          <p className="text-xs text-stone-600 mt-2 leading-relaxed">
            {selectedKitab.summary}
          </p>
        </div>

        {/* Chapter Selector Tabs */}
        <div className="p-3 bg-white border-b border-stone-200 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-emerald-700" />
              <span>Daftar Bab Pembahasan ({selectedKitab.chapters.length} Bab):</span>
            </p>
            <span className="text-[11px] font-bold text-[#09532e] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              {activeChapterIndex + 1} / {selectedKitab.chapters.length}
            </span>
          </div>

          {/* Quick Dropdown Selector for Fast Navigation across all chapters */}
          <div className="relative">
            <select
              value={activeChapterIndex}
              onChange={(e) => {
                setActiveChapterIndex(Number(e.target.value));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full bg-stone-50 hover:bg-stone-100 border border-stone-300 text-stone-800 text-xs font-semibold rounded-xl px-3 py-2 pr-8 focus:ring-2 focus:ring-emerald-500 focus:outline-none appearance-none cursor-pointer"
            >
              {selectedKitab.chapters.map((ch, idx) => (
                <option key={idx} value={idx}>
                  {ch.nomorPasal ? `[${ch.nomorPasal}] ` : `Bab ${idx + 1}: `}{ch.title}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-stone-400 text-[10px]">
              ▼
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 touch-pan-x">
            {selectedKitab.chapters.map((ch, idx) => {
              const label =
                ch.nomorPasal ||
                (ch.title.startsWith('PASAL')
                  ? ch.title.split(':')[0]
                  : ch.title.toLowerCase().includes('mukaddimah')
                  ? 'Mukaddimah'
                  : ch.title.startsWith('Qanun') || ch.title.includes('Qanun')
                  ? 'Qanun Asasi'
                  : ch.title.startsWith('Khitthah')
                  ? 'Khitthah NU'
                  : `Bab ${idx + 1}`);

              return (
                <button
                  key={idx}
                  onClick={() => setActiveChapterIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    activeChapterIndex === idx
                      ? 'bg-[#09532e] text-white shadow-xs'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter Content Card */}
        {chapter && (
          <div
            className="p-4 max-w-3xl mx-auto space-y-4 touch-pan-y"
            {...bindDoubleClick({
              onSwipeLeft: handleNextChapter,
              onSwipeRight: handlePrevChapter,
            })}
          >
            <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm space-y-4">
              <div className="border-b border-stone-100 pb-3">
                <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 uppercase tracking-wider">
                    {chapter.nomorPasal || `Bagian ${activeChapterIndex + 1}`}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isTtsSupported && (
                      <TtsCardButton
                        compact
                        item={{
                          id: `kitab-${selectedKitab.id}-${activeChapterIndex}`,
                          title: `${selectedKitab.title}: ${chapter.title}`,
                          subtitle: selectedKitab.author,
                          arabic: chapter.dalil || '',
                          translation: `${chapter.title}. ${chapter.summary}. ${chapter.content}`,
                        }}
                        playlist={selectedKitab.chapters.map((ch, cIdx) => ({
                          id: `kitab-${selectedKitab.id}-${cIdx}`,
                          title: `${selectedKitab.title}: ${ch.title}`,
                          subtitle: selectedKitab.author,
                          arabic: ch.dalil || '',
                          translation: `${ch.title}. ${ch.summary}. ${ch.content}`,
                        }))}
                      />
                    )}
                    {chapter.id && (
                      <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-stone-100 text-stone-500 border border-stone-200">
                        ID: {chapter.id}
                      </span>
                    )}
                  </div>
                </div>
                <h4 className="text-lg font-bold text-[#094c2a] mt-1 font-display">
                  {chapter.title}
                </h4>
                <p className="text-xs font-medium text-stone-500 mt-1 italic">
                  "{chapter.summary}"
                </p>
              </div>

              {/* Pokok-Pokok Pembahasan (Ringkasan Terstruktur APK) */}
              {chapter.poinUtama && chapter.poinUtama.length > 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/90 space-y-2">
                  <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    Pokok-Pokok Pembahasan:
                  </span>
                  <ul className="space-y-1.5 text-xs text-stone-800">
                    {chapter.poinUtama.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Dalil / Arabic Reference if present */}
              {chapter.dalil && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/70 space-y-1.5">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                    <BookMarked className="w-3 h-3" />
                    Landasan Dalil:
                  </span>
                  <p
                    className={`font-arabic text-emerald-950 leading-loose text-base whitespace-pre-line ${
                      selectedKitab.id.includes('barzanji') ? 'text-center' : 'text-right'
                    }`}
                  >
                    {chapter.dalil}
                  </p>
                </div>
              )}

              {/* In-depth content */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-700">
                  Ulasan & Penjelasan Lengkap:
                </span>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">
                  {chapter.content}
                </p>
              </div>

              {/* Catatan Aplikasi / Pesan Aplikatif */}
              {chapter.catatanAplikasi && (
                <div className="p-3 rounded-xl bg-teal-50/90 border border-teal-200 text-xs text-teal-950 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-[11px] text-teal-900 uppercase tracking-wide">
                      Catatan Aplikasi:
                    </span>
                    <p className="mt-0.5 text-xs text-teal-800 leading-relaxed">
                      {chapter.catatanAplikasi}
                    </p>
                  </div>
                </div>
              )}

              {/* Footnote / Tag */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400">
                <span>Majelis Dzikir Dan Sholawat Rijalul Ansor</span>
                <span>PAC Rawalumbu</span>
              </div>
            </div>

            {/* Chapter Navigation Controls */}
            <div className="p-3.5 rounded-2xl bg-stone-100/90 border border-stone-200 flex items-center justify-between gap-2 shadow-xs">
              <button
                onClick={handlePrevChapter}
                disabled={activeChapterIndex === 0}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeChapterIndex === 0
                    ? 'opacity-30 bg-stone-200/60 text-stone-400 cursor-not-allowed'
                    : 'bg-white text-stone-700 shadow-xs border border-stone-200 active:scale-95'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Bab Sebelumnya</span>
              </button>

              <div className="text-center">
                <span className="text-[11px] font-bold text-[#09532e] block">
                  Bab {activeChapterIndex + 1} dari {selectedKitab.chapters.length}
                </span>
                <span className="text-[10px] text-stone-500 block">
                  Geser ◀ Kiri / Kanan ▶
                </span>
              </div>

              <button
                onClick={handleNextChapter}
                disabled={activeChapterIndex === selectedKitab.chapters.length - 1}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeChapterIndex === selectedKitab.chapters.length - 1
                    ? 'opacity-30 bg-stone-200/60 text-stone-400 cursor-not-allowed'
                    : 'bg-[#09532e] hover:bg-[#073f22] text-white shadow-xs active:scale-95'
                }`}
              >
                <span>Bab Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Kitab List
  return (
    <div className="w-full min-h-full bg-stone-50 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-slate-800">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#09532e] text-white shadow-md px-4 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Beranda</span>
        </button>
        <h1 className="text-base font-bold font-display uppercase tracking-wide">
          KITAB KUNING
        </h1>
        <div className="w-16" />
      </header>

      {/* Intro Banner */}
      <div className="p-4 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white">
        <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
          Khazanah Keilmuan Pesantren & Aswaja
        </span>
        <h2 className="text-lg font-bold font-display mt-0.5">
          Kajian Ilmiah MDS Rijalul Ansor
        </h2>
        <p className="text-xs text-emerald-100/90 mt-1 leading-relaxed">
          Memperdalam sanad keilmuan para ulama salafus sholih, memperkuat amaliyah ubudiyyah, dan membentengi aqidah kaum muda Nahdliyin.
        </p>
      </div>

      {/* Kitab Cards with 3D Folder/Binder Styling */}
      <div className="p-4 max-w-3xl mx-auto space-y-4">
        {BEDAH_KITAB_DATA.map((kitab, kIdx) => (
          <button
            key={kitab.id}
            onClick={() => {
              setSelectedKitab(kitab);
              setActiveChapterIndex(0);
            }}
            className="w-full text-left p-4 rounded-2xl bg-gradient-to-b from-[#ffffff] via-[#fcfaf5] to-[#f5edd9] border border-[#ded3be] shadow-[0_5px_0_0_#cfbea0,0_8px_16px_rgba(80,60,30,0.12),inset_0_1px_0_0_rgba(255,255,255,0.95)] active:translate-y-[3px] active:shadow-[0_2px_0_0_#cfbea0,0_4px_8px_rgba(80,60,30,0.1)] transition-all duration-150 flex flex-col justify-between group space-y-3 relative overflow-hidden cursor-pointer"
          >
            {/* Top-Left Folder Tag */}
            <div className="absolute -top-[1px] left-3 px-2 py-0.5 rounded-b-md bg-[#09532e] text-[9px] font-extrabold tracking-widest text-amber-300 uppercase shadow-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>KITAB #{kIdx + 1}</span>
            </div>

            {/* Folder Spine Left Accent */}
            <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#09532e]" />

            <div className="flex items-start justify-between w-full pt-1.5 pl-1">
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 uppercase shadow-2xs">
                {kitab.category}
              </span>
              <span className="text-lg font-bold font-arabic text-emerald-950">
                {kitab.arabicTitle}
              </span>
            </div>

            <div className="pl-1">
              <h3 className="text-base font-bold text-[#094c2a] group-hover:text-emerald-700 transition-colors font-display">
                {kitab.title}
              </h3>
              <p className="text-xs text-amber-800 font-semibold mt-0.5">
                Karya: {kitab.author}
              </p>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed line-clamp-2">
                {kitab.summary}
              </p>
            </div>

            <div className="pt-2.5 border-t border-stone-200/70 flex items-center justify-between w-full pl-1">
              <span className="text-[11px] font-medium text-stone-500 bg-stone-100/80 px-2 py-0.5 rounded-md border border-stone-200">
                {kitab.chapters.length} Bab Kajian
              </span>
              <span className="text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                <span>Buka Kitab</span>
                <span>&rarr;</span>
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
