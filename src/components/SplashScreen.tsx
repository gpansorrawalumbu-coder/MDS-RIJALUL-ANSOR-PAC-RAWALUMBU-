import React, { useEffect, useState, useRef, useCallback } from 'react';
import { DeveloperCredit } from './DeveloperCredit';

interface SplashScreenProps {
  onFinish: () => void;
}

const MDS_LOGO_PATH = '/assets/aistudio/file_000000004ed481faaef80123a23bb321_ede7dd7f.png';
const SPLASH_DURATION_MS = 3200;

// Subtle golden light motes (deterministic layout for zero layout jitter)
const LIGHT_MOTES = [
  { left: '12%', top: '76%', size: 4, delay: '0s', duration: '4.8s' },
  { left: '24%', top: '62%', size: 3, delay: '0.8s', duration: '5.4s' },
  { left: '34%', top: '82%', size: 5, delay: '1.4s', duration: '5.1s' },
  { left: '46%', top: '70%', size: 3, delay: '0.4s', duration: '4.6s' },
  { left: '58%', top: '80%', size: 4, delay: '1.1s', duration: '5.5s' },
  { left: '72%', top: '66%', size: 3, delay: '0.2s', duration: '4.9s' },
  { left: '84%', top: '78%', size: 5, delay: '1.7s', duration: '5.3s' },
  { left: '18%', top: '34%', size: 3, delay: '1.3s', duration: '5.8s' },
  { left: '80%', top: '30%', size: 3.5, delay: '0.6s', duration: '5.2s' },
  { left: '66%', top: '24%', size: 2.5, delay: '2.0s', duration: '5.6s' },
  { left: '30%', top: '26%', size: 2.5, delay: '1.5s', duration: '5.9s' },
  { left: '50%', top: '20%', size: 3, delay: '0.9s', duration: '5.0s' },
];

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const hasClosedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const handleClose = useCallback(() => {
    if (hasClosedRef.current) return;
    hasClosedRef.current = true;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsLeaving(true);
    window.setTimeout(onFinish, 360);
  }, [onFinish]);

  // Smooth 60fps progress curve
  useEffect(() => {
    const startTime = performance.now();

    const tick = (now: number) => {
      if (hasClosedRef.current) return;
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / SPLASH_DURATION_MS);
      // Gentle ease-out cubic feel so it finishes smoothly
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        handleClose();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [handleClose]);

  return (
    <div
      onClick={handleClose}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between text-white select-none overflow-hidden cursor-pointer transition-all duration-[360ms] ease-out ${
        isLeaving ? 'opacity-0 scale-[1.04]' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 38%, #0f6736 0%, #073c20 40%, #031a0e 80%, #010e07 100%)',
      }}
    >
      {/* Subtle geometric lattice pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, #fde68a 1px, transparent 1px), radial-gradient(circle at 75% 75%, #fde68a 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      {/* Rich vertical atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/65"
      />

      {/* Floating golden dust motes (nur) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {LIGHT_MOTES.map((mote, i) => (
          <span
            key={i}
            className="splash-mote absolute rounded-full bg-amber-200/80"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              boxShadow: '0 0 10px rgba(251, 191, 36, 0.85)',
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      {/* Breathing golden ambient halo behind the emblem */}
      <div
        aria-hidden="true"
        className="splash-aura-pulse pointer-events-none absolute top-[37%] left-1/2 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.65) 0%, rgba(16, 185, 129, 0.34) 45%, transparent 72%)',
        }}
      />

      {/* Regal double hairline frame with ornate corner accents */}
      <div
        aria-hidden="true"
        className="splash-frame pointer-events-none absolute inset-3 sm:inset-5 rounded-3xl border border-amber-400/22"
      >
        {/* Top-left corner flourish */}
        <span className="absolute -top-px -left-px w-8 h-8 border-t-2 border-l-2 border-amber-300/70 rounded-tl-3xl" />
        {/* Top-right corner flourish */}
        <span className="absolute -top-px -right-px w-8 h-8 border-t-2 border-r-2 border-amber-300/70 rounded-tr-3xl" />
        {/* Bottom-left corner flourish */}
        <span className="absolute -bottom-px -left-px w-8 h-8 border-b-2 border-l-2 border-amber-300/70 rounded-bl-3xl" />
        {/* Bottom-right corner flourish */}
        <span className="absolute -bottom-px -right-px w-8 h-8 border-b-2 border-r-2 border-amber-300/70 rounded-br-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="splash-frame pointer-events-none absolute inset-[18px] sm:inset-7 rounded-[19px] border border-amber-300/10"
      />

      {/* Top Subtle Skip Control */}
      <div className="relative z-10 pt-[max(1.75rem,env(safe-area-inset-top))] px-6 w-full flex justify-end items-center">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
          className="text-[11px] font-semibold tracking-wide text-amber-100/90 hover:text-white px-3.5 py-1 rounded-full bg-black/30 hover:bg-black/45 backdrop-blur-md border border-amber-300/30 transition-all active:scale-95 cursor-pointer"
        >
          Lewati &rarr;
        </button>
      </div>

      {/* Center Hero Stage: Rotating Islamic Mandala + Emblem + Typography */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-md w-full -mt-3">
        {/* Emblem Wrapper with Sacred Geometry Rings & Ripples */}
        <div className="relative mb-6 sm:mb-7 flex items-center justify-center w-60 h-60 sm:w-72 sm:h-72">
          {/* Outer slowly rotating Islamic 8-point geometric star mandala */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 260"
            className="splash-spin-slow pointer-events-none absolute inset-0 w-full h-full opacity-[0.26]"
          >
            <circle
              cx="130"
              cy="130"
              r="122"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="0.9"
              strokeDasharray="4 6"
            />
            <circle
              cx="130"
              cy="130"
              r="112"
              fill="none"
              stroke="#fde68a"
              strokeWidth="0.6"
              opacity="0.7"
            />
            {/* Two overlapping rotated squares forming an Islamic Rub el Hizb */}
            <rect
              x="44"
              y="44"
              width="172"
              height="172"
              fill="none"
              stroke="#fcd34d"
              strokeWidth="0.9"
              opacity="0.55"
            />
            <rect
              x="44"
              y="44"
              width="172"
              height="172"
              fill="none"
              stroke="#fcd34d"
              strokeWidth="0.9"
              opacity="0.55"
              transform="rotate(45 130 130)"
            />
          </svg>

          {/* Counter-rotating subtle dotted ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 260"
            className="splash-spin-reverse pointer-events-none absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] opacity-[0.35]"
          >
            <circle
              cx="130"
              cy="130"
              r="108"
              fill="none"
              stroke="#34d399"
              strokeWidth="1.2"
              strokeDasharray="2 12"
              strokeLinecap="round"
            />
          </svg>

          {/* Expanding golden light ripples */}
          <span
            aria-hidden="true"
            className="splash-ripple-1 pointer-events-none absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-amber-300/60"
          />
          <span
            aria-hidden="true"
            className="splash-ripple-2 pointer-events-none absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-emerald-300/45"
          />

          {/* Emblem image with spring entrance, gentle float, and metallic sheen sweep */}
          <div className="splash-emblem-enter relative flex items-center justify-center">
            <div className="splash-emblem-float relative rounded-full overflow-hidden p-1">
              {/* Soft golden rim backing */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full bg-amber-300/20 blur-lg"
              />
              <img
                src={MDS_LOGO_PATH}
                alt="Logo Majelis Dzikir Dan Sholawat Rijalul Ansor PAC GP Ansor Rawalumbu"
                className="relative w-44 h-44 sm:w-52 sm:h-52 object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.62)]"
                draggable={false}
              />
              {/* Diagonal luminous metallic glint gliding over emblem */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
              >
                <div
                  className="splash-sheen absolute inset-y-0 w-1/2"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,250,224,0.42) 50%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Exact User-Requested Splash Typography (Clear, High-Contrast, Staggered Reveal) */}
        <div className="space-y-1.5 w-full">
          {/* Line 1: BUKU SAKU */}
          <p
            className="splash-kicker text-[12px] sm:text-[13px] font-extrabold uppercase text-amber-300"
            style={{
              textShadow: '0 2px 12px rgba(0,0,0,0.55)',
            }}
          >
            BUKU SAKU
          </p>

          {/* Line 2: Majelis Dzikir Dan Sholawat */}
          <h1
            className="splash-text-reveal text-[19px] sm:text-[23px] font-semibold tracking-wide text-[#fffdf5] leading-snug"
            style={{
              animationDelay: '0.56s',
              textShadow: '0 2px 16px rgba(0,0,0,0.6)',
            }}
          >
            Majelis Dzikir Dan Sholawat
          </h1>

          {/* Line 3: "Rijalul Ansor" with traveling gold sheen */}
          <p
            className="splash-gold-shine text-[29px] sm:text-[36px] font-extrabold tracking-wide leading-tight pt-0.5"
            style={{
              fontFamily: "'Amiri', Georgia, 'Times New Roman', serif",
              filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.55))',
            }}
          >
            &ldquo;Rijalul Ansor&rdquo;
          </p>

          {/* Ornamental Expanding Gold Divider */}
          <div className="splash-divider flex items-center justify-center gap-2.5 pt-2 pb-1.5 origin-center">
            <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-r from-transparent via-amber-400/75 to-amber-300" />
            <span
              className="w-2 h-2 rotate-45 bg-amber-300"
              style={{ boxShadow: '0 0 10px rgba(252,211,77,0.85)' }}
            />
            <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-l from-transparent via-amber-400/75 to-amber-300" />
          </div>

          {/* Line 4: PAC GP ANSOR RAWALUMBU */}
          <p
            className="splash-text-reveal text-[12px] sm:text-[14px] font-bold tracking-[0.22em] uppercase text-emerald-100"
            style={{
              animationDelay: '1.12s',
              textShadow: '0 2px 10px rgba(0,0,0,0.55)',
            }}
          >
            PAC GP ANSOR RAWALUMBU
          </p>
        </div>
      </div>

      {/* Bottom Sleek Gold Progress Indicator */}
      <div
        className="splash-text-reveal relative z-10 w-full max-w-[340px] px-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] flex flex-col items-center"
        style={{ animationDelay: '0.7s' }}
      >
        {/* Slim Glowing Gold Progress Bar */}
        <div className="relative w-full h-1.5 rounded-full bg-black/50 backdrop-blur-md border border-amber-400/35 shadow-lg overflow-visible">
          <div
            className="relative h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-300 to-amber-200 transition-[width] duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          >
            {/* Leading luminous spark */}
            {progress > 3 && progress < 100 && (
              <span
                aria-hidden="true"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-100"
                style={{
                  boxShadow: '0 0 12px 2px rgba(251, 191, 36, 0.95)',
                }}
              />
            )}
          </div>
        </div>

        {/* Status Text & Percentage */}
        <div className="mt-2.5 flex items-center justify-between w-full text-[10.5px] text-amber-200/90 font-medium tracking-wide">
          <span>Memuat Buku Saku...</span>
          <span className="font-mono font-bold text-amber-300">{progress}%</span>
        </div>

        <p className="mt-2.5 text-[10px] text-emerald-200/60 text-center tracking-wide">
          Ketuk layar untuk langsung masuk
        </p>

        <DeveloperCredit variant="floating" className="mt-1" />
      </div>
    </div>
  );
};
