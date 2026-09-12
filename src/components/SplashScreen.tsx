import React, { useEffect, useState } from 'react';
import splashScreenImg from '../assets/images/splash_screen_mds_1789006489803.jpg';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    const timer1 = setTimeout(() => setProgress(60), 600);
    const timer2 = setTimeout(() => setProgress(95), 1400);
    const timer3 = setTimeout(() => {
      onFinish();
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onFinish]);

  return (
    <div
      onClick={onFinish}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#042113] text-white select-none overflow-hidden cursor-pointer animate-in fade-in duration-300"
    >
      {/* Background 9:16 High-Res Photorealistic Render */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden">
        <img
          src={splashScreenImg}
          alt="Splash Screen Majelis Dzikir dan Sholawat Rijalul Ansor PAC Rawalumbu"
          className="w-full h-full object-cover sm:object-contain object-center scale-[1.02] filter contrast-[1.03]"
          referrerPolicy="no-referrer"
        />
        {/* Soft radial glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#031c10]/80 via-transparent to-[#042815]/30 pointer-events-none" />
      </div>

      {/* Top Subtle Status / Brand Tag */}
      <div className="relative z-10 pt-6 px-4 w-full flex justify-between items-center opacity-90">
        <span className="text-[10px] font-extrabold tracking-widest text-amber-300/90 uppercase px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-amber-400/20">
          MDS RIJALUL ANSOR
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFinish();
          }}
          className="text-[11px] font-semibold text-emerald-200 hover:text-white px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 transition-colors"
        >
          Lewati &rarr;
        </button>
      </div>

      {/* Center Spacer */}
      <div className="flex-1" />

      {/* Bottom Braided Texture Loading & Status */}
      <div className="relative z-10 w-full max-w-[280px] pb-8 flex flex-col items-center pointer-events-auto">
        {/* Animated Gold Braided Loading Bar */}
        <div className="w-full h-2 rounded-full bg-black/60 backdrop-blur-md p-0.5 border border-amber-400/40 shadow-lg shadow-emerald-950/60 overflow-hidden relative">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-amber-400 to-emerald-400 transition-all duration-300 ease-out shadow-xs"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:20px_20px] animate-[shimmer_1.5s_infinite]" />
        </div>

        {/* Loading status text */}
        <div className="mt-2.5 flex items-center justify-between w-full text-[10px] text-amber-200/80 font-medium">
          <span>Memuat Buku Saku...</span>
          <span className="font-mono">{progress}%</span>
        </div>

        <p className="mt-3 text-[10px] text-emerald-300/60 text-center font-sans tracking-wide">
          Sentuh layar untuk membuka langsung
        </p>
      </div>
    </div>
  );
};

