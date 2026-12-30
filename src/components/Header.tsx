import React from 'react';
import { Menu, Bell } from 'lucide-react';
import { MdsEmblem } from './MdsEmblem';

interface HeaderProps {
  onOpenDrawer: () => void;
  onOpenNotifications: () => void;
  unreadCount?: number;
}

const MosqueSilhouetteSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 140"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <rect x="18" y="42" width="12" height="98" rx="1" />
    <path d="M16 44 L24 18 L32 44 Z" />
    <rect x="15" y="43" width="18" height="4" rx="1" />
    <rect x="15" y="68" width="18" height="3.5" rx="1" />
    <circle cx="24" cy="14" r="2.2" />

    <rect x="176" y="54" width="11" height="86" rx="1" />
    <path d="M174 56 L181.5 32 L189 56 Z" />
    <rect x="173" y="55" width="17" height="3.5" rx="1" />
    <circle cx="181.5" cy="28" r="2" />

    <path d="M40 140 V106 C40 88 76 88 76 106 V140 Z" />
    <path d="M58 88 L58 76" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="58" cy="75" r="2" />

    <path d="M62 140 V88 C62 46 150 46 150 88 V140 Z" />
    <path d="M106 50 C106 38 112 36 106 24 C100 36 106 38 106 50 Z" />
    <path d="M106 24 L106 16" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="106" cy="14" r="2.5" />

    <path d="M138 140 V108 C138 92 170 92 170 108 V140 Z" />
    <path d="M154 92 L154 81" stroke="currentColor" strokeWidth="2.2" />

    <rect x="0" y="114" width="220" height="26" />
    <g fill="#19934f" fillOpacity="0.32">
      <path d="M98 106 C98 96 114 96 114 106 V120 H98 Z" />
      <path d="M74 112 C74 105 86 105 86 112 V122 H74 Z" />
      <path d="M126 112 C126 105 138 105 138 112 V122 H126 Z" />
    </g>
  </svg>
);

