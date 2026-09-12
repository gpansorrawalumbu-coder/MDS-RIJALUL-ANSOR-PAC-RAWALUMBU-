import React, { useState, useEffect } from 'react';
import { ActiveTab } from './types';
import { Header } from './components/Header';
import { HomeMenuCards } from './components/HomeMenuCards';
import { BottomNav } from './components/BottomNav';
import { HadlorotReaderView } from './components/HadlorotReaderView';
import { BacaanMdsView } from './components/BacaanMdsView';
import { TahlilYasinView } from './components/TahlilYasinView';
import { BedahKitabView } from './components/BedahKitabView';
import { JadwalMdsView } from './components/JadwalMdsView';
import { SideDrawer } from './components/SideDrawer';
import { NotificationModal } from './components/NotificationModal';
import { DigitalTasbihModal } from './components/DigitalTasbihModal';
import { SplashScreen } from './components/SplashScreen';
import { Wifi, Battery, Signal, Smartphone, Maximize2, Minimize2 } from 'lucide-react';
import mosqueBgImg from './assets/images/mosque_header_bg_1788998761325.jpg';
import {
  ReadingFullscreenProvider,
  useReadingFullscreen
} from './context/ReadingFullscreenContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('beranda');
  const [bacaanInitialBagian, setBacaanInitialBagian] = useState<number | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isTasbihOpen, setIsTasbihOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [deviceFrameMode, setDeviceFrameMode] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<string>('09:24');
  const mainScrollRef = React.useRef<HTMLElement>(null);

  const { isFullScreen, toggleFullScreen, bindDoubleClick } = useReadingFullscreen();

  // Scroll to top when active tab changes (e.g. clicking center button returns to top of beranda)
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  // Realistic Android clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${mins}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  const isReadingTab = activeTab === 'bacaan' || activeTab === 'tahlil' || activeTab === 'kitab';

  return (
    <div
      className={`min-h-screen bg-[#061e12] text-slate-800 flex flex-col items-center justify-start overflow-x-hidden ${
        isFullScreen ? 'p-0' : 'sm:py-6'
      }`}
    >
      {/* Top Floating Control Toolbar (Device framing toggle for desktop preview) - hidden in FullScreen */}
      {!isFullScreen && (
        <aside
          aria-label="Pengaturan Tampilan"
          className="w-full max-w-[430px] mb-2 px-3 flex items-center justify-between text-xs text-emerald-200/70 select-none"
        >
          <span className="font-semibold tracking-wider text-[11px] flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-amber-400" />
            <span>SONY XPERIA Z1 (1080×1920)</span>
          </span>

          <div className="flex items-center gap-1.5">
            {isReadingTab && (
              <button
                onClick={() => toggleFullScreen()}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600/30 hover:bg-emerald-600/50 text-[10px] font-bold text-amber-300 border border-emerald-500/40 transition-colors"
                title="Layar Penuh (atau klik 2x)"
              >
                <Maximize2 className="w-3 h-3" />
                <span>Layar Penuh</span>
              </button>
            )}
            <button
              onClick={() => setDeviceFrameMode(!deviceFrameMode)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-[10px] font-bold text-emerald-300 transition-colors"
              title="Ubah Mode Tampilan Frame"
            >
              <span>{deviceFrameMode ? 'Frame Aktif' : 'Tanpa Frame'}</span>
            </button>
          </div>
        </aside>
      )}

      {/* Main Container */}
      <div
        className={`w-full bg-white relative flex flex-col overflow-hidden transition-all duration-200 ${
          isFullScreen
            ? 'fixed inset-0 z-50 max-w-none h-screen rounded-none border-0 ring-0 shadow-none'
            : `max-w-[430px] h-[100dvh] sm:h-[844px] shadow-2xl ${
                deviceFrameMode
                  ? 'sm:rounded-[44px] sm:border-[8px] sm:border-stone-900 sm:ring-2 sm:ring-emerald-600/30'
                  : ''
              }`
        }`}
      >
        {/* Android Native Status Bar (hidden in Fullscreen mode for full edge-to-edge immersion) */}
        {!isFullScreen && (
          <div
            className={`sticky top-0 z-40 text-white px-5 pt-2 pb-1 flex items-center justify-between select-none text-xs font-semibold shrink-0 transition-colors duration-200 ${
              activeTab === 'bacaan' ? 'bg-[#00897b]' : 'bg-[#06381e]'
            }`}
          >
            {/* Time */}
            <span className="font-mono text-[11px] font-bold tracking-tight">
              {currentTime}
            </span>

            {/* Centered Camera Punch Hole */}
            <div className="w-3 h-3 rounded-full bg-black/90 ring-1 ring-white/20 flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-emerald-950" />
            </div>

            {/* System Indicators (Signal, Wifi, Battery) */}
            <div className="flex items-center gap-1.5 text-stone-200">
              <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
              <div className="flex items-center gap-0.5">
                <span className="text-[10px] font-mono">85%</span>
                <Battery className="w-4 h-4 fill-white stroke-[1.8]" />
              </div>
            </div>
          </div>
        )}

        {/* Content Views */}
        <main
          ref={mainScrollRef}
          className={`flex-1 w-full relative overflow-y-auto ${
            isFullScreen ? 'pb-8' : ''
          }`}
        >
          {activeTab === 'beranda' && (
            <div
              className="w-full flex flex-col min-h-full pb-24 animate-in fade-in duration-200 touch-pan-y"
              {...bindDoubleClick({
                onSwipeLeft: () => setActiveTab('bacaan'),
              })}
            >
              {/* Head Banner with Mosque Image & MDS Emblem */}
              <Header
                onOpenDrawer={() => setIsDrawerOpen(true)}
                onOpenNotifications={() => setIsNotificationOpen(true)}
                unreadCount={2}
              />

              {/* 4 Menu Cards (Bacaan MDS, Tahlil & Yassin, Bedah Kitab, Jadwal MDS) */}
              <div className="flex-1 flex flex-col justify-between pt-2">
                <HomeMenuCards onSelectTab={(tab) => setActiveTab(tab)} />
              </div>
            </div>
          )}

          {activeTab === 'bacaan' && (
            <div className="w-full animate-in fade-in duration-200">
              <BacaanMdsView
                key={`bacaan-${bacaanInitialBagian ?? 'all'}`}
                initialBagianIdx={bacaanInitialBagian}
                onBack={() => {
                  setBacaanInitialBagian(null);
                  setActiveTab('beranda');
                }}
                onOpenDrawer={() => setIsDrawerOpen(true)}
              />
            </div>
          )}

          {activeTab === 'tahlil' && (
            <div className="w-full animate-in fade-in duration-200">
              <TahlilYasinView onBack={() => setActiveTab('beranda')} />
            </div>
          )}

          {activeTab === 'kitab' && (
            <div className="w-full animate-in fade-in duration-200">
              <BedahKitabView onBack={() => setActiveTab('beranda')} />
            </div>
          )}

          {activeTab === 'jadwal' && (
            <div
              className="w-full animate-in fade-in duration-200 touch-pan-y"
              {...bindDoubleClick({
                onSwipeRight: () => setActiveTab('kitab'),
              })}
            >
              <JadwalMdsView onBack={() => setActiveTab('beranda')} />
            </div>
          )}
        </main>

        {/* Fixed 5-Slot Bottom Navigation Bar - Hidden in Fullscreen reading mode for 100% reading space */}
        {!isFullScreen && (
          <BottomNav
            activeTab={activeTab}
            onSelectTab={(tab) => {
              if (tab !== 'bacaan') {
                setBacaanInitialBagian(null);
              }
              setActiveTab(tab);
            }}
          />
        )}

        {/* Android Navigation Side Drawer */}
        <SideDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onSelectTab={(tab) => {
            if (tab !== 'bacaan') {
              setBacaanInitialBagian(null);
            }
            setActiveTab(tab);
          }}
          onSelectMaulid={() => {
            setBacaanInitialBagian(4);
            setActiveTab('bacaan');
          }}
          onOpenTasbih={() => setIsTasbihOpen(true)}
          onOpenSplash={() => setShowSplash(true)}
        />

        {/* Notifications Modal */}
        <NotificationModal
          isOpen={isNotificationOpen}
          onClose={() => setIsNotificationOpen(false)}
          onNavigateToJadwal={() => {
            setActiveTab('jadwal');
            setIsNotificationOpen(false);
          }}
        />

        {/* Interactive Digital Tasbih Modal */}
        <DigitalTasbihModal
          isOpen={isTasbihOpen}
          onClose={() => setIsTasbihOpen(false)}
        />

        {/* Branded Native Splash Screen */}
        {showSplash && (
          <SplashScreen onFinish={() => setShowSplash(false)} />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReadingFullscreenProvider>
      <AppContent />
    </ReadingFullscreenProvider>
  );
}
