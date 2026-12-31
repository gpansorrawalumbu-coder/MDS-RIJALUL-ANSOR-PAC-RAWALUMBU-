import React, { useState, useEffect } from 'react';
import { ActiveTab } from './types';
import { Header } from './components/Header';
import { HomeMenuCards } from './components/HomeMenuCards';
import { BottomNav } from './components/BottomNav';
import { DeveloperCredit } from './components/DeveloperCredit';
import { BacaanMdsView } from './components/BacaanMdsView';
import { TahlilYasinView } from './components/TahlilYasinView';
import { BedahKitabView } from './components/BedahKitabView';
import { JadwalMdsView } from './components/JadwalMdsView';
import { PengaturanView } from './components/PengaturanView';
import { SideDrawer } from './components/SideDrawer';
import { NotificationModal } from './components/NotificationModal';
import { DigitalTasbihModal } from './components/DigitalTasbihModal';
import { SplashScreen } from './components/SplashScreen';
import {
  ReadingFullscreenProvider,
  useReadingFullscreen
} from './context/ReadingFullscreenContext';
import { TextToSpeechProvider } from './context/TextToSpeechContext';
import { MaulidAudioProvider } from './context/MaulidAudioContext';
import { TtsFloatingPlayer } from './components/TtsFloatingPlayer';
import { MaulidFloatingPlayer } from './components/MaulidAudioPlayer';

const VALID_TABS: readonly ActiveTab[] = [
  'beranda',
  'bacaan',
  'tahlil',
  'kitab',
  'jadwal',
  'pengaturan',
];

function getInitialEmbedParams(): { isEmbed: boolean; initialTab: ActiveTab } {
  if (typeof window === 'undefined') {
    return { isEmbed: false, initialTab: 'beranda' };
  }
  const params = new URLSearchParams(window.location.search);
  const embedParam = params.get('embed');
  const isEmbed = embedParam === '1' || embedParam === 'true';
  const rawTab = params.get('tab');
  const initialTab: ActiveTab =
    rawTab && (VALID_TABS as readonly string[]).includes(rawTab)
      ? (rawTab as ActiveTab)
      : 'beranda';
  return { isEmbed, initialTab };
}

function AppContent() {
  const [{ isEmbed, initialTab }] = useState(() => getInitialEmbedParams());
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab);
  const [bacaanInitialBagian, setBacaanInitialBagian] = useState<number | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isTasbihOpen, setIsTasbihOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(!isEmbed);
  const mainScrollRef = React.useRef<HTMLElement>(null);

  const { isFullScreen, bindDoubleClick } = useReadingFullscreen();

  // Scroll to top when active tab changes (e.g. clicking center button returns to top of beranda)
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  return (
    <div className="w-full h-[100dvh] min-h-[100dvh] bg-[#075329] text-slate-800 relative flex flex-col overflow-hidden">
      {/* Main Fullscreen Adaptive Content Views — Beranda locked with no vertical scroll */}
      <main
        ref={mainScrollRef}
        className={`flex-1 w-full relative overflow-x-hidden ${
          activeTab === 'beranda'
            ? 'islamic-ivory-clean overflow-hidden flex flex-col'
            : 'bg-white overflow-y-auto'
        } ${isFullScreen && activeTab !== 'beranda' ? 'pb-[max(2.25rem,calc(1.65rem+env(safe-area-inset-bottom)))]' : ''}`}
      >
        {activeTab === 'beranda' && (
          <div
            className="w-full h-full flex flex-col overflow-hidden pb-[calc(4.75rem+env(safe-area-inset-bottom))] animate-in fade-in duration-200 touch-pan-x"
            {...bindDoubleClick({
              onSwipeLeft: () => setActiveTab('bacaan'),
            })}
          >
            {/* Clean Emerald Banner with Unadorned Centered MDS Logo */}
            <Header
              onOpenDrawer={() => setIsDrawerOpen(true)}
              onOpenNotifications={() => setIsNotificationOpen(true)}
              unreadCount={2}
            />

            {/* 4 Uniform Elegant Folder Cards & Compact Quote Wave — Locked to Fill Viewport */}
            <div className="flex-1 min-h-0 flex flex-col">
              <HomeMenuCards onSelectTab={(tab) => setActiveTab(tab)} />
            </div>
          </div>
        )}

        {activeTab === 'bacaan' && (
          <div className="w-full min-h-full animate-in fade-in duration-200">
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
          <div className="w-full min-h-full animate-in fade-in duration-200">
            <TahlilYasinView onBack={() => setActiveTab('beranda')} />
          </div>
        )}

        {activeTab === 'kitab' && (
          <div className="w-full min-h-full animate-in fade-in duration-200">
            <BedahKitabView onBack={() => setActiveTab('beranda')} />
          </div>
        )}

        {activeTab === 'jadwal' && (
          <div
            className="w-full min-h-full animate-in fade-in duration-200 touch-pan-y"
            {...bindDoubleClick({
              onSwipeRight: () => setActiveTab('kitab'),
            })}
          >
            <JadwalMdsView onBack={() => setActiveTab('beranda')} />
          </div>
        )}

        {activeTab === 'pengaturan' && (
          <div className="w-full min-h-full animate-in fade-in duration-200">
            <PengaturanView
              onBack={() => setActiveTab('beranda')}
              onOpenJadwal={() => setActiveTab('jadwal')}
              onOpenTasbih={() => setIsTasbihOpen(true)}
              onOpenSplash={() => setShowSplash(true)}
            />
          </div>
        )}
      </main>

      {/* Audio Text-to-Speech Floating Player */}
      <TtsFloatingPlayer isFullScreen={isFullScreen} />

      {/* Authentic Maulid Al-Barzanji & Ad-Diba'i MP3 Floating Player (when outside inline views) */}
      <MaulidFloatingPlayer isFullScreen={isFullScreen} />

      {/* Fixed 5-Slot Bottom Navigation Bar - Hidden in Immersive Fullscreen reading mode */}
      {!isFullScreen ? (
        <BottomNav
          activeTab={activeTab}
          onSelectTab={(tab) => {
            if (tab !== 'bacaan') {
              setBacaanInitialBagian(null);
            }
            setActiveTab(tab);
          }}
        />
      ) : (
        <div className="fixed bottom-0 inset-x-0 z-30 pointer-events-none">
          <DeveloperCredit variant="bar" />
        </div>
      )}

      {/* Navigation Side Drawer */}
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
        onSelectMaulidManuskrip={() => {
          setBacaanInitialBagian(5);
          setActiveTab('bacaan');
        }}
        onSelectDibaiDigital={() => {
          setBacaanInitialBagian(6);
          setActiveTab('bacaan');
        }}
        onSelectDibaiManuskrip={() => {
          setBacaanInitialBagian(7);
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
  );
}

export default function App() {
  return (
    <ReadingFullscreenProvider>
      <TextToSpeechProvider>
        <MaulidAudioProvider>
          <AppContent />
        </MaulidAudioProvider>
      </TextToSpeechProvider>
    </ReadingFullscreenProvider>
  );
}
