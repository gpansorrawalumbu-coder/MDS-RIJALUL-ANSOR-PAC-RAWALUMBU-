import React, { useState } from 'react';
import { X, RotateCcw, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface DigitalTasbihModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalTasbihModal: React.FC<DigitalTasbihModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [count, setCount] = useState<number>(0);
  const [target, setTarget] = useState<number>(33);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  if (!isOpen) return null;

  const handleTap = () => {
    // Optional haptic vibration if supported
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(25);
    }
    setCount((prev) => {
      const next = prev + 1;
      return next;
    });
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs select-none">
      <div className="w-full max-w-sm bg-stone-900 text-white rounded-3xl p-6 shadow-2xl border border-stone-800 flex flex-col items-center relative animate-in fade-in zoom-in-95 duration-150">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-800 text-stone-300 hover:text-white flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <div className="text-center">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
            Alat Dzikir & Wirid
          </span>
          <h2 className="text-base font-bold font-display mt-0.5 text-white">
            Tasbih Digital Rijalul Ansor
          </h2>
        </div>

        {/* Target Buttons */}
        <div className="mt-4 flex gap-2">
          {[33, 99, 100, 1000].map((tgt) => (
            <button
              key={tgt}
              onClick={() => {
                setTarget(tgt);
                setCount(0);
              }}
              className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                target === tgt
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-stone-800 text-stone-400 hover:text-white'
              }`}
            >
              {tgt}x
            </button>
          ))}
        </div>

        {/* Digital Counter Display */}
        <div className="mt-6 w-56 h-28 rounded-2xl bg-black border-2 border-emerald-900/60 flex flex-col items-center justify-center shadow-inner relative overflow-hidden">
          <div className="absolute top-1 right-2 text-[9px] text-emerald-500 font-mono">
            TARGET: {target}
          </div>
          <span className="text-5xl font-mono font-black text-emerald-400 tracking-wider drop-shadow-[0_0_12px_rgba(52,211,153,0.4)]">
            {count}
          </span>
          {count >= target && (
            <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-amber-400">
              <Sparkles className="w-3 h-3" />
              <span>Target Tercapai!</span>
            </div>
          )}
        </div>

        {/* Big Tap Button */}
        <button
          onClick={handleTap}
          className="mt-6 w-32 h-32 rounded-full bg-gradient-to-tr from-[#09532e] via-[#0c6b3c] to-emerald-500 border-4 border-amber-400/70 shadow-lg shadow-emerald-900/40 active:scale-95 active:brightness-110 transition-all flex flex-col items-center justify-center text-white"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
            KETUK
          </span>
          <span className="text-sm font-black mt-0.5">DZIKIR</span>
        </button>

        {/* Bottom controls */}
        <div className="mt-6 w-full flex items-center justify-between px-2 pt-2 border-t border-stone-800 text-xs text-stone-400">
          <button
            onClick={handleReset}
            className="flex items-center gap-1 hover:text-white px-2 py-1 rounded bg-stone-800/80 active:bg-stone-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset 0</span>
          </button>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="flex items-center gap-1 hover:text-white px-2 py-1 rounded bg-stone-800/80 active:bg-stone-800"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Suara Aktif</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-stone-500" />
                <span>Senyap</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
