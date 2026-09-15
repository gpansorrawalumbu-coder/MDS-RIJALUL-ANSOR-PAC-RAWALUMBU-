import React from 'react';
import { X, Home, BookOpen, Sparkles, BookMarked, Calendar, Hash, Mail, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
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
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onOpenTasbih,
  onOpenSplash,
  onSelectMaulid,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-xs transition-opacity select-none">
      {/* Drawer Card */}
      <div className="w-[85%] max-w-[340px] h-full bg-white flex flex-col shadow-2xl overflow-y-auto no-scrollbar">
        {/* Top Drawer Header with Islamic Emerald Theme */}
        <div className="relative p-5 bg-gradient-to-br from-[#06381e] via-[#09532e] to-[#0c6337] text-white">
          <button
            onClick={onClose}
            aria-label="Tutup Menu"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 text-white flex items-center justify-center active:bg-black/40"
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
              <span>Bedah Kitab</span>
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

        {/* About & Contact */}
        <div className="p-4 mt-auto space-y-2.5 bg-stone-50 text-[11px] text-stone-600">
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
            Buku Saku Digital MDS Rijalul Ansor • Dioptimalkan untuk Smartphone Sony Xperia Z1 (1080×1920)
          </p>
        </div>
      </div>

      {/* Tap backdrop to close */}
      <div className="flex-1" onClick={onClose} />
    </div>
  );
};
