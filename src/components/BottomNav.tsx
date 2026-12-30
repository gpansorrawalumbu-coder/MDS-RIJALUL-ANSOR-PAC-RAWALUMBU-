import React from 'react';
import { Home, BookOpen, Settings, Star } from 'lucide-react';
import { ActiveTab } from '../types';
import { DeveloperCredit } from './DeveloperCredit';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const PrayingHandsIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 4.5v4.5" />
    <path d="M7.5 8.5l2.8 4.2v4.8L6 15.2l-1.6-4.2a1.4 1.4 0 0 1 2.4-1.4z" />
    <path d="M16.5 8.5l-2.8 4.2v4.8L18 15.2l1.6-4.2a1.4 1.4 0 0 0-2.4-1.4z" />
    <path d="M6.5 19.5c1.5-1.2 3.3-1.8 5.5-1.8s4 .6 5.5 1.8" />
    <path d="M9.5 6.8l.9-2.2" />
    <path d="M14.5 6.8l-.9-2.2" />
  </svg>
);

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Navigasi Utama"
      className="fixed bottom-0 inset-x-0 z-40 w-full select-none pointer-events-auto"
    >
      {/* Tactile 3D White Curved Navigation Bar with Floating Emerald-Gold MDS Orb */}
      <div className="relative bg-gradient-to-b from-white via-[#fcfbf7] to-[#f2eee1] rounded-t-[26px] shadow-[0_-8px_24px_rgba(5,52,26,0.16),inset_0_2px_0_rgba(255,255,255,1)] border-t border-[#e2dac2] px-2 pt-1 pb-1">
        {/* Center Elevated 3D Emerald & Gold MDS Jewel Orb */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-50">
          <button
            id="btn-nav-center-logo"
            onClick={() => onSelectTab('beranda')}
            aria-label="Kembali ke Beranda MDS"
            className="group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 block active:translate-y-[2px] transition-transform cursor-pointer rounded-full"
          >
            <span className="w-[60px] h-[60px] rounded-full p-[2.5px] bg-gradient-to-b from-[#fff7bd] via-[#dca62a] to-[#7c5306] shadow-[0_4px_0_#593a04,0_8px_16px_rgba(5,52,26,0.38)] flex items-center justify-center">
              <span className="relative w-full h-full rounded-full orb-3d-green flex flex-col items-center justify-center text-white overflow-hidden">
                <span className="absolute top-[2px] inset-x-[6px] h-[38%] rounded-full bg-gradient-to-b from-white/45 to-transparent pointer-events-none" />
                <Star className="relative w-5 h-5 fill-white text-white drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.4)]" />
                <span className="relative text-[9.5px] font-extrabold tracking-wide leading-none mt-0.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">
                  MDS
                </span>
              </span>
            </span>
          </button>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="grid grid-cols-5 items-center h-[48px] max-w-2xl mx-auto">
          {/* 1. Beranda */}
          <button
            id="nav-item-beranda"
            onClick={() => onSelectTab('beranda')}
            className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
              activeTab === 'beranda' ? 'text-[#085c2e]' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Home
              className={`w-[21px] h-[21px] ${
                activeTab === 'beranda'
                  ? 'fill-[#085c2e] stroke-[#085c2e] drop-shadow-[0_1px_2px_rgba(8,92,46,0.25)]'
                  : 'stroke-[1.9]'
              }`}
            />
            <span
              className={`text-[10px] leading-none mt-1 whitespace-nowrap ${
                activeTab === 'beranda' ? 'font-extrabold' : 'font-medium'
              }`}
            >
              Beranda
            </span>
            {activeTab === 'beranda' && (
              <span className="absolute bottom-0.5 w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#064a24] via-[#138f4a] to-[#064a24] shadow-[0_1px_3px_rgba(8,92,46,0.35)]" />
            )}
          </button>

          {/* 2. Bacaan */}
          <button
            id="nav-item-bacaan"
            onClick={() => onSelectTab('bacaan')}
            className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
              activeTab === 'bacaan' ? 'text-[#085c2e]' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <BookOpen
              className={`w-[21px] h-[21px] ${
                activeTab === 'bacaan' ? 'stroke-[2.3]' : 'stroke-[1.9]'
              }`}
            />
            <span
              className={`text-[10px] leading-none mt-1 whitespace-nowrap ${
                activeTab === 'bacaan' ? 'font-extrabold' : 'font-medium'
              }`}
            >
              Bacaan
            </span>
            {activeTab === 'bacaan' && (
              <span className="absolute bottom-0.5 w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#064a24] via-[#138f4a] to-[#064a24]" />
            )}
          </button>

          {/* 3. Spacer under Floating Center MDS Orb */}
          <div aria-hidden="true" className="h-full" />

          {/* 4. Tahlil & Yasin */}
          <button
            id="nav-item-tahlil"
            onClick={() => onSelectTab('tahlil')}
            className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
              activeTab === 'tahlil' ? 'text-[#085c2e]' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <PrayingHandsIcon className="w-[21px] h-[21px]" />
            <span
              className={`text-[10px] leading-none mt-1 whitespace-nowrap ${
                activeTab === 'tahlil' ? 'font-extrabold' : 'font-medium'
              }`}
            >
              Tahlil &amp; Yasin
            </span>
            {activeTab === 'tahlil' && (
              <span className="absolute bottom-0.5 w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#064a24] via-[#138f4a] to-[#064a24]" />
            )}
          </button>

          {/* 5. Pengaturan */}
          <button
            id="nav-item-pengaturan"
            onClick={() => onSelectTab('pengaturan')}
            className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
              activeTab === 'pengaturan' ? 'text-[#085c2e]' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Settings
              className={`w-[21px] h-[21px] ${
                activeTab === 'pengaturan' ? 'stroke-[2.3]' : 'stroke-[1.9]'
              }`}
            />
            <span
              className={`text-[10px] leading-none mt-1 whitespace-nowrap ${
                activeTab === 'pengaturan' ? 'font-extrabold' : 'font-medium'
              }`}
            >
              Pengaturan
            </span>
            {activeTab === 'pengaturan' && (
              <span className="absolute bottom-0.5 w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#064a24] via-[#138f4a] to-[#064a24]" />
            )}
          </button>
        </div>
      </div>
      <DeveloperCredit variant="bar" />
    </nav>
  );
};
