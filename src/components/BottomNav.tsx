import React from 'react';
import { Home, BookOpen, Calendar, Sparkles } from 'lucide-react';
import { ActiveTab } from '../types';
import { MdsEmblem } from './MdsEmblem';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Navigasi Utama"
      className="fixed bottom-0 inset-x-0 z-40 max-w-[430px] mx-auto select-none pointer-events-auto"
    >
      {/* Curved Container with Soft Top Shadow and Elegant White Finish */}
      <div className="relative bg-white/95 backdrop-blur-md rounded-t-[28px] shadow-[0_-8px_30px_rgba(6,56,30,0.12)] border-t border-stone-200/90 px-2 pt-1 pb-2">
        {/* Center Floating MDS Logo Button - Elevated & Prominent with Golden Ring */}
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-50">
          <button
            id="btn-nav-center-logo"
            onClick={() => onSelectTab('beranda')}
            aria-label="Kembali ke Beranda MDS"
            className="group relative focus:outline-hidden block active:scale-90 transition-transform duration-200"
          >
            {/* Outer Gold Ring Frame */}
            <div className="p-1 rounded-full bg-gradient-to-b from-[#f3df93] via-[#d4af37] to-[#aa8017] shadow-lg shadow-emerald-950/25">
              {/* Inner White Pad */}
              <div className="p-0.5 rounded-full bg-white flex items-center justify-center">
                <MdsEmblem size={52} withGlow={activeTab === 'beranda'} />
              </div>
            </div>

            {/* Active Indicator Pin */}
            {activeTab === 'beranda' && (
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#09532e] rounded-full shadow-xs" />
            )}
          </button>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="grid grid-cols-5 items-end h-14">
          {/* 1. Beranda */}
          <button
            id="nav-item-beranda"
            onClick={() => onSelectTab('beranda')}
            className={`flex flex-col items-center justify-center py-1 transition-colors relative ${
              activeTab === 'beranda'
                ? 'text-[#09532e] font-bold'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Home
              className={`w-5 h-5 transition-transform ${
                activeTab === 'beranda' ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'
              }`}
            />
            <span className="text-[10px] mt-1 tracking-tight font-medium">Beranda</span>
            {activeTab === 'beranda' && (
              <span className="absolute bottom-0 w-6 h-0.5 bg-[#09532e] rounded-full" />
            )}
          </button>

          {/* 2. Bacaan */}
          <button
            id="nav-item-bacaan"
            onClick={() => onSelectTab('bacaan')}
            className={`flex flex-col items-center justify-center py-1 transition-colors relative ${
              activeTab === 'bacaan'
                ? 'text-[#09532e] font-bold'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <BookOpen
              className={`w-5 h-5 transition-transform ${
                activeTab === 'bacaan' ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'
              }`}
            />
            <span className="text-[10px] mt-1 tracking-tight font-medium">Bacaan</span>
            {activeTab === 'bacaan' && (
              <span className="absolute bottom-0 w-6 h-0.5 bg-[#09532e] rounded-full" />
            )}
          </button>

          {/* 3. Center Space for Floating Logo Label */}
          <button
            onClick={() => onSelectTab('beranda')}
            className="flex flex-col items-center justify-end pb-1"
          >
            <span
              className={`text-[10px] font-extrabold tracking-tight transition-colors ${
                activeTab === 'beranda' ? 'text-[#09532e]' : 'text-stone-400'
              }`}
            >
              MDS
            </span>
          </button>

          {/* 4. Tahlil & Yasin */}
          <button
            id="nav-item-tahlil"
            onClick={() => onSelectTab('tahlil')}
            className={`flex flex-col items-center justify-center py-1 transition-colors relative ${
              activeTab === 'tahlil'
                ? 'text-[#09532e] font-bold'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Sparkles
              className={`w-5 h-5 transition-transform ${
                activeTab === 'tahlil' ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'
              }`}
            />
            <span className="text-[10px] mt-1 tracking-tight whitespace-nowrap font-medium">
              Tahlil & Yasin
            </span>
            {activeTab === 'tahlil' && (
              <span className="absolute bottom-0 w-6 h-0.5 bg-[#09532e] rounded-full" />
            )}
          </button>

          {/* 5. Jadwal */}
          <button
            id="nav-item-jadwal"
            onClick={() => onSelectTab('jadwal')}
            className={`flex flex-col items-center justify-center py-1 transition-colors relative ${
              activeTab === 'jadwal'
                ? 'text-[#09532e] font-bold'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <Calendar
              className={`w-5 h-5 transition-transform ${
                activeTab === 'jadwal' ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'
              }`}
            />
            <span className="text-[10px] mt-1 tracking-tight font-medium">Jadwal</span>
            {activeTab === 'jadwal' && (
              <span className="absolute bottom-0 w-6 h-0.5 bg-[#09532e] rounded-full" />
            )}
          </button>
        </div>

        {/* Android Gesture Bar Inset */}
        <div className="w-28 h-1 bg-stone-300/70 rounded-full mx-auto mt-0.5" />
      </div>
    </nav>
  );
};