export const Header: React.FC<HeaderProps> = ({
  onOpenDrawer,
  onOpenNotifications,
  unreadCount = 2,
}) => {
  return (
    <header className="relative w-full select-none shrink-0">
      {/* Upper Emerald 3D Banner with Unadorned Centered Logo */}
      <div className="relative w-full bg-gradient-to-b from-[#04361b] via-[#086231] to-[#0d7c40] pt-[max(0.45rem,env(safe-area-inset-top))] pb-[clamp(1.65rem,5vh,2.75rem)] overflow-hidden">
        {/* Subtle Islamic Lattice Pattern */}
        <div className="absolute inset-0 islamic-lattice-dark opacity-75 pointer-events-none" />

        {/* Soft overhead light gradient for 3D depth */}
        <div
          className="absolute inset-x-0 top-0 h-28 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 100% at 50% 10%, rgba(255,244,190,0.2) 0%, rgba(16,130,66,0.06) 55%, transparent 80%)',
          }}
        />

        {/* Soft Layered Mosque Silhouettes */}
        <MosqueSilhouetteSvg className="absolute bottom-4 -left-4 sm:left-4 w-36 sm:w-56 h-auto text-[#022a14] opacity-55 pointer-events-none" />
        <MosqueSilhouetteSvg className="absolute bottom-4 -right-4 sm:right-4 w-36 sm:w-56 h-auto text-[#022a14] opacity-55 -scale-x-100 pointer-events-none" />

        {/* Top Bar 3D Glass Icon Buttons */}
        <div className="relative z-30 flex items-center justify-between px-3.5 sm:px-6">
          <button
            id="btn-hamburger-menu"
            onClick={onOpenDrawer}
            aria-label="Buka Menu"
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-white bg-gradient-to-b from-white/15 to-[#022211]/40 border border-white/20 shadow-[0_3px_0_rgba(2,26,13,0.5),0_6px_12px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.4)] active:translate-y-[2px] active:shadow-[0_1px_0_rgba(2,26,13,0.5)] transition-all cursor-pointer"
          >
            <Menu className="w-5.5 h-5.5 stroke-[2.3] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]" />
          </button>

          <button
            id="btn-notifications"
            onClick={onOpenNotifications}
            aria-label="Notifikasi Pengumuman"
            className="relative min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-white bg-gradient-to-b from-white/15 to-[#022211]/40 border border-white/20 shadow-[0_3px_0_rgba(2,26,13,0.5),0_6px_12px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.4)] active:translate-y-[2px] active:shadow-[0_1px_0_rgba(2,26,13,0.5)] transition-all cursor-pointer"
          >
            <Bell className="w-5 h-5 stroke-[2.2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-gradient-to-b from-rose-400 to-red-600 rounded-full ring-2 ring-[#064a24] shadow-xs" />
            )}
          </button>
        </div>

        {/* Clean Unadorned Official MDS Emblem — Top Center, Zero Ornaments */}
        <div className="relative z-20 -mt-8 sm:-mt-9 flex items-center justify-center pointer-events-none">
          <div className="rounded-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.42)]">
            <MdsEmblem
              size={120}
              withGlow={false}
              className="!w-[clamp(94px,14.5vh,140px)] !h-[clamp(94px,14.5vh,140px)]"
            />
          </div>
        </div>

        {/* Graceful Sweeping 3D Emerald & Gold Wave */}
        <div className="absolute -bottom-[1px] inset-x-0 z-10 pointer-events-none">
          <svg
            viewBox="0 0 430 60"
            preserveAspectRatio="none"
            className="w-full h-[clamp(30px,5.2vh,50px)] block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cleanWaveGold3D" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9c6b0a" />
                <stop offset="28%" stopColor="#fff3aa" />
                <stop offset="50%" stopColor="#d49c24" />
                <stop offset="72%" stopColor="#fff3aa" />
                <stop offset="100%" stopColor="#9c6b0a" />
              </linearGradient>
              <linearGradient id="cleanWaveGreen3D" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#043319" />
                <stop offset="28%" stopColor="#12904a" />
                <stop offset="50%" stopColor="#064c26" />
                <stop offset="72%" stopColor="#12904a" />
                <stop offset="100%" stopColor="#043319" />
              </linearGradient>
            </defs>
            <path d="M0,19 C115,57 315,57 430,19 L430,60 L0,60 Z" fill="#fdfdf9" />
            <path d="M0,22 C115,60 315,60 430,22" fill="none" stroke="rgba(4,40,20,0.12)" strokeWidth="4" />
            <path d="M0,7 C115,47 315,47 430,7 L430,20 C315,57 115,57 0,20 Z" fill="url(#cleanWaveGreen3D)" />
            <path d="M0,7 C115,47 315,47 430,7" fill="none" stroke="url(#cleanWaveGold3D)" strokeWidth="3.2" />
          </svg>
        </div>
      </div>

      {/* Crisp Balanced 3D Title Block */}
      <div className="pt-[clamp(0.15rem,0.6vh,0.4rem)] pb-[clamp(0.2rem,0.7vh,0.45rem)] px-3 text-center flex flex-col items-center">
        {/* 3D Beveled Capsule "BUKU SAKU MDS" */}
        <div className="flex items-center justify-center gap-2.5 w-full max-w-[330px]">
          <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#d4a437]" />
          <div className="relative px-4 sm:px-5 py-[3.5px] rounded-full capsule-3d-emerald border border-[#e7c45f]/70 shrink-0 overflow-hidden">
            <span className="absolute inset-x-2 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/28 to-transparent pointer-events-none" />
            <span className="relative text-[clamp(10px,1.4vh,12px)] font-extrabold text-white tracking-[0.14em] uppercase whitespace-nowrap drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.5)]">
              BUKU SAKU MDS
            </span>
          </div>
          <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#d4a437]" />
        </div>

        {/* Refined Italic Subtitle */}
        <p className="mt-1 font-editorial italic text-[clamp(11px,1.45vh,13px)] font-semibold text-[#0b522a] leading-tight">
          Majelis Dzikir Dan Sholawat
        </p>

        {/* Crisp 3D Embossed Deep Emerald Title */}
        <h1 className="font-regal title-emerald-3d text-[clamp(1.32rem,3.5vh,1.98rem)] font-black leading-[1.1] tracking-[0.015em] whitespace-nowrap">
          “RIJALUL ANSOR”
        </h1>

        {/* Clean Organization Subtitle */}
        <p className="mt-0.5 text-[clamp(9.5px,1.3vh,11.5px)] font-extrabold text-[#0b4b28] tracking-[0.05em] uppercase leading-tight whitespace-nowrap">
          Pimpinan Anak Cabang GP Ansor Rawalumbu
        </p>

        {/* Minimal 3D Gold Divider with Sculpted Star */}
        <div className="mt-[clamp(0.2rem,0.7vh,0.45rem)] flex items-center justify-center gap-2 w-full max-w-[270px]">
          <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#d9aa38]" />
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            className="shrink-0 drop-shadow-[0_2px_2px_rgba(110,74,6,0.45)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="miniStarGold3D" x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#fffbd0" />
                <stop offset="50%" stopColor="#f2c43f" />
                <stop offset="100%" stopColor="#9c6b08" />
              </linearGradient>
            </defs>
            <path
              d="M12 2l2.8 5.8 6.4.9-4.6 4.4 1.1 6.3L12 16.4 6.3 19.4l1.1-6.3L2.8 8.7l6.4-.9L12 2z"
              fill="url(#miniStarGold3D)"
              stroke="#7d5306"
              strokeWidth="0.7"
            />
          </svg>
          <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#d9aa38]" />
        </div>
      </div>
    </header>
  );
};
