import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

export interface SwipeGestureOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

interface ReadingFullscreenContextType {
  isFullScreen: boolean;
  toggleFullScreen: (force?: boolean) => void;
  enterFullScreen: () => void;
  exitFullScreen: () => void;
  bindDoubleClick: (options?: SwipeGestureOptions) => {
    onDoubleClick: (e: React.MouseEvent) => void;
    onTouchStart: (e: React.TouchEvent) => void;
    onTouchMove: (e: React.TouchEvent) => void;
    onTouchEnd: (e: React.TouchEvent) => void;
    onTouchCancel: () => void;
  };
}

const ReadingFullscreenContext = createContext<ReadingFullscreenContextType | null>(null);

export const ReadingFullscreenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Touch gesture state tracking
  const touchStartPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchStartTimeRef = useRef<number>(0);
  const isScrollingOrSwipingRef = useRef<boolean>(false);
  const isInteractiveTargetRef = useRef<boolean>(false);

  // Last valid clean tap (not dragged, not long pressed)
  const lastCleanTapTimeRef = useRef<number>(0);
  const lastCleanTapPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastProcessedEventTimeRef = useRef<number>(0);

  const showToast = useCallback((msg: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMsg(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  }, []);

  const toggleFullScreen = useCallback((force?: boolean) => {
    setIsFullScreen((prev) => {
      const next = force !== undefined ? force : !prev;

      // Haptic vibration feedback if available
      if (typeof window !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate(next ? [30, 40, 30] : [35]);
        } catch {}
      }

      // Try native HTML5 browser fullscreen with vendor prefix support (Chrome, Android WebView, Safari, iOS)
      try {
        const docEl = document.documentElement as any;
        const doc = document as any;

        if (next) {
          const reqFn =
            docEl.requestFullscreen ||
            docEl.webkitRequestFullscreen ||
            docEl.mozRequestFullScreen ||
            docEl.msRequestFullscreen;
          if (!doc.fullscreenElement && !doc.webkitFullscreenElement && reqFn) {
            reqFn.call(docEl).catch(() => {});
          }
          showToast('📖 Mode Layar Penuh • Ketuk 2x lagi untuk keluar');
        } else {
          const exitFn =
            doc.exitFullscreen ||
            doc.webkitExitFullscreen ||
            doc.mozCancelFullScreen ||
            doc.msExitFullscreen;
          if ((doc.fullscreenElement || doc.webkitFullscreenElement) && exitFn) {
            exitFn.call(doc).catch(() => {});
          }
          showToast('Kembali ke Tampilan Semula');
        }
      } catch (err) {
        console.warn('Fullscreen error:', err);
      }

      return next;
    });
  }, [showToast]);

  const enterFullScreen = useCallback(() => toggleFullScreen(true), [toggleFullScreen]);
  const exitFullScreen = useCallback(() => toggleFullScreen(false), [toggleFullScreen]);

  // Sync state if user exits via browser Escape key or native back gesture
  useEffect(() => {
    const handleFullscreenChange = () => {
      const doc = document as any;
      if (!doc.fullscreenElement && !doc.webkitFullscreenElement && !doc.mozFullScreenElement) {
        setIsFullScreen(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Desktop double click handler
  const handleDoubleClick = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, textarea, [role="button"], [data-no-fullscreen="true"]')) {
      return;
    }
    toggleFullScreen();
  }, [toggleFullScreen]);

  // Touch Start: record exact initial position & timestamp
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;

    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, textarea, [role="button"], [data-no-fullscreen="true"]')) {
      isInteractiveTargetRef.current = true;
      return;
    }

    isInteractiveTargetRef.current = false;
    touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };
    touchStartTimeRef.current = Date.now();
    isScrollingOrSwipingRef.current = false;
  }, []);

  // Touch Move: if finger moves more than slop threshold, user is SCROLLING/SWIPING (geser).
  // Immediately flag it so it will NEVER trigger fullscreen!
  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (isInteractiveTargetRef.current || isScrollingOrSwipingRef.current) return;

    const touch = e.touches[0];
    if (!touch) return;

    const dx = Math.abs(touch.clientX - touchStartPosRef.current.x);
    const dy = Math.abs(touch.clientY - touchStartPosRef.current.y);

    // If movement exceeds 14 pixels, it's definitely a scroll / drag gesture (geser)
    if (dx > 14 || dy > 14) {
      isScrollingOrSwipingRef.current = true;
      // Also reset any pending first tap, so moving finger cannot combine with previous tap
      lastCleanTapTimeRef.current = 0;
    }
  }, []);

  const handleTouchCancel = useCallback(() => {
    isScrollingOrSwipingRef.current = false;
    isInteractiveTargetRef.current = false;
    lastCleanTapTimeRef.current = 0;
  }, []);

  const bindDoubleClick = useCallback((options?: SwipeGestureOptions) => {
    return {
      onDoubleClick: handleDoubleClick,
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchCancel: handleTouchCancel,
      onTouchEnd: (e: React.TouchEvent) => {
        if (isInteractiveTargetRef.current) {
          isInteractiveTargetRef.current = false;
          return;
        }

        // Prevent duplicate processing if event bubbles
        const eventTime = e.timeStamp;
        if (eventTime && eventTime === lastProcessedEventTimeRef.current) {
          return;
        }
        lastProcessedEventTimeRef.current = eventTime;

        // If finger was dragged/scrolled (geser), check for deliberate horizontal swipe (scroll kanan & kiri)
        if (isScrollingOrSwipingRef.current) {
          isScrollingOrSwipingRef.current = false;
          lastCleanTapTimeRef.current = 0;

          const touch = e.changedTouches[0];
          if (touch && (options?.onSwipeLeft || options?.onSwipeRight)) {
            const deltaX = touch.clientX - touchStartPosRef.current.x;
            const deltaY = touch.clientY - touchStartPosRef.current.y;
            const absX = Math.abs(deltaX);
            const absY = Math.abs(deltaY);
            const duration = Date.now() - touchStartTimeRef.current;

            // Intentional horizontal scroll/swipe criteria:
            // 1. Horizontal distance >= 40px
            // 2. Horizontal dominance: absX > absY * 1.05 (sideways motion)
            // 3. Duration under 750ms
            if (absX >= 40 && absX > absY * 1.05 && duration < 750) {
              if (deltaX < 0 && options?.onSwipeLeft) {
                // Swiped Left (scroll ke kiri -> Next / Selanjutnya)
                if (typeof window !== 'undefined' && 'vibrate' in navigator) {
                  try { navigator.vibrate(25); } catch {}
                }
                options.onSwipeLeft();
                return;
              } else if (deltaX > 0 && options?.onSwipeRight) {
                // Swiped Right (scroll ke kanan -> Prev / Sebelumnya)
                if (typeof window !== 'undefined' && 'vibrate' in navigator) {
                  try { navigator.vibrate(25); } catch {}
                }
                options.onSwipeRight();
                return;
              }
            }
          }
          return;
        }

        const touch = e.changedTouches[0];
        if (!touch) return;

        const duration = Date.now() - touchStartTimeRef.current;
        // A tap must be short (< 350ms). If held longer, it's a long press or resting finger
        if (duration > 350) {
          lastCleanTapTimeRef.current = 0;
          return;
        }

        // Check final displacement from start position
        const endDisplacementX = Math.abs(touch.clientX - touchStartPosRef.current.x);
        const endDisplacementY = Math.abs(touch.clientY - touchStartPosRef.current.y);
        if (endDisplacementX > 15 || endDisplacementY > 15) {
          // Finger shifted too much (geser)
          lastCleanTapTimeRef.current = 0;
          return;
        }

        // At this point, it is guaranteed to be a CLEAN, STATIONARY TAP!
        const now = Date.now();
        const timeSinceLastTap = now - lastCleanTapTimeRef.current;
        const distFromLastTap = Math.hypot(
          touch.clientX - lastCleanTapPosRef.current.x,
          touch.clientY - lastCleanTapPosRef.current.y
        );

        // Double tap criteria:
        // 1. Two taps occurred between 50ms and 420ms apart
        // 2. Second tap landed within 48px radius of the first tap
        if (timeSinceLastTap >= 50 && timeSinceLastTap <= 420 && distFromLastTap < 48) {
          // Genuine double tap on touch screen!
          toggleFullScreen();
          lastCleanTapTimeRef.current = 0; // reset to prevent 3rd tap from re-triggering
        } else {
          // Record this as the first clean tap candidate
          lastCleanTapTimeRef.current = now;
          lastCleanTapPosRef.current = { x: touch.clientX, y: touch.clientY };
        }
      },
    };
  }, [handleDoubleClick, handleTouchStart, handleTouchMove, handleTouchCancel, toggleFullScreen]);

  return (
    <ReadingFullscreenContext.Provider
      value={{
        isFullScreen,
        toggleFullScreen,
        enterFullScreen,
        exitFullScreen,
        bindDoubleClick,
      }}
    >
      {children}

      {/* Subtle toast notification when toggling fullscreen */}
      {toastMsg && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] px-4 py-2 rounded-full bg-stone-900/90 backdrop-blur-md text-white text-xs font-semibold shadow-2xl border border-emerald-500/30 flex items-center gap-2 pointer-events-none transition-all animate-in fade-in slide-in-from-top-2 duration-200">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Floating Exit Button visible in Fullscreen Mode */}
      {isFullScreen && (
        <aside
          aria-label="Kontrol Layar Penuh"
          className="fixed bottom-5 right-5 z-[9998] flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-300"
        >
          <button
            onClick={() => exitFullScreen()}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-stone-900/90 hover:bg-stone-900 text-amber-300 text-xs font-bold shadow-xl backdrop-blur-md border border-amber-400/40 hover:scale-105 active:scale-95 transition-all"
            title="Keluar dari Layar Penuh (atau ketuk 2x)"
          >
            <svg
              className="w-4 h-4 stroke-[2.2]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            </svg>
            <span>Keluar Layar Penuh</span>
          </button>
        </aside>
      )}
    </ReadingFullscreenContext.Provider>
  );
};

export const useReadingFullscreen = () => {
  const context = useContext(ReadingFullscreenContext);
  if (!context) {
    throw new Error('useReadingFullscreen must be used within a ReadingFullscreenProvider');
  }
  return context;
};

