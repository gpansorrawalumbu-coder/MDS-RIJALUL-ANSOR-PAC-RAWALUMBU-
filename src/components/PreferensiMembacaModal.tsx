import React from 'react';
import { ChevronLeft, Minus, Plus, ChevronRight } from 'lucide-react';

export interface ReadingPreferences {
  arabicFontSize: number;
  latinFontSize: number;
  showTransliterasi: boolean;
  showTerjemah: boolean;
  selectedLanguage: string;
  keepScreenOn: boolean;
}

interface PreferensiMembacaModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: ReadingPreferences;
  onUpdatePreferences: (updated: Partial<ReadingPreferences>) => void;
}

export const PreferensiMembacaModal: React.FC<PreferensiMembacaModalProps> = ({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences,
}) => {
  if (!isOpen) return null;

  const handleArabicFontChange = (delta: number) => {
    const next = Math.max(18, Math.min(46, preferences.arabicFontSize + delta));
    onUpdatePreferences({ arabicFontSize: next });
  };

  const handleLatinFontChange = (delta: number) => {
    const next = Math.max(11, Math.min(22, preferences.latinFontSize + delta));
    onUpdatePreferences({ latinFontSize: next });
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-in fade-in duration-150 select-none overflow-y-auto">
      {/* Top Header Bar matching Green Theme */}
      <header className="sticky top-0 z-10 bg-[#06381e] text-white px-4 py-3.5 flex items-center gap-4 shadow-xs">
        <button
          onClick={onClose}
          className="p-1 -ml-1 text-white hover:bg-white/10 rounded-full transition-colors active:scale-95"
          aria-label="Kembali"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>
        <h1 className="text-base sm:text-lg font-medium text-white tracking-wide">
          Preferensi Membaca
        </h1>
      </header>

      {/* Preferences Content */}
      <div className="flex-1 bg-[#fbfbfb] pb-10 divide-y divide-gray-200/80">
        {/* Section 1: Ukuran Teks Arab */}
        <section className="p-4 sm:p-5 bg-white">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">
            Ukuran Teks Arab
          </h2>

          <div className="flex items-center gap-3 mb-5">
            <button
              onClick={() => handleArabicFontChange(-2)}
              className="text-gray-500 hover:text-gray-800 active:scale-95 p-1"
              aria-label="Kecilkan Font Arab"
            >
              <Minus className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="flex-1 relative flex items-center">
              <input
                type="range"
                min="18"
                max="46"
                step="1"
                value={preferences.arabicFontSize}
                onChange={(e) =>
                  onUpdatePreferences({ arabicFontSize: Number(e.target.value) })
                }
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#06381e]"
                style={{
                  accentColor: '#06381e'
                }}
              />
            </div>

            <button
              onClick={() => handleArabicFontChange(2)}
              className="text-gray-500 hover:text-gray-800 active:scale-95 p-1"
              aria-label="Besarkan Font Arab"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Live Preview Arab */}
          <div className="py-2 text-center overflow-x-hidden min-h-[70px] flex items-center justify-center">
            <p
              className="font-arabic font-bold text-gray-900 tracking-normal transition-all"
              style={{ fontSize: `${preferences.arabicFontSize}px`, lineHeight: 1.8 }}
            >
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
          </div>
        </section>

        {/* Section 2: Ukuran Teks Latin */}
        <section className="p-4 sm:p-5 bg-white">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">
            Ukuran Teks Latin
          </h2>

          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => handleLatinFontChange(-1)}
              className="text-gray-500 hover:text-gray-800 active:scale-95 p-1"
              aria-label="Kecilkan Font Latin"
            >
              <Minus className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="flex-1 relative flex items-center">
              <input
                type="range"
                min="11"
                max="22"
                step="1"
                value={preferences.latinFontSize}
                onChange={(e) =>
                  onUpdatePreferences({ latinFontSize: Number(e.target.value) })
                }
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#06381e]"
                style={{
                  accentColor: '#06381e'
                }}
              />
            </div>

            <button
              onClick={() => handleLatinFontChange(1)}
              className="text-gray-500 hover:text-gray-800 active:scale-95 p-1"
              aria-label="Besarkan Font Latin"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Live Preview Latin */}
          <div className="py-2 text-center">
            <p
              className="text-gray-800 transition-all font-normal"
              style={{ fontSize: `${preferences.latinFontSize}px` }}
            >
              Bismillâhirrahmânirrahîm
            </p>
          </div>
        </section>

        {/* Section 3: Aktifkan Teks */}
        <section className="p-4 sm:p-5 bg-white">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">
            Aktifkan Teks
          </h2>

          <div className="space-y-4">
            {/* Transliterasi Toggle */}
            <div className="flex items-center justify-between py-1 border-b border-gray-100 pb-3">
              <span className="text-sm text-gray-800 font-normal">
                Transliterasi (Latin)
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={preferences.showTransliterasi}
                onClick={() =>
                  onUpdatePreferences({
                    showTransliterasi: !preferences.showTransliterasi,
                  })
                }
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out ${
                  preferences.showTransliterasi ? 'bg-[#06381e]' : 'bg-gray-200'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                    preferences.showTransliterasi ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Terjemah Toggle */}
            <div className="flex items-center justify-between py-1">
              <span className="text-sm text-gray-800 font-normal">
                Terjemah
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={preferences.showTerjemah}
                onClick={() =>
                  onUpdatePreferences({
                    showTerjemah: !preferences.showTerjemah,
                  })
                }
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out ${
                  preferences.showTerjemah ? 'bg-[#06381e]' : 'bg-gray-200'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                    preferences.showTerjemah ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Section 4: Bahasa Terjemah Al Quran */}
        <section className="p-4 sm:p-5 bg-white">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">
            Bahasa Terjemah Al Quran
          </h2>

          <button
            type="button"
            className="w-full flex items-center justify-between py-1 text-left group"
          >
            <span className="text-sm text-gray-800 font-normal">
              Pilih Bahasa
            </span>
            <div className="flex items-center gap-1 text-sm text-gray-500 group-hover:text-gray-700">
              <span>{preferences.selectedLanguage}</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        </section>

        {/* Section 5: Tampilan Layar ketika Membaca */}
        <section className="p-4 sm:p-5 bg-white">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">
            Tampilan Layar ketika Membaca
          </h2>

          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-800 font-normal">
              Selalu menyala
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.keepScreenOn}
              onClick={() => {
                const nextVal = !preferences.keepScreenOn;
                onUpdatePreferences({ keepScreenOn: nextVal });
                if (nextVal && 'wakeLock' in navigator) {
                  try {
                    // @ts-ignore
                    navigator.wakeLock.request('screen');
                  } catch (e) {
                    console.log('Wake lock failed', e);
                  }
                }
              }}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out ${
                preferences.keepScreenOn ? 'bg-[#06381e]' : 'bg-gray-200'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                  preferences.keepScreenOn ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
