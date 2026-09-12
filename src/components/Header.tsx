import React from 'react';
import { Menu, Bell } from 'lucide-react';
import { MdsEmblem } from './MdsEmblem';
import mosqueBgImg from '../assets/images/mosque_header_bg_1788998761325.jpg';

interface HeaderProps {
  onOpenDrawer: () => void;
  onOpenNotifications: () => void;
  unreadCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenDrawer,
  onOpenNotifications,
  unreadCount = 2,
}) => {
  return (
    <header className="relative w-full overflow-hidden bg-white select-none shrink-0">
      {/* Top Green Islamic Banner with Arch */}
      <div className="relative w-full h-[125px] sm:h-[135px] bg-gradient-to-b from-[#06381e] via-[#09532e] to-[#0c6337] overflow-hidden">
        {/* Background Image Texture */}
        <img
          src={mosqueBgImg}
          alt="Mosque Silhouette Pattern"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />

        {/* Subtle Islamic Geometric Overlay Pattern */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `radial-gradient(#d4af37 1px, transparent 1px), radial-gradient(#d4af37 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
            backgroundPosition: '0 0, 12px 12px',
          }}
        />

        {/* Crescent Moon & Stars Ambient Element */}
        <div className="absolute top-3 right-12 opacity-35 pointer-events-none">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="#e5b838">
            <path d="M12 2a10 10 0 0 0-4 18.2A10 10 0 1 1 12 2z" />
          </svg>
        </div>

        {/* Top App Bar Controls */}
        <div className="relative z-20 flex items-center justify-between px-3 pt-2.5">
          {/* Hamburger Menu */}
          <button
            id="btn-hamburger-menu"
            onClick={onOpenDrawer}
            aria-label="Buka Menu"
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/90 hover:text-white bg-black/15 active:bg-black/30 backdrop-blur-xs transition-colors"
          >
            <Menu className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* Right: Notifications */}
          <button
            id="btn-notifications"
            onClick={onOpenNotifications}
            aria-label="Notifikasi Pengumuman"
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-white/90 hover:text-white bg-black/15 active:bg-black/30 backdrop-blur-xs transition-colors"
          >
            <Bell className="w-4.5 h-4.5 stroke-[2.2]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-[#084525] animate-pulse" />
            )}
          </button>
        </div>

        {/* Arched Bottom Cutout with Gold Border Trim */}
        <div className="absolute -bottom-1 inset-x-0 h-12 pointer-events-none">
          <svg
            viewBox="0 0 360 48"
            preserveAspectRatio="none"
            className="w-full h-full text-white fill-current"
          >
            <path
              d="M0,0 C90,40 270,40 360,0 L360,48 L0,48 Z"
              className="fill-white"
            />
            <path
              d="M0,0 C90,40 270,40 360,0"
              fill="none"
              stroke="#d4af37"
              strokeWidth="2"
              className="opacity-90"
            />
          </svg>
        </div>

        {/* Official MDS Logo Badge - Centered on Arch */}
        <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-20">
          <MdsEmblem size={72} withGlow={true} />
        </div>
      </div>

      {/* Header Typography Section */}
      <div className="pt-8 pb-2 px-3 text-center flex flex-col items-center">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#09532e] to-[#0c6b3c] shadow-xs border border-emerald-600/30">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span className="text-[10px] font-bold text-white tracking-widest uppercase">
            BUKU SAKU MDS
          </span>
        </div>

        {/* Subtitle */}
        <p className="mt-1 text-[11px] font-semibold text-emerald-950/80 tracking-wide">
          Majelis Dzikir Dan Sholawat
        </p>

        {/* Main Prominent Title */}
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#094c2a] tracking-tight font-display drop-shadow-xs">
          “RIJALUL ANSOR”
        </h1>

        {/* Subtitle Organization */}
        <p className="text-[10px] font-bold text-emerald-900 tracking-wider uppercase max-w-xs">
          Pimpinan Anak Cabang GP ANSOR RAWALUMBU
        </p>

        {/* Islamic Star Divider */}
        <div className="mt-1.5 flex items-center justify-center gap-2 w-full max-w-[180px]">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-amber-400" />
          <div className="text-amber-500 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.8 2.5.9-5.3-3.8-3.7 5.3-.8L12 2z" />
            </svg>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-amber-400" />
        </div>
      </div>
    </header>
  );
};
