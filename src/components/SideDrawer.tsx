import React from 'react';
import { X, Home, BookOpen, Sparkles, BookMarked, Calendar, Hash, Mail, MapPin, ShieldCheck, ChevronRight, Instagram, Youtube, Facebook, Music2, Volume2 } from 'lucide-react';
import { ActiveTab } from '../types';
import { MdsEmblem } from './MdsEmblem';
import { PROFILE_INFO } from '../data/appData';

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenTasbih: () => void;
  onOpenSplash?: () => void;
  onSelectMaulid?: () => void;
  onSelectMaulidManuskrip?: () => void;
  onSelectDibaiDigital?: () => void;
  onSelectDibaiManuskrip?: () => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onOpenTasbih,
  onOpenSplash,
  onSelectMaulid,
  onSelectMaulidManuskrip,
  onSelectDibaiDigital,
  onSelectDibaiManuskrip,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-xs transition-opacity select-none">
      {/* Drawer Card */}
      <div className="w-[85%] max-w-[340px] h-full bg-white flex flex-col shadow-2xl overflow-y-auto no-scrollbar">
        {/* Top Drawer Header with Islamic Emerald Theme */}
        <div className="relative px-5 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))] bg-gradient-to-br from-[#06381e] via-[#09532e] to-[#0c6337] text-white">
          <button
            onClick={onClose}
            aria-label="Tutup Menu"
            className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 w-8 h-8 rounded-full bg-black/20 text-white flex items-center justify-center active:bg-black/40"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mt-2">
            <MdsEmblem size={64} withGlow={true} />
            <div>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-400 text-stone-900 tracking-wider">
                BUKU SAKU MDS
              </span>
              <h2 className="text-base font-extrabold text-white mt-1 leading-tight font-display">
                “RIJALUL ANSOR”
              </h2>
              <p className="text-[11px] text-emerald-200 mt-0.5 leading-snug">
                PAC GP ANSOR RAWALUMBU
              </p>
            </div>
          </div>
        </div>

        {/* Main Navigation List */}
        <div className="p-3 space-y-1 border-b border-stone-200">
          <p className="px-3 pt-2 pb-1 text-[10px] font-extrabold text-stone-400 uppercase tracking-wider">
            Menu Utama
          </p>

          <button
            onClick={() => {
              onSelectTab('beranda');
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 active:bg-emerald-100 text-stone-700 hover:text-[#09532e] font-semibold text-xs transition-colors"
          >
            <div className="flex items-center gap-3">
              <Home className="w-4 h-4 text-emerald-700" />
              <span>Beranda</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </button>

          <button
            onClick={() => {
              onSelectTab('bacaan');
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 active:bg-emerald-100 text-stone-700 hover:text-[#09532e] font-semibold text-xs transition-colors"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-4 h-4 text-emerald-700" />
              <span>Bacaan MDS</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </button>

          {/* Quick Submenu: Maulid Al-Barzanji Lengkap */}
          <button
            onClick={() => {
              if (onSelectMaulid) {
                onSelectMaulid();
              } else {
                onSelectTab('bacaan');
              }
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2 pl-6 rounded-xl bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 font-semibold text-[11px] transition-colors border border-emerald-200/50"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-md bg-[#09532e] text-white text-[10px] flex items-center justify-center font-bold shadow-2xs">
                ﷺ
              </span>
              <span className="truncate">Maulid Barzanji (Versi NU Online)</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#008b76] text-white font-medium">
              NU Online
            </span>
          </button>

          {/* Quick Submenu: Maulid Al-Barzanji Manuskrip Asli */}
          <button
            onClick={() => {
              if (onSelectMaulidManuskrip) {
                onSelectMaulidManuskrip();
              } else {
                onSelectTab('bacaan');
              }
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2 pl-6 rounded-xl bg-amber-50/80 hover:bg-amber-100 text-amber-950 font-semibold text-[11px] transition-colors border border-amber-300/60"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/assets/aistudio/1797603168886_fd16c87c.jpg"
                alt="Manuskrip Barzanji"
                className="w-5 h-5 rounded-md object-cover border border-amber-400/80 shrink-0"
              />
              <span className="truncate">Maulid Barzanji (Manuskrip Asli)</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#06381e] text-amber-300 font-medium shrink-0">
              PDF
            </span>
          </button>

          {/* Quick Submenu: Maulid Ad-Diba'i Digital */}
          <button
            onClick={() => {
              if (onSelectDibaiDigital) {
                onSelectDibaiDigital();
              } else {
                onSelectTab('bacaan');
              }
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2 pl-6 rounded-xl bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 font-semibold text-[11px] transition-colors border border-emerald-200/50"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/assets/aistudio/1797778211411_f7e45be4.png"
                alt="Maulid Ad-Diba'i"
                className="w-5 h-5 rounded-md object-contain bg-[#06381e] p-0.5 border border-emerald-400/50 shrink-0"
              />
              <span className="truncate">Maulid Ad-Diba’i (Teks Digital)</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#00897b] text-white font-medium shrink-0">
              Digital
            </span>
          </button>

          {/* Quick Submenu: Maulid Ad-Diba'i Manuskrip Asli */}
          <button
            onClick={() => {
              if (onSelectDibaiManuskrip) {
                onSelectDibaiManuskrip();
              } else {
                onSelectTab('bacaan');
              }
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2 pl-6 rounded-xl bg-amber-50/80 hover:bg-amber-100 text-amber-950 font-semibold text-[11px] transition-colors border border-amber-300/60"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/assets/aistudio/1797778211411_f7e45be4.png"
                alt="Manuskrip Maulid Ad-Diba'i"
                className="w-5 h-5 rounded-md object-contain bg-[#06381e] p-0.5 border border-amber-400/80 shrink-0"
              />
              <span className="truncate">Maulid Ad-Diba’i (Manuskrip Asli)</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#06381e] text-amber-300 font-medium shrink-0">
              Mushaf
            </span>
          </button>

          <button
            onClick={() => {
              onSelectTab('tahlil');
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 active:bg-emerald-100 text-stone-700 hover:text-[#09532e] font-semibold text-xs transition-colors"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>Tahlil & Yassin</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </button>

          <button
            onClick={() => {
              onSelectTab('kitab');
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 active:bg-emerald-100 text-stone-700 hover:text-[#09532e] font-semibold text-xs transition-colors"
          >
            <div className="flex items-center gap-3">
              <BookMarked className="w-4 h-4 text-emerald-700" />
              <span>Kitab Kuning</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </button>

          <button
            onClick={() => {
              onSelectTab('jadwal');
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 active:bg-emerald-100 text-stone-700 hover:text-[#09532e] font-semibold text-xs transition-colors"
          >
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>Jadwal MDS</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </button>

          {/* Quick Tasbih Counter Tool */}
          <button
            onClick={() => {
              onClose();
              onOpenTasbih();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-amber-50 text-amber-900 font-bold text-xs hover:bg-amber-100 transition-colors border border-amber-200/80 mt-1"
          >
            <div className="flex items-center gap-3">
              <Hash className="w-4 h-4 text-amber-700" />
              <span>Tasbih Digital Mandiri</span>
            </div>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 font-mono">
              Buka
            </span>
          </button>

          {/* Audio TTS Feature Indicator */}
          <div className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50/70 text-emerald-950 text-xs border border-emerald-200/60 mt-1">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <Volume2 className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-[11px] leading-tight text-emerald-900">Audio Text-To-Speech</p>
                <p className="text-[10px] text-emerald-700">Lafadz Arab, Latin, & Arti</p>
              </div>
            </div>
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-700 text-white shadow-2xs">
              Offline
            </span>
          </div>

          {/* Re-view Splash Screen */}
          {onOpenSplash && (
            <button
              onClick={() => {
                onClose();
                onOpenSplash();
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-stone-100 text-stone-600 font-semibold text-xs transition-colors"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Lihat Layar Pembuka (Splash)</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            </button>
          )}
        </div>

        {/* Pimpinan Ranting List */}
        <div className="p-4 border-b border-stone-200">
          <p className="text-[10px] font-extrabold text-stone-400 uppercase tracking-wider mb-2">
            Pimpinan Ranting Se-Rawalumbu
          </p>
          <div className="space-y-1.5 text-xs text-stone-700">
            {PROFILE_INFO.ranting.map((r, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                <span className="truncate">{r}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Media Sosial Resmi PAC Rawalumbu */}
        <div className="p-4 border-b border-stone-200 bg-stone-50/70">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider">
              Media Sosial Resmi
            </p>
            <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100/90 px-1.5 py-0.5 rounded border border-emerald-200/80">
              @gpansor.rawalumbu
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Instagram */}
            <a
              id="link-sosmed-instagram"
              href="https://www.instagram.com/gpansor.rawalumbu/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2 rounded-xl bg-white border border-rose-200/80 shadow-2xs hover:bg-rose-50/50 active:scale-95 transition-all text-stone-700"
            >
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center text-white shrink-0 shadow-2xs">
                <Instagram className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold text-stone-800 leading-tight">Instagram</span>
                <span className="block text-[9px] text-stone-500 truncate font-mono">@gpansor.rawalumbu</span>
              </div>
            </a>

            {/* YouTube */}
            <a
              id="link-sosmed-youtube"
              href="https://www.youtube.com/@gpansor.rawalumbu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2 rounded-xl bg-white border border-red-200/80 shadow-2xs hover:bg-red-50/50 active:scale-95 transition-all text-stone-700"
            >
              <div className="w-6 h-6 rounded-lg bg-[#ff0000] flex items-center justify-center text-white shrink-0 shadow-2xs">
                <Youtube className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold text-stone-800 leading-tight">YouTube</span>
                <span className="block text-[9px] text-stone-500 truncate font-mono">@gpansor.rawalumbu</span>
              </div>
            </a>

            {/* Facebook */}
            <a
              id="link-sosmed-facebook"
              href="https://www.facebook.com/gpansor.rawalumbu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2 rounded-xl bg-white border border-blue-200/80 shadow-2xs hover:bg-blue-50/50 active:scale-95 transition-all text-stone-700"
            >
              <div className="w-6 h-6 rounded-lg bg-[#1877F2] flex items-center justify-center text-white shrink-0 shadow-2xs">
                <Facebook className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold text-stone-800 leading-tight">Facebook</span>
                <span className="block text-[9px] text-stone-500 truncate font-mono">@gpansor.rawalumbu</span>
              </div>
            </a>

            {/* TikTok */}
            <a
              id="link-sosmed-tiktok"
              href="https://www.tiktok.com/@gpansor.rawalumbu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2 rounded-xl bg-white border border-stone-300/80 shadow-2xs hover:bg-stone-100/60 active:scale-95 transition-all text-stone-700"
            >
              <div className="w-6 h-6 rounded-lg bg-black flex items-center justify-center text-white shrink-0 shadow-2xs">
                <Music2 className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold text-stone-800 leading-tight">TikTok</span>
                <span className="block text-[9px] text-stone-500 truncate font-mono">@gpansor.rawalumbu</span>
              </div>
            </a>
          </div>
        </div>

        {/* About & Contact */}
        <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] mt-auto space-y-2.5 bg-stone-50 text-[11px] text-stone-600">
          <div className="flex items-center gap-2 text-[#09532e] font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Pimpinan Anak Cabang GP Ansor</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span>Kecamatan Rawalumbu, Kota Bekasi</span>
          </div>

          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="font-mono text-[10px] truncate">{PROFILE_INFO.email}</span>
          </div>

          <p className="pt-2 text-[10px] text-stone-400 border-t border-stone-200 leading-normal">
            Buku Saku Digital MDS Rijalul Ansor • Tampilan Layar Penuh Adaptif (Semua Ukuran Layar HP)
          </p>
        </div>
      </div>

      {/* Tap backdrop to close */}
      <div className="flex-1" onClick={onClose} />
    </div>
  );
};
