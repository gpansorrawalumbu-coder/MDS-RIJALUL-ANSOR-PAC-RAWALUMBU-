import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { getManuscriptPageImage, getOriginalBookPage } from '../data/barzanjiManuskripData';

export interface MushafPageFlipHandle {
  flipNext: () => void;
  flipPrev: () => void;
}

interface MushafPageFlipProps {
  currentPage: number;
  totalPages: number;
  paperTheme: 'light' | 'sepia' | 'night';
  imageFilterClass: string;
  zoom: number;
  isFullScreen?: boolean;
  disabled?: boolean;
  getPageImage?: (page: number) => string;
  getBookPage?: (page: number) => number;
  aspectRatio?: string;
  aspectNumeric?: number;
  labelPrefix?: string;
  onPageChange: (nextPage: number) => void;
  onDoubleTap?: () => void;
}

type FlipDirection = 'next' | 'prev' | null;

const MAX_FLIP_ANGLE = 98; // degrees around right spine (Arabic RTL book)
const FLIP_THRESHOLD_RATIO = 0.18;
const FLICK_VELOCITY_THRESHOLD = 0.32; // px/ms

/**
 * Interactive 3D Arabic Mushaf / Kitab page-turn stage.
 * - Reading direction: RTL (spine on the RIGHT edge).
 * - Drag RIGHT (dx > 0): peels the current leaf rightward over the spine to reveal the NEXT page.
 * - Drag LEFT (dx < 0): swings the PREVIOUS leaf back leftward from the spine over the current page.
 * - Uses direct DOM transform/opacity updates via refs + requestAnimationFrame for 60fps mobile smoothness.
 */
