import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ActiveTab } from '../types';

import iconQuran from '../assets/images/icon_quran_1788998698497.jpg';
import iconTasbih from '../assets/images/icon_tasbih_1788998714938.jpg';
import iconKitab from '../assets/images/icon_kitab_1788998730712.jpg';
import iconJadwal from '../assets/images/icon_jadwal_1788998745381.jpg';

interface HomeMenuCardsProps {
  onSelectTab: (tab: ActiveTab) => void;
}

export const HomeMenuCards: React.FC<HomeMenuCardsProps> = ({ onSelectTab }) => {
  return (
    <div className="w-full px-3.5 pt-1.5 pb-1 flex flex-col justify-between">
      {/* 2x2 Grid of 3D Folder Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Card 1: BACAAN MDS (3D Emerald Folder) */}
        <button
          id="card-bacaan-mds"
          onClick={() => onSelectTab('bacaan')}
          className="group relative flex flex-col justify-between p-3.5 h-[154px] sm:h-[162px] rounded-2xl text-left bg-gradient-to-b from-[#117340] via-[#09542f] to-[#063c21] text-white shadow-[0_6px_0_0_#042615,0_10px_18px_rgba(4,38,21,0.35),inset_0_1.5px_0_0_rgba(255,255,255,0.35)] active:translate-y-[4px] active:shadow-[0_2px_0_0_#042615,0_4px_8px_rgba(4,38,21,0.25),inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-150 overflow-hidden border border-emerald-400/30 cursor-pointer"
        >
          {/* 3D Folder Tab Flap */}
          <div className="absolute -top-[1px] left-3 px-2 py-0.5 rounded-b-md bg-[#042d18]/90 border-x border-b border-emerald-400/40 text-[9px] font-extrabold tracking-widest text-amber-300 uppercase shadow-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>FOLDER 01</span>
          </div>

          {/* Folder Crease & Corner Sheen */}
          <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-white/12 to-transparent pointer-events-none rounded-tr-2xl" />

          {/* Top Row: Inset 3D Icon & Badge */}
          <div className="pt-2 flex items-start justify-between">
            <div className="relative w-12 h-12 rounded-xl p-1 bg-gradient-to-b from-white/20 to-black/25 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35),0_3px_6px_rgba(0,0,0,0.3)] border border-white/25 shrink-0 group-hover:scale-105 transition-transform">
              <img
                src={iconQuran}
                alt="Bacaan MDS"
                className="w-full h-full object-cover rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#042a17]/80 border border-emerald-400/30 text-emerald-200 shadow-2xs">
              5 Bab
            </span>
          </div>

          {/* Content & Action */}
          <div className="mt-1 flex-1 flex flex-col justify-end">
            <h2 className="text-[13px] sm:text-sm font-extrabold tracking-tight text-white leading-tight font-display drop-shadow-xs">
              BACAAN MDS
            </h2>
            <p className="mt-0.5 text-[10px] leading-tight text-emerald-100/90 line-clamp-1 font-medium">
              Hadlorot, Istighotsah & Barzanji
            </p>

            <div className="mt-2 flex items-center justify-between pt-1 border-t border-white/10">
              <span className="text-[9px] font-semibold text-emerald-300/90 tracking-wide uppercase">
                Buka Arsip
              </span>
              <span className="w-6 h-6 rounded-lg bg-emerald-500/30 group-hover:bg-emerald-500/50 border border-emerald-300/40 flex items-center justify-center text-white shadow-[0_2px_0_rgba(0,0,0,0.25)] group-hover:translate-x-0.5 transition-all">
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            </div>
          </div>
        </button>

        {/* Card 2: TAHLIL & YASSIN (3D Cream Parchment Folder) */}
        <button
          id="card-tahlil-yassin"
          onClick={() => onSelectTab('tahlil')}
          className="group relative flex flex-col justify-between p-3.5 h-[154px] sm:h-[162px] rounded-2xl text-left bg-gradient-to-b from-[#ffffff] via-[#fbf7ee] to-[#f1e6cf] text-[#094c2a] shadow-[0_6px_0_0_#cfbea0,0_10px_18px_rgba(90,70,40,0.15),inset_0_1.5px_0_0_rgba(255,255,255,0.95)] active:translate-y-[4px] active:shadow-[0_2px_0_0_#cfbea0,0_4px_8px_rgba(90,70,40,0.1),inset_0_1px_0_0_rgba(255,255,255,0.7)] transition-all duration-150 overflow-hidden border border-[#ded1ba] cursor-pointer"
        >
          {/* 3D Folder Tab Flap */}
          <div className="absolute -top-[1px] left-3 px-2 py-0.5 rounded-b-md bg-[#e8decb] border-x border-b border-[#c8b79b] text-[9px] font-extrabold tracking-widest text-[#09532e] uppercase shadow-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#09532e]" />
            <span>FOLDER 02</span>
          </div>

          {/* Folder Crease & Corner Sheen */}
          <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-amber-500/10 to-transparent pointer-events-none rounded-tr-2xl" />

          {/* Top Row: Inset 3D Icon & Badge */}
          <div className="pt-2 flex items-start justify-between">
            <div className="relative w-12 h-12 rounded-xl p-1 bg-gradient-to-b from-white to-[#eae0cd] shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_3px_6px_rgba(120,90,50,0.18)] border border-amber-200/80 shrink-0 group-hover:scale-105 transition-transform">
              <img
                src={iconTasbih}
                alt="Tahlil & Yassin"
                className="w-full h-full object-cover rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-amber-100/90 border border-amber-300/60 text-[#094c2a] shadow-2xs">
              Lengkap
            </span>
          </div>

          {/* Content & Action */}
          <div className="mt-1 flex-1 flex flex-col justify-end">
            <h2 className="text-[13px] sm:text-sm font-extrabold tracking-tight text-[#094c2a] leading-tight font-display">
              TAHLIL & YASSIN
            </h2>
            <p className="mt-0.5 text-[10px] leading-tight text-stone-600 line-clamp-1 font-medium">
              Tahlil Lirboyo, Yasin & Doa
            </p>

            <div className="mt-2 flex items-center justify-between pt-1 border-t border-stone-200/60">
              <span className="text-[9px] font-semibold text-stone-500 tracking-wide uppercase">
                Buka Arsip
              </span>
              <span className="w-6 h-6 rounded-lg bg-[#09532e] hover:bg-[#073f22] text-white flex items-center justify-center shadow-[0_2px_0_#042816] group-hover:translate-x-0.5 transition-all">
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            </div>
          </div>
        </button>

        {/* Card 3: BEDAH KITAB (3D Cream Parchment Folder) */}
        <button
          id="card-bedah-kitab"
          onClick={() => onSelectTab('kitab')}
          className="group relative flex flex-col justify-between p-3.5 h-[154px] sm:h-[162px] rounded-2xl text-left bg-gradient-to-b from-[#ffffff] via-[#fbf7ee] to-[#f1e6cf] text-[#094c2a] shadow-[0_6px_0_0_#cfbea0,0_10px_18px_rgba(90,70,40,0.15),inset_0_1.5px_0_0_rgba(255,255,255,0.95)] active:translate-y-[4px] active:shadow-[0_2px_0_0_#cfbea0,0_4px_8px_rgba(90,70,40,0.1),inset_0_1px_0_0_rgba(255,255,255,0.7)] transition-all duration-150 overflow-hidden border border-[#ded1ba] cursor-pointer"
        >
          {/* 3D Folder Tab Flap */}
          <div className="absolute -top-[1px] left-3 px-2 py-0.5 rounded-b-md bg-[#e8decb] border-x border-b border-[#c8b79b] text-[9px] font-extrabold tracking-widest text-[#09532e] uppercase shadow-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#09532e]" />
            <span>FOLDER 03</span>
          </div>

          {/* Folder Crease & Corner Sheen */}
          <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-amber-500/10 to-transparent pointer-events-none rounded-tr-2xl" />

          {/* Top Row: Inset 3D Icon & Badge */}
          <div className="pt-2 flex items-start justify-between">
            <div className="relative w-12 h-12 rounded-xl p-1 bg-gradient-to-b from-white to-[#eae0cd] shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_3px_6px_rgba(120,90,50,0.18)] border border-amber-200/80 shrink-0 group-hover:scale-105 transition-transform">
              <img
                src={iconKitab}
                alt="Bedah Kitab"
                className="w-full h-full object-cover rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-emerald-100/90 border border-emerald-300/60 text-[#094c2a] shadow-2xs">
              3 Kitab
            </span>
          </div>

          {/* Content & Action */}
          <div className="mt-1 flex-1 flex flex-col justify-end">
            <h2 className="text-[13px] sm:text-sm font-extrabold tracking-tight text-[#094c2a] leading-tight font-display">
              BEDAH KITAB
            </h2>
            <p className="mt-0.5 text-[10px] leading-tight text-stone-600 line-clamp-1 font-medium">
              Risalah Aswaja & Fathul Qorib
            </p>

            <div className="mt-2 flex items-center justify-between pt-1 border-t border-stone-200/60">
              <span className="text-[9px] font-semibold text-stone-500 tracking-wide uppercase">
                Buka Arsip
              </span>
              <span className="w-6 h-6 rounded-lg bg-[#09532e] hover:bg-[#073f22] text-white flex items-center justify-center shadow-[0_2px_0_#042816] group-hover:translate-x-0.5 transition-all">
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            </div>
          </div>
        </button>

        {/* Card 4: JADWAL MDS (3D Emerald Folder) */}
        <button
          id="card-jadwal-mds"
          onClick={() => onSelectTab('jadwal')}
          className="group relative flex flex-col justify-between p-3.5 h-[154px] sm:h-[162px] rounded-2xl text-left bg-gradient-to-b from-[#117340] via-[#09542f] to-[#063c21] text-white shadow-[0_6px_0_0_#042615,0_10px_18px_rgba(4,38,21,0.35),inset_0_1.5px_0_0_rgba(255,255,255,0.35)] active:translate-y-[4px] active:shadow-[0_2px_0_0_#042615,0_4px_8px_rgba(4,38,21,0.25),inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-150 overflow-hidden border border-emerald-400/30 cursor-pointer"
        >
          {/* 3D Folder Tab Flap */}
          <div className="absolute -top-[1px] left-3 px-2 py-0.5 rounded-b-md bg-[#042d18]/90 border-x border-b border-emerald-400/40 text-[9px] font-extrabold tracking-widest text-amber-300 uppercase shadow-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>FOLDER 04</span>
          </div>

          {/* Folder Crease & Corner Sheen */}
          <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-white/12 to-transparent pointer-events-none rounded-tr-2xl" />

          {/* Top Row: Inset 3D Icon & Badge */}
          <div className="pt-2 flex items-start justify-between">
            <div className="relative w-12 h-12 rounded-xl p-1 bg-gradient-to-b from-white/20 to-black/25 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35),0_3px_6px_rgba(0,0,0,0.3)] border border-white/25 shrink-0 group-hover:scale-105 transition-transform">
              <img
                src={iconJadwal}
                alt="Jadwal MDS"
                className="w-full h-full object-cover rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[#042a17]/80 border border-emerald-400/30 text-emerald-200 shadow-2xs">
              Rutin
            </span>
          </div>

          {/* Content & Action */}
          <div className="mt-1 flex-1 flex flex-col justify-end">
            <h2 className="text-[13px] sm:text-sm font-extrabold tracking-tight text-white leading-tight font-display drop-shadow-xs">
              JADWAL MDS
            </h2>
            <p className="mt-0.5 text-[10px] leading-tight text-emerald-100/90 line-clamp-1 font-medium">
              Hari, waktu & lokasi majelis
            </p>

            <div className="mt-2 flex items-center justify-between pt-1 border-t border-white/10">
              <span className="text-[9px] font-semibold text-emerald-300/90 tracking-wide uppercase">
                Buka Arsip
              </span>
              <span className="w-6 h-6 rounded-lg bg-emerald-500/30 group-hover:bg-emerald-500/50 border border-emerald-300/40 flex items-center justify-center text-white shadow-[0_2px_0_rgba(0,0,0,0.25)] group-hover:translate-x-0.5 transition-all">
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Quote Section - Compact */}
      <div className="mt-3 sm:mt-4 mb-2 px-2 text-center">
        <blockquote className="text-[12px] sm:text-[13px] font-medium text-emerald-950 italic leading-snug font-serif">
          “Dengan dzikir hati menjadi tenang,
          <br />
          dengan sholawat hidup menjadi berkah.”
        </blockquote>

        {/* Small gold geometric star accent */}
        <div className="mt-1.5 flex items-center justify-center gap-1.5 text-amber-500">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.8 2.5.9-5.3-3.8-3.7 5.3-.8L12 2z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
