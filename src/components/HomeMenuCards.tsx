import React from 'react';
import { ChevronRight, Folder } from 'lucide-react';
import { ActiveTab } from '../types';

import iconQuran from '../assets/images/icon_quran_1788998698497.jpg';
import iconTasbih from '../assets/images/icon_tasbih_1788998714938.jpg';
import iconKitab from '../assets/images/icon_kitab_1788998730712.jpg';
import iconJadwal from '../assets/images/icon_jadwal_1788998745381.jpg';

interface HomeMenuCardsProps {
  onSelectTab: (tab: ActiveTab) => void;
}

interface FolderCardConfig {
  id: string;
  tab: ActiveTab;
  folderLabel: string;
  title: string;
  subtitle: string;
  metaText: string;
  icon: string;
  iconAlt: string;
  metaStyle: 'dark' | 'gold' | 'mint';
}

const FOLDER_CARDS: FolderCardConfig[] = [
  {
    id: 'card-bacaan-mds',
    tab: 'bacaan',
    folderLabel: 'FOLDER 01',
    title: 'BACAAN MDS',
    subtitle: "Hadlorot, Barzanji & Diba'i",
    metaText: '8 Kitab',
    icon: iconQuran,
    iconAlt: 'Bacaan MDS',
    metaStyle: 'dark',
  },
  {
    id: 'card-tahlil-yassin',
    tab: 'tahlil',
    folderLabel: 'FOLDER 02',
    title: 'TAHLIL & YASIN',
    subtitle: 'Tahlil, Lirboyo, Yasin & Doa',
    metaText: 'Lengkap',
    icon: iconTasbih,
    iconAlt: 'Tahlil & Yasin',
    metaStyle: 'gold',
  },
  {
    id: 'card-kitab-kuning',
    tab: 'kitab',
    folderLabel: 'FOLDER 03',
    title: 'KITAB KUNING',
    subtitle: 'Aswaja, Fiqih, Akhlaq & Sirah',
    metaText: '7 Kitab',
    icon: iconKitab,
    iconAlt: 'Kitab Kuning',
    metaStyle: 'mint',
  },
  {
    id: 'card-jadwal-mds',
    tab: 'jadwal',
    folderLabel: 'FOLDER 04',
    title: 'JADWAL MDS',
    subtitle: 'Hari, Waktu & Lokasi Majelis',
    metaText: 'Rutin',
    icon: iconJadwal,
    iconAlt: 'Jadwal MDS',
    metaStyle: 'dark',
  },
];