export const MushafPageFlip = forwardRef<MushafPageFlipHandle, MushafPageFlipProps>(
  (
    {
      currentPage,
      totalPages,
      paperTheme,
      imageFilterClass,
      zoom,
      isFullScreen = false,
      disabled = false,
      getPageImage = getManuscriptPageImage,
      getBookPage = getOriginalBookPage,
      aspectRatio = '583 / 827',
      aspectNumeric = 0.705,
      labelPrefix = 'Manuskrip Maulid Al-Barzanji',
      onPageChange,
      onDoubleTap,
    },
    ref
  ) => {
    const stageRef = useRef<HTMLDivElement | null>(null);
    const basePageRef = useRef<HTMLDivElement | null>(null);
    const baseShadowRef = useRef<HTMLDivElement | null>(null);
    const turningLeafRef = useRef<HTMLDivElement | null>(null);
    const leafSheenRef = useRef<HTMLDivElement | null>(null);
    const leafEdgeShadowRef = useRef<HTMLDivElement | null>(null);

    const [activeFlip, setActiveFlip] = useState<FlipDirection>(null);
    const [targetPage, setTargetPage] = useState<number | null>(null);
    const [isCornerPeeking, setIsCornerPeeking] = useState(false);

    // Mutable animation/drag refs to avoid per-frame React re-renders
    const currentPageRef = useRef(currentPage);
    const totalPagesRef = useRef(totalPages);
    const activeFlipRef = useRef<FlipDirection>(null);
    const progressRef = useRef(0);
    const rafRef = useRef<number | null>(null);
    const isAnimatingRef = useRef(false);
    const isDraggingRef = useRef(false);
    const dragLockRef = useRef<'none' | 'horizontal' | 'vertical'>('none');
    const startXRef = useRef(0);
    const startYRef = useRef(0);
    const lastXRef = useRef(0);
    const lastTimeRef = useRef(0);
    const velocityRef = useRef(0);
    const lastDragEndTimeRef = useRef(0);
    const lastTapTimeRef = useRef(0);
    const pendingCommitPageRef = useRef<number | null>(null);

    useEffect(() => {
      currentPageRef.current = currentPage;
    }, [currentPage]);

    useEffect(() => {
      totalPagesRef.current = totalPages;
    }, [totalPages]);

    const cancelAnim = useCallback(() => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      isAnimatingRef.current = false;
    }, []);

    // Apply exact visual curl frame to DOM nodes without triggering React render
    const applyCurlVisuals = useCallback((dir: FlipDirection, p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const leaf = turningLeafRef.current;
      const sheen = leafSheenRef.current;
      const edgeShadow = leafEdgeShadowRef.current;
      const base = basePageRef.current;
      const baseShadow = baseShadowRef.current;

      if (!dir) {
        if (leaf) {
          leaf.style.transform = 'rotateY(0deg)';
          leaf.style.opacity = '1';
          leaf.style.boxShadow = 'none';
        }
        if (sheen) {
          sheen.style.opacity = '0';
        }
        if (edgeShadow) {
          edgeShadow.style.opacity = '0';
        }
        if (base) {
          base.style.transform = 'scale(1)';
        }
        if (baseShadow) {
          baseShadow.style.opacity = '0';
        }
        return;
      }

      if (dir === 'next') {
        // Current page peels from 0° -> +98° rightward around the RIGHT spine
        const angle = clamped * MAX_FLIP_ANGLE;
        const subtleSkew = Math.sin(clamped * Math.PI) * -1.4;
        const subtleLiftZ = Math.sin(clamped * Math.PI) * 26;
        const foldGlowPos = Math.max(0, Math.min(100, 100 - clamped * 88));
        const edgeFade = clamped > 0.88 ? 1 - (clamped - 0.88) / 0.14 : 1;

        if (leaf) {
          leaf.style.transformOrigin = 'right center';
          leaf.style.transform = `translate3d(0, 0, ${subtleLiftZ.toFixed(1)}px) rotateY(${angle.toFixed(2)}deg) skewY(${subtleSkew.toFixed(2)}deg)`;
          leaf.style.opacity = String(Math.max(0, Math.min(1, edgeFade)));
          leaf.style.boxShadow = `${(-10 - clamped * 18).toFixed(1)}px ${Math.round(Math.sin(clamped * Math.PI) * 6)}px ${(20 + clamped * 20).toFixed(1)}px rgba(18, 12, 5, ${(0.18 + Math.sin(clamped * Math.PI) * 0.24).toFixed(3)})`;
        }

        if (sheen) {
          // Curved cylindrical light & crease shadow sweeping across the lifting leaf
          sheen.style.opacity = String(Math.min(1, Math.sin(clamped * Math.PI) * 0.95));
          sheen.style.background = `linear-gradient(to left,
            rgba(18, 11, 3, ${(0.22 + clamped * 0.18).toFixed(3)}) 0%,
            rgba(255, 249, 232, ${(0.34 * Math.sin(clamped * Math.PI)).toFixed(3)}) ${Math.max(8, foldGlowPos - 26).toFixed(1)}%,
            rgba(20, 12, 4, ${(0.26 * Math.sin(clamped * Math.PI)).toFixed(3)}) ${Math.min(96, foldGlowPos + 12).toFixed(1)}%,
            rgba(255, 255, 255, 0) 100%)`;
        }

        if (edgeShadow) {
          edgeShadow.style.opacity = String(Math.sin(clamped * Math.PI) * 0.7);
        }

        // Underlying next page brightens and rises gently as the top leaf opens
        if (base) {
          const baseScale = 0.986 + 0.014 * clamped;
          base.style.transform = `scale(${baseScale.toFixed(4)})`;
        }
        if (baseShadow) {
          const castOpacity = Math.max(0, (1 - clamped) * 0.78);
          baseShadow.style.opacity = String(castOpacity);
          const sweepEnd = Math.min(100, 38 + clamped * 68);
          baseShadow.style.background = `linear-gradient(to right,
            rgba(15, 10, 4, 0) 0%,
            rgba(15, 10, 4, 0.08) ${Math.max(0, sweepEnd - 44).toFixed(1)}%,
            rgba(15, 10, 4, 0.36) ${Math.max(0, sweepEnd - 12).toFixed(1)}%,
            rgba(15, 10, 4, 0.56) 100%)`;
        }
      } else {
        // 'prev': previous page swings from +98° -> 0° leftward from the RIGHT spine
        const inverse = 1 - clamped;
        const angle = inverse * MAX_FLIP_ANGLE;
        const subtleSkew = Math.sin(clamped * Math.PI) * 1.4;
        const subtleLiftZ = Math.sin(clamped * Math.PI) * 26;
        const foldGlowPos = Math.max(0, Math.min(100, 12 + clamped * 82));
        const entryFade = clamped < 0.08 ? clamped / 0.08 : 1;

        if (leaf) {
          leaf.style.transformOrigin = 'right center';
          leaf.style.transform = `translate3d(0, 0, ${subtleLiftZ.toFixed(1)}px) rotateY(${angle.toFixed(2)}deg) skewY(${subtleSkew.toFixed(2)}deg)`;
          leaf.style.opacity = String(Math.max(0, Math.min(1, entryFade)));
          leaf.style.boxShadow = `${(-10 - inverse * 18).toFixed(1)}px ${Math.round(Math.sin(clamped * Math.PI) * 6)}px ${(20 + inverse * 20).toFixed(1)}px rgba(18, 12, 5, ${(0.14 + Math.sin(clamped * Math.PI) * 0.26).toFixed(3)})`;
        }

        if (sheen) {
          sheen.style.opacity = String(Math.min(1, Math.sin(clamped * Math.PI) * 0.95));
          sheen.style.background = `linear-gradient(to left,
            rgba(18, 11, 3, ${(0.28 * inverse).toFixed(3)}) 0%,
            rgba(255, 249, 232, ${(0.34 * Math.sin(clamped * Math.PI)).toFixed(3)}) ${Math.max(8, foldGlowPos - 26).toFixed(1)}%,
            rgba(20, 12, 4, ${(0.24 * Math.sin(clamped * Math.PI)).toFixed(3)}) ${Math.min(96, foldGlowPos + 12).toFixed(1)}%,
            rgba(255, 255, 255, 0) 100%)`;
        }

        if (edgeShadow) {
          edgeShadow.style.opacity = String(Math.sin(clamped * Math.PI) * 0.7);
        }

        // Underlying current page dims slightly as the previous leaf folds back over it
        if (base) {
          const baseScale = 1 - 0.014 * clamped;
          base.style.transform = `scale(${baseScale.toFixed(4)})`;
        }
        if (baseShadow) {
          const castOpacity = Math.max(0, clamped * 0.78);
          baseShadow.style.opacity = String(castOpacity);
          const sweepEnd = Math.min(100, 100 - inverse * 68);
          baseShadow.style.background = `linear-gradient(to right,
            rgba(15, 10, 4, 0) 0%,
            rgba(15, 10, 4, 0.08) ${Math.max(0, sweepEnd - 44).toFixed(1)}%,
            rgba(15, 10, 4, 0.36) ${Math.max(0, sweepEnd - 12).toFixed(1)}%,
            rgba(15, 10, 4, 0.56) 100%)`;
        }
      }
    }, []);

    // Subtle rubber-band flex when trying to turn past page 1 or last page
    const applyBoundaryFlex = useCallback((dir: 'right' | 'left', rawDx: number) => {
      const leaf = turningLeafRef.current;
      const width = stageRef.current?.clientWidth || 360;
      const ratio = Math.min(1, Math.abs(rawDx) / width);
      const flexAngle = Math.min(8.5, Math.pow(ratio, 0.68) * 12);
      if (!leaf) return;

      if (dir === 'right') {
        leaf.style.transformOrigin = 'right center';
        leaf.style.transform = `rotateY(${flexAngle.toFixed(2)}deg)`;
      } else {
        leaf.style.transformOrigin = 'left center';
        leaf.style.transform = `rotateY(${(-flexAngle).toFixed(2)}deg)`;
      }
    }, []);

    const resetFlipState = useCallback(() => {
      activeFlipRef.current = null;
      progressRef.current = 0;
      pendingCommitPageRef.current = null;
      setActiveFlip(null);
      setTargetPage(null);
      requestAnimationFrame(() => applyCurlVisuals(null, 0));
    }, [applyCurlVisuals]);

    // Cleanly animate flip progress from current value to target (0 or 1)
    const animateProgress = useCallback(
      (
        dir: 'next' | 'prev',
        fromP: number,
        toP: number,
        durationMs: number,
        commitTargetPage: number | null,
        useEaseInOut = false
      ) => {
        cancelAnim();
        isAnimatingRef.current = true;
        const startTime = performance.now();

        const step = (now: number) => {
          const elapsed = now - startTime;
          const rawT = Math.min(1, elapsed / Math.max(1, durationMs));
          const eased = useEaseInOut
            ? rawT < 0.5
              ? 2 * rawT * rawT
              : 1 - Math.pow(-2 * rawT + 2, 2) / 2
            : 1 - Math.pow(1 - rawT, 3);

          const p = fromP + (toP - fromP) * eased;
          progressRef.current = p;
          applyCurlVisuals(dir, p);

          if (rawT < 1) {
            rafRef.current = requestAnimationFrame(step);
          } else {
            rafRef.current = null;
            isAnimatingRef.current = false;
            if (commitTargetPage !== null && toP >= 1) {
              onPageChange(commitTargetPage);
              // Give React one frame to swap currentPage before resetting overlay styles
              requestAnimationFrame(() => {
                resetFlipState();
              });
            } else {
              resetFlipState();
            }
          }
        };

        rafRef.current = requestAnimationFrame(step);
      },
      [applyCurlVisuals, cancelAnim, onPageChange, resetFlipState]
    );

    const animateBoundarySnapBack = useCallback(() => {
      cancelAnim();
      const leaf = turningLeafRef.current;
      if (!leaf) return;
      leaf.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';
      leaf.style.transform = 'rotateY(0deg)';
      window.setTimeout(() => {
        if (leaf) {
          leaf.style.transition = '';
          leaf.style.transformOrigin = 'right center';
        }
      }, 270);
    }, [cancelAnim]);

    // Ensure DOM styling starts cleanly once flip state activates
    useEffect(() => {
      if (activeFlip && !isAnimatingRef.current) {
        applyCurlVisuals(activeFlip, progressRef.current);
      }
    }, [activeFlip, targetPage, applyCurlVisuals]);

    // Reset flip whenever external code jumps page while idle
    useEffect(() => {
      if (!isAnimatingRef.current && !isDraggingRef.current && activeFlipRef.current !== null) {
        resetFlipState();
      }
    }, [currentPage, resetFlipState]);

    // Cleanup RAF on unmount
    useEffect(() => {
      return () => cancelAnim();
    }, [cancelAnim]);

    const triggerProgrammaticFlip = useCallback(
      (dir: 'next' | 'prev') => {
        if (isAnimatingRef.current || isDraggingRef.current) return;
        const curr = currentPageRef.current;
        const total = totalPagesRef.current;
        const nextIdx = dir === 'next' ? curr + 1 : curr - 1;
        if (nextIdx < 1 || nextIdx > total) {
          // Gentle cover flex cue at book boundary
          applyBoundaryFlex(dir === 'next' ? 'right' : 'left', 48);
          window.setTimeout(animateBoundarySnapBack, 90);
          return;
        }

        cancelAnim();
        setIsCornerPeeking(false);
        activeFlipRef.current = dir;
        progressRef.current = 0;
        pendingCommitPageRef.current = nextIdx;
        setTargetPage(nextIdx);
        setActiveFlip(dir);

        // Start animation next frame once the dual layer mounts
        requestAnimationFrame(() => {
          applyCurlVisuals(dir, 0);
          animateProgress(dir, 0, 1, 470, nextIdx, true);
        });
      },
      [animateBoundarySnapBack, animateProgress, applyBoundaryFlex, applyCurlVisuals, cancelAnim]
    );

    useImperativeHandle(ref, () => ({
      flipNext: () => triggerProgrammaticFlip('next'),
      flipPrev: () => triggerProgrammaticFlip('prev'),
    }));

    // Shared drag handlers (used by Touch and Mouse)
    const beginDrag = useCallback(
      (clientX: number, clientY: number) => {
        if (disabled || zoom > 1.05 || isAnimatingRef.current) return;
        isDraggingRef.current = true;
        dragLockRef.current = 'none';
        startXRef.current = clientX;
        startYRef.current = clientY;
        lastXRef.current = clientX;
        lastTimeRef.current = performance.now();
        velocityRef.current = 0;
        setIsCornerPeeking(false);
      },
      [disabled, zoom]
    );

    const moveDrag = useCallback(
      (clientX: number, clientY: number, preventScroll?: () => void) => {
        if (!isDraggingRef.current || disabled || zoom > 1.05) return;

        const dx = clientX - startXRef.current;
        const dy = clientY - startYRef.current;

        if (dragLockRef.current === 'none') {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          if (Math.abs(dx) > Math.abs(dy) * 1.1) {
            dragLockRef.current = 'horizontal';
          } else {
            dragLockRef.current = 'vertical';
            isDraggingRef.current = false;
            return;
          }
        }

        if (dragLockRef.current !== 'horizontal') return;
        if (preventScroll) preventScroll();

        const now = performance.now();
        const dt = Math.max(1, now - lastTimeRef.current);
        velocityRef.current = (clientX - lastXRef.current) / dt;
        lastXRef.current = clientX;
        lastTimeRef.current = now;

        const width = stageRef.current?.clientWidth || 360;
        const curr = currentPageRef.current;
        const total = totalPagesRef.current;

        // Kitab Arab (RTL): dx > 0 = geser kanan (halaman berikutnya), dx < 0 = geser kiri (sebelumnya)
        const desiredDir: 'next' | 'prev' = dx > 0 ? 'next' : 'prev';
        const targetIdx = desiredDir === 'next' ? curr + 1 : curr - 1;

        if (targetIdx < 1 || targetIdx > total) {
          // Clear any active flip if user crossed zero into boundary
          if (activeFlipRef.current !== null) {
            activeFlipRef.current = null;
            setActiveFlip(null);
            setTargetPage(null);
          }
          applyBoundaryFlex(dx > 0 ? 'right' : 'left', dx);
          return;
        }

        if (activeFlipRef.current !== desiredDir) {
          activeFlipRef.current = desiredDir;
          pendingCommitPageRef.current = targetIdx;
          setTargetPage(targetIdx);
          setActiveFlip(desiredDir);
        }

        const dragSpan = Math.max(200, width * 0.72);
        const p = Math.max(0, Math.min(1, Math.abs(dx) / dragSpan));
        progressRef.current = p;
        applyCurlVisuals(desiredDir, p);
      },
      [applyBoundaryFlex, applyCurlVisuals, disabled, zoom]
    );

    const endDrag = useCallback(() => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      const wasHorizontal = dragLockRef.current === 'horizontal';
      dragLockRef.current = 'none';

      if (wasHorizontal) {
        lastDragEndTimeRef.current = performance.now();
      }

      const dir = activeFlipRef.current;
      if (!dir) {
        if (wasHorizontal) animateBoundarySnapBack();
        return;
      }

      const p = progressRef.current;
      const v = velocityRef.current;
      const flickForward =
        (dir === 'next' && v > FLICK_VELOCITY_THRESHOLD) ||
        (dir === 'prev' && v < -FLICK_VELOCITY_THRESHOLD);
      const flickBack =
        (dir === 'next' && v < -FLICK_VELOCITY_THRESHOLD) ||
        (dir === 'prev' && v > FLICK_VELOCITY_THRESHOLD);

      const shouldCommit = !flickBack && (p >= FLIP_THRESHOLD_RATIO || flickForward);

      if (shouldCommit && pendingCommitPageRef.current !== null) {
        const remaining = 1 - p;
        const duration = Math.max(180, Math.min(390, remaining * 420));
        animateProgress(dir, p, 1, duration, pendingCommitPageRef.current, false);
      } else {
        const duration = Math.max(150, Math.min(260, p * 320));
        animateProgress(dir, p, 0, duration, null, false);
      }
    }, [animateBoundarySnapBack, animateProgress]);

    // Native non-passive touchmove listener so horizontal mushaf flip prevents accidental vertical bounce
    useEffect(() => {
      const el = stageRef.current;
      if (!el) return;

      const onTouchStart = (e: TouchEvent) => {
        if (e.touches.length !== 1) return;
        beginDrag(e.touches[0].clientX, e.touches[0].clientY);
      };

      const onTouchMove = (e: TouchEvent) => {
        if (e.touches.length !== 1) return;
        moveDrag(e.touches[0].clientX, e.touches[0].clientY, () => {
          if (e.cancelable) e.preventDefault();
        });
      };

      const onTouchEnd = () => {
        endDrag();
      };

      el.addEventListener('touchstart', onTouchStart, { passive: true });
      el.addEventListener('touchmove', onTouchMove, { passive: false });
      el.addEventListener('touchend', onTouchEnd, { passive: true });
      el.addEventListener('touchcancel', onTouchEnd, { passive: true });

      return () => {
        el.removeEventListener('touchstart', onTouchStart);
        el.removeEventListener('touchmove', onTouchMove);
        el.removeEventListener('touchend', onTouchEnd);
        el.removeEventListener('touchcancel', onTouchEnd);
      };
    }, [beginDrag, moveDrag, endDrag]);

    // Desktop mouse drag support
    useEffect(() => {
      const onMouseMove = (e: MouseEvent) => {
        if (!isDraggingRef.current) return;
        moveDrag(e.clientX, e.clientY, () => e.preventDefault());
      };
      const onMouseUp = () => {
        if (!isDraggingRef.current) return;
        endDrag();
      };
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      };
    }, [moveDrag, endDrag]);

    // Double-tap handler that ignores real page-turn drags
    const handleTap = () => {
      if (!onDoubleTap) return;
      const now = performance.now();
      if (now - lastDragEndTimeRef.current < 260) return;

      if (now - lastTapTimeRef.current < 320 && now - lastTapTimeRef.current > 40) {
        lastTapTimeRef.current = 0;
        onDoubleTap();
      } else {
        lastTapTimeRef.current = now;
      }
    };

    // Determine which page goes on the stationary base vs turning top leaf
    const topPage = activeFlip === 'prev' && targetPage ? targetPage : currentPage;
    const basePage = activeFlip === 'next' && targetPage ? targetPage : currentPage;

    // Visual paper stack thickness proportional to reading progress (authentic open mushaf)
    const remainingRatio = Math.max(0, (totalPages - currentPage) / Math.max(1, totalPages - 1));
    const readRatio = Math.max(0, (currentPage - 1) / Math.max(1, totalPages - 1));
    const leftStackPx = Math.round(remainingRatio * 6);
    const rightStackPx = Math.round(readRatio * 6);

    const frameBorderClass =
      paperTheme === 'night'
        ? 'border-stone-700 bg-[#171713]'
        : paperTheme === 'sepia'
        ? 'border-[#cdbca0] bg-[#ece0c8]'
        : 'border-[#d3c7b0] bg-[#faf7f0]';

    const stackEdgeColor =
      paperTheme === 'night'
        ? 'repeating-linear-gradient(to right, #2b2924 0px, #2b2924 1px, #1d1c18 1px, #1d1c18 2px)'
        : paperTheme === 'sepia'
        ? 'repeating-linear-gradient(to right, #e3d3b6 0px, #e3d3b6 1px, #cbb690 1px, #cbb690 2px)'
        : 'repeating-linear-gradient(to right, #f3ede0 0px, #f3ede0 1px, #dcd1bc 1px, #dcd1bc 2px)';

    const leafBackBg =
      paperTheme === 'night'
        ? '#1a1916'
        : paperTheme === 'sepia'
        ? '#eadbc1'
        : '#f4eee1';

    return (
      <div
        className="relative flex items-stretch justify-center mx-auto select-none"
        style={{
          width: zoom > 1 ? `${zoom * 100}%` : '100%',
          maxWidth:
            zoom > 1
              ? 'none'
              : isFullScreen
              ? `min(44rem, calc((100dvh - 10.5rem) * ${aspectNumeric}))`
              : `min(44rem, calc((100dvh - 14.5rem) * ${aspectNumeric}))`,
        }}
      >
        {/* Left Paper Edge Thickness Stack (sisa halaman yang belum dibaca) */}
        {leftStackPx > 0 && zoom <= 1.05 && (
          <div
            aria-hidden="true"
            className="shrink-0 rounded-l-lg border-y border-l border-[#bfb097]/70 shadow-md transition-all duration-300"
            style={{
              width: `${leftStackPx}px`,
              marginTop: '3px',
              marginBottom: '3px',
              backgroundImage: stackEdgeColor,
              opacity: paperTheme === 'night' ? 0.85 : 1,
            }}
          />
        )}

        {/* Main 3D Mushaf Viewport Stage */}
        <div
          ref={stageRef}
          onMouseDown={(e) => {
            if (e.button !== 0 || disabled || zoom > 1.05) return;
            beginDrag(e.clientX, e.clientY);
          }}
          onClick={handleTap}
          className={`relative flex-1 overflow-hidden border shadow-[0_14px_38px_rgba(12,18,10,0.28)] touch-pan-y ${
            leftStackPx > 0 && zoom <= 1.05 ? 'rounded-l-[2px]' : 'rounded-l-xl'
          } ${
            rightStackPx > 0 && zoom <= 1.05 ? 'rounded-r-[2px]' : 'rounded-r-xl'
          } ${frameBorderClass} ${
            disabled || zoom > 1.05 ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
          style={{
            perspective: '1850px',
            perspectiveOrigin: '68% 50%',
            aspectRatio,
          }}
        >
          {/* Ambient book spine groove on the RIGHT edge (Arabic kitab binding) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-7 z-30"
            style={{
              background:
                paperTheme === 'night'
                  ? 'linear-gradient(to left, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0) 100%)'
                  : 'linear-gradient(to left, rgba(24,15,5,0.26) 0%, rgba(24,15,5,0.08) 45%, rgba(24,15,5,0) 100%)',
            }}
          />

          {/* Subtle left rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-2 z-30"
            style={{
              background:
                paperTheme === 'night'
                  ? 'linear-gradient(to right, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)'
                  : 'linear-gradient(to right, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 100%)',
            }}
          />

          {/* UNDERLYING STATIONARY PAGE (base layer revealed/covered during flip) */}
          <div
            ref={basePageRef}
            className="absolute inset-0 will-change-transform"
            style={{ transformOrigin: 'center center' }}
          >
            <img
              src={getPageImage(basePage)}
              alt={`${labelPrefix} Halaman ${basePage} (Halaman Kitab ${getBookPage(basePage)})`}
              className={`w-full h-full object-fill block select-none ${imageFilterClass}`}
              draggable={false}
            />
            {/* Dynamic cast shadow dropped by the curling top leaf onto the underlying page */}
            <div
              ref={baseShadowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ opacity: 0 }}
            />
          </div>

          {/* TURNING TOP LEAF (hinged on RIGHT spine edge for authentic Arabic Mushaf flip) */}
          <div
            ref={turningLeafRef}
            className="absolute inset-0 z-20 will-change-transform"
            style={{
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Front printed face of the turning leaf */}
            <div
              className="absolute inset-0"
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            >
              <img
                src={getPageImage(topPage)}
                alt={`${labelPrefix} Halaman ${topPage} (Halaman Kitab ${getBookPage(topPage)})`}
                className={`w-full h-full object-fill block select-none ${imageFilterClass}`}
                draggable={false}
              />

              {/* Curved cylindrical fold lighting & shading overlay */}
              <div
                ref={leafSheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ opacity: 0 }}
              />

              {/* Free left paper edge thickness shadow while lifted */}
              <div
                ref={leafEdgeShadowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-3"
                style={{
                  opacity: 0,
                  background:
                    'linear-gradient(to right, rgba(20,14,6,0.32), rgba(20,14,6,0))',
                }}
              />
            </div>

            {/* Realistic translucent reverse side of the mushaf leaf (visible if rotated > 90°) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden"
              style={{
                backgroundColor: leafBackBg,
                transform: 'rotateY(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <img
                src={getPageImage(topPage)}
                alt=""
                className={`w-full h-full object-fill block opacity-[0.13] scale-x-[-1] ${imageFilterClass}`}
                draggable={false}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to right, rgba(20,12,4,0.22) 0%, rgba(255,250,240,0.12) 45%, rgba(20,12,4,0.14) 100%)',
                }}
              />
            </div>
          </div>

          {/* Subtle bottom-left page-curl cue inviting user to swipe right (turn page) */}
          {!activeFlip && currentPage < totalPages && zoom <= 1.05 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerProgrammaticFlip('next');
              }}
              onMouseEnter={() => setIsCornerPeeking(true)}
              onMouseLeave={() => setIsCornerPeeking(false)}
              aria-label="Buka halaman berikutnya"
              title="Ketuk atau geser ke kanan untuk membuka halaman berikutnya"
              className="absolute bottom-0 left-0 z-30 w-12 h-12 cursor-pointer focus:outline-none group"
            >
              <div
                className="absolute bottom-0 left-0 transition-all duration-200 origin-bottom-left"
                style={{
                  width: isCornerPeeking ? '34px' : '22px',
                  height: isCornerPeeking ? '34px' : '22px',
                  background:
                    paperTheme === 'night'
                      ? 'linear-gradient(45deg, #2b2923 48%, #474338 50%, rgba(0,0,0,0.5) 54%, transparent 65%)'
                      : 'linear-gradient(45deg, #e5dac2 48%, #f8f2e4 50%, rgba(25,18,8,0.22) 55%, transparent 66%)',
                  boxShadow: '2px -2px 6px rgba(15,10,4,0.16)',
                  borderTopRightRadius: '6px',
                  opacity: isCornerPeeking ? 0.98 : 0.72,
                }}
              />
            </button>
          )}
        </div>

        {/* Right Paper Edge Thickness Stack (halaman yang sudah dibuka di sisi kanan) */}
        {rightStackPx > 0 && zoom <= 1.05 && (
          <div
            aria-hidden="true"
            className="shrink-0 rounded-r-lg border-y border-r border-[#a8987e]/80 shadow-md transition-all duration-300"
            style={{
              width: `${rightStackPx}px`,
              marginTop: '3px',
              marginBottom: '3px',
              backgroundImage: stackEdgeColor,
              opacity: paperTheme === 'night' ? 0.85 : 1,
            }}
          />
        )}
      </div>
    );
  }
);

MushafPageFlip.displayName = 'MushafPageFlip';