export const HomeMenuCards: React.FC<HomeMenuCardsProps> = ({ onSelectTab }) => {
  return (
    <div className="w-full h-full min-h-0 flex flex-col justify-between">
      {/* Locked 2x2 Grid of Tactile 3D White Folder Cards — Zero Text Clipping on Any Screen */}
      <div className="w-full max-w-4xl mx-auto flex-1 min-h-0 px-3 sm:px-5 py-[clamp(0.25rem,0.9vh,0.6rem)] pb-[clamp(0.5rem,1.4vh,0.9rem)] grid grid-cols-2 grid-rows-2 gap-[clamp(0.55rem,1.4vh,0.95rem)]">
        {FOLDER_CARDS.map((card) => {
          const metaClass =
            card.metaStyle === 'dark'
              ? 'pill-3d-dark text-white border-[#0b5c2f]/70'
              : card.metaStyle === 'gold'
              ? 'pill-3d-gold text-[#093e20] border-[#a57410]/70'
              : 'pill-3d-mint text-[#093e20] border-[#528a36]/60';

          return (
            <button
              key={card.id}
              id={card.id}
              onClick={() => onSelectTab(card.tab)}
              className="@container group relative w-full h-full min-h-0 rounded-[18px] sm:rounded-[20px] folder-card-pattern card-3d-white border border-[#dfd2b2] overflow-hidden flex flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              {/* Soft Top Gloss Specular Reflection */}
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/90 to-transparent pointer-events-none" />

              {/* Row 1: Slanted 3D Emerald Folder Ribbon & Glossy 3D Pill Badge */}
              <div className="relative z-10 flex items-center justify-between pr-2 sm:pr-3 shrink-0">
                <div
                  className="relative inline-flex items-center gap-1 pl-2.5 sm:pl-3 pr-5 sm:pr-6 py-[clamp(0.22rem,0.6vh,0.38rem)] bg-gradient-to-b from-[#17944f] via-[#0a6332] to-[#04391c] text-white shadow-[0_2px_4px_rgba(4,42,20,0.32),inset_0_1px_0_rgba(255,255,255,0.42)]"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
                  }}
                >
                  <Folder className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#ffd85c] text-[#ffd85c] shrink-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]" />
                  <span className="text-[clamp(9.5px,1.25vh,11px)] font-extrabold tracking-wide leading-none whitespace-nowrap">
                    {card.folderLabel}
                  </span>
                </div>

                <span
                  className={`mt-1 px-2.5 py-[2.5px] rounded-full border text-[clamp(9px,1.2vh,10.5px)] font-extrabold leading-none whitespace-nowrap tabular-nums ${metaClass}`}
                >
                  {card.metaText}
                </span>
              </div>

              {/* Row 2: Adaptive Icon + Text (Side-by-side when wide, clean stack when narrow — NEVER clipped!) */}
              <div className="relative z-10 flex-1 flex flex-col @[230px]:flex-row @[230px]:items-center justify-center gap-1.5 @[230px]:gap-3 px-2.5 sm:px-3.5 py-1">
                {/* Floating 3D Porcelain Icon Pedestal */}
                <div className="w-[clamp(38px,6vh,56px)] h-[clamp(38px,6vh,56px)] @[230px]:w-[clamp(44px,7.2vh,58px)] @[230px]:h-[clamp(44px,7.2vh,58px)] rounded-2xl p-1 bg-gradient-to-b from-white via-[#fcfaf2] to-[#ede3c8] icon-pedestal-3d border border-[#e3c774] shrink-0 group-hover:scale-105 transition-transform">
                  <img
                    src={card.icon}
                    alt={card.iconAlt}
                    className="w-full h-full object-contain rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Unclipped Title & Subtitle with Clean 3D Embossed Depth */}
                <div className="min-w-0 flex-1 @[230px]:flex-initial">
                  <h2 className="text-[clamp(12px,1.75vh,16px)] @[230px]:text-[clamp(14px,2vh,18px)] font-extrabold tracking-tight text-[#073f20] leading-[1.2] drop-shadow-[0_1px_0_rgba(255,255,255,0.95)] whitespace-normal @[230px]:whitespace-nowrap">
                    {card.title}
                  </h2>
                  <p className="mt-0.5 text-[clamp(9.5px,1.25vh,11.5px)] @[230px]:text-[clamp(10.5px,1.4vh,12.5px)] leading-[1.25] text-[#284231] font-semibold line-clamp-2 @[230px]:line-clamp-1">
                    {card.subtitle}
                  </p>
                </div>
              </div>

              {/* Row 3: Action Strip & Glossy 3D Jewel Chevron Orb */}
              <div className="relative z-10 w-full px-2.5 sm:px-3.5 pb-[clamp(0.32rem,0.9vh,0.58rem)] pt-0.5 flex items-center justify-between shrink-0">
                <span className="text-[clamp(9.5px,1.25vh,11.5px)] font-extrabold tracking-wide text-[#074422] uppercase whitespace-nowrap drop-shadow-[0_1px_0_rgba(255,255,255,0.95)]">
                  BUKA ARSIP
                </span>

                <span className="relative z-20 w-[clamp(26px,3.6vh,34px)] h-[clamp(26px,3.6vh,34px)] rounded-full p-[1.5px] bg-gradient-to-b from-[#fff5ba] via-[#d7a127] to-[#744d05] shadow-[0_3px_0_#4d3203,0_5px_10px_rgba(3,34,17,0.38)] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span className="relative w-full h-full rounded-full orb-3d-green flex items-center justify-center text-white overflow-hidden">
                    <span className="absolute top-[2px] inset-x-[3px] h-[42%] rounded-full bg-gradient-to-b from-white/55 to-transparent pointer-events-none" />
                    <ChevronRight className="relative w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[3] ml-0.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]" />
                  </span>
                </span>
              </div>

              {/* Sweeping 3D Emerald & Gold Corner Wave */}
              <svg
                viewBox="0 0 220 50"
                preserveAspectRatio="none"
                className="absolute bottom-0 right-0 w-full h-[clamp(24px,4vh,38px)] pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`cardGold3D-${card.id}`} x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#b58012" />
                    <stop offset="50%" stopColor="#fff1a6" />
                    <stop offset="100%" stopColor="#9e6d09" />
                  </linearGradient>
                  <linearGradient id={`cardGreen3D-${card.id}`} x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#043319" />
                    <stop offset="65%" stopColor="#0a6a35" />
                    <stop offset="100%" stopColor="#05401f" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,50 C96,50 156,38 220,2 L220,50 Z"
                  fill={`url(#cardGold3D-${card.id})`}
                />
                <path
                  d="M30,50 C110,50 164,41 220,10 L220,50 Z"
                  fill={`url(#cardGreen3D-${card.id})`}
                />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Compact Quote & Sweeping 3D Emerald-Gold Wave Footer */}
      <div className="relative w-full shrink-0 pt-[clamp(0.1rem,0.4vh,0.25rem)]">
        <div className="relative z-10 px-4 text-center flex items-center justify-center gap-2.5 max-w-lg mx-auto">
          <div className="hidden sm:block h-[1px] w-10 bg-gradient-to-r from-transparent to-[#0d6c38]/55" />
          <blockquote className="font-editorial italic text-[clamp(10.5px,1.45vh,12.5px)] font-semibold text-[#0a3c20] leading-snug">
            “Dengan dzikir dan sholawat,
            <br />
            kita perkuat ukhuwah dan istiqomah berkhidmah”
          </blockquote>
          <div className="hidden sm:block h-[1px] w-10 bg-gradient-to-l from-transparent to-[#0d6c38]/55" />
        </div>

        <svg
          viewBox="0 0 430 28"
          preserveAspectRatio="none"
          className="w-full h-[clamp(16px,2.5vh,24px)] block mt-1"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bottomRibbonGold3D" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a3720c" />
              <stop offset="50%" stopColor="#fff3ad" />
              <stop offset="100%" stopColor="#a3720c" />
            </linearGradient>
          </defs>
          <path d="M0,5 C110,29 320,29 430,5 L430,28 L0,28 Z" fill="#075329" />
          <path d="M0,5 C110,29 320,29 430,5" fill="none" stroke="url(#bottomRibbonGold3D)" strokeWidth="2.8" />
        </svg>
      </div>
    </div>
  );
};
