/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { ArrowRight, Compass, Lightbulb } from 'lucide-react';
import { useTour } from '../../contexts/TourContext';

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const POPUP_MAX_WIDTH = 400;
const VIEWPORT_MARGIN = 16;
const SPOTLIGHT_PADDING = 8;

function isElementVisible(el: Element | null): el is HTMLElement {
  if (!el || !(el instanceof HTMLElement)) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
    return false;
  }
  // Ignore elements completely off-screen horizontally (e.g. closed mobile sidebar drawer)
  if (rect.right <= 0 || rect.left >= window.innerWidth) {
    return false;
  }
  return true;
}

export const TourOverlay: React.FC = () => {
  const { isActive, currentStep, currentStepIndex, steps, nextStep, skipTour } = useTour();
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [popupStyle, setPopupStyle] = useState<React.CSSProperties>({});
  const popupRef = useRef<HTMLDivElement | null>(null);

  const measureTarget = useCallback(() => {
    if (!isActive || !currentStep) {
      setTargetRect(null);
      return;
    }

    if (currentStep.placement === 'center') {
      setTargetRect(null);
      return;
    }

    let el: HTMLElement | null = null;
    if (currentStep.targetSelector) {
      const candidate = document.querySelector(currentStep.targetSelector);
      if (isElementVisible(candidate)) {
        el = candidate;
      }
    }

    if (!el && currentStep.fallbackSelector) {
      const fallback = document.querySelector(currentStep.fallbackSelector);
      if (isElementVisible(fallback)) {
        el = fallback;
      }
    }

    if (!el) {
      setTargetRect(null);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Respect sticky header height so spotlight never hides beneath top bar
    const headerOffset = window.innerWidth < 768 ? 64 : 72;
    const isInsideAside = Boolean(el.closest('aside'));
    const topFloor = isInsideAside ? 8 : Math.max(8, Math.min(headerOffset, rect.top));
    const clampedTop = Math.max(topFloor, rect.top - SPOTLIGHT_PADDING);
    const clampedLeft = Math.max(8, rect.left - SPOTLIGHT_PADDING);
    const maxHeight = Math.min(
      rect.height + SPOTLIGHT_PADDING * 2,
      window.innerHeight - clampedTop - 16
    );
    const maxWidth = Math.min(
      rect.width + SPOTLIGHT_PADDING * 2,
      window.innerWidth - clampedLeft - 16
    );

    if (maxHeight < 20 || maxWidth < 20) {
      setTargetRect(null);
      return;
    }

    setTargetRect({
      top: clampedTop,
      left: clampedLeft,
      width: maxWidth,
      height: maxHeight,
    });
  }, [isActive, currentStep]);

  // Scroll target into view gently and re-measure across route transitions
  useEffect(() => {
    if (!isActive || !currentStep) {
      setTargetRect(null);
      return;
    }

    const scrollAndMeasure = () => {
      if (currentStep.placement !== 'center' && currentStep.targetSelector) {
        const candidate = document.querySelector(currentStep.targetSelector);
        if (isElementVisible(candidate)) {
          const rect = candidate.getBoundingClientRect();
          const outOfVerticalView = rect.top < 72 || rect.bottom > window.innerHeight - 40;
          if (outOfVerticalView && !candidate.closest('aside')) {
            candidate.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      }
      measureTarget();
    };

    // Immediate + delayed retries so newly navigated routes finish rendering
    scrollAndMeasure();
    const t1 = setTimeout(scrollAndMeasure, 120);
    const t2 = setTimeout(measureTarget, 350);

    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [isActive, currentStep, currentStepIndex, measureTarget]);

  // Compute safe floating pop-up position that never clips outside viewport
  useEffect(() => {
    if (!isActive || !currentStep) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const popupWidth = Math.min(POPUP_MAX_WIDTH, vw - VIEWPORT_MARGIN * 2);
    const popupHeight = popupRef.current?.offsetHeight || 260;

    if (!targetRect || currentStep.placement === 'center' || vw < 640) {
      setPopupStyle({
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: `${popupWidth}px`,
      });
      return;
    }

    const gap = 16;
    const preferred = currentStep.placement || 'bottom';

    let top = 0;
    let left = 0;

    const canPlaceRight = targetRect.left + targetRect.width + gap + popupWidth + VIEWPORT_MARGIN <= vw;
    const canPlaceLeft = targetRect.left - gap - popupWidth >= VIEWPORT_MARGIN;
    const canPlaceBottom = targetRect.top + targetRect.height + gap + popupHeight + VIEWPORT_MARGIN <= vh;
    const canPlaceTop = targetRect.top - gap - popupHeight >= VIEWPORT_MARGIN;

    let chosen: 'right' | 'left' | 'bottom' | 'top' | 'center' = preferred;

    if (preferred === 'right' && !canPlaceRight) {
      chosen = canPlaceBottom ? 'bottom' : canPlaceTop ? 'top' : canPlaceLeft ? 'left' : 'center';
    } else if (preferred === 'left' && !canPlaceLeft) {
      chosen = canPlaceRight ? 'right' : canPlaceBottom ? 'bottom' : canPlaceTop ? 'top' : 'center';
    } else if (preferred === 'bottom' && !canPlaceBottom) {
      chosen = canPlaceTop ? 'top' : canPlaceRight ? 'right' : canPlaceLeft ? 'left' : 'center';
    } else if (preferred === 'top' && !canPlaceTop) {
      chosen = canPlaceBottom ? 'bottom' : canPlaceRight ? 'right' : canPlaceLeft ? 'left' : 'center';
    }

    if (chosen === 'center') {
      setPopupStyle({
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: `${popupWidth}px`,
      });
      return;
    }

    if (chosen === 'right') {
      left = targetRect.left + targetRect.width + gap;
      top = targetRect.top + targetRect.height / 2 - popupHeight / 2;
    } else if (chosen === 'left') {
      left = targetRect.left - gap - popupWidth;
      top = targetRect.top + targetRect.height / 2 - popupHeight / 2;
    } else if (chosen === 'bottom') {
      top = targetRect.top + targetRect.height + gap;
      left = targetRect.left + targetRect.width / 2 - popupWidth / 2;
    } else {
      top = targetRect.top - gap - popupHeight;
      left = targetRect.left + targetRect.width / 2 - popupWidth / 2;
    }

    // Clamp inside safe viewport bounds (below top header on desktop)
    const minTop = vw >= 768 ? 72 : VIEWPORT_MARGIN;
    left = Math.max(VIEWPORT_MARGIN, Math.min(left, vw - popupWidth - VIEWPORT_MARGIN));
    top = Math.max(minTop, Math.min(top, vh - popupHeight - VIEWPORT_MARGIN));

    setPopupStyle({
      position: 'fixed',
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      width: `${popupWidth}px`,
    });
  }, [isActive, currentStep, targetRect]);

  // Keyboard support: Escape skips tour, Enter / ArrowRight advances
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        skipTour();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextStep();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, nextStep, skipTour]);

  if (!isActive || !currentStep) return null;

  const totalSteps = steps.length;
  const currentNumber = currentStepIndex + 1;
  const progressPct = totalSteps > 0 ? Math.round((currentNumber / totalSteps) * 100) : 100;

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="life-os-tour-title"
    >
      {/* Dimmed Backdrop with Spotlight Cutout */}
      {targetRect ? (
        <>
          <svg
            className="fixed inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <mask id="life-os-tour-spotlight-mask">
                <rect x="0" y="0" width="100%" height="100%" fill="white" />
                <rect
                  x={targetRect.left}
                  y={targetRect.top}
                  width={targetRect.width}
                  height={targetRect.height}
                  rx="14"
                  ry="14"
                  fill="black"
                />
              </mask>
            </defs>
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="rgba(3, 12, 26, 0.74)"
              mask="url(#life-os-tour-spotlight-mask)"
            />
          </svg>

          {/* Clickable backdrop catch layer */}
          <div className="fixed inset-0 bg-transparent" aria-hidden="true" />

          {/* Highlight Frame around Target Element */}
          <div
            className="fixed rounded-2xl border-2 border-[#22D3EE] shadow-[0_0_0_4px_rgba(34,211,238,0.18),0_0_28px_rgba(14,165,233,0.35)] pointer-events-none transition-all duration-200"
            style={{
              top: `${targetRect.top}px`,
              left: `${targetRect.left}px`,
              width: `${targetRect.width}px`,
              height: `${targetRect.height}px`,
            }}
          />
        </>
      ) : (
        <div className="fixed inset-0 bg-[#030C1A]/75 backdrop-blur-[2px]" aria-hidden="true" />
      )}

      {/* Floating Tour Guide Pop-Up Card */}
      <div
        ref={popupRef}
        style={popupStyle}
        className="z-[101] bg-[#0B2545] border border-[#22D3EE]/35 rounded-2xl shadow-2xl shadow-black/70 overflow-hidden transition-all duration-200 max-h-[calc(100dvh-2rem)] flex flex-col"
      >
        {/* Top Progress Bar */}
        <div className="h-1 w-full bg-[#15385F] shrink-0">
          <div
            className="h-full bg-gradient-to-r from-[#0EA5E9] to-[#22D3EE] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          {/* Header Metadata (Clean unboxed typography) */}
          <div className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#22D3EE] font-semibold min-w-0">
              <Compass className="w-4 h-4 shrink-0" />
              <span className="truncate">Tour Panduan · {currentStep.menuLabel}</span>
            </div>
            <span className="font-mono tabular-nums text-[#94A3B8] shrink-0">
              {currentNumber} / {totalSteps}
            </span>
          </div>

          {/* Step Content */}
          <div className="space-y-2">
            <h3
              id="life-os-tour-title"
              className="text-base sm:text-lg font-bold text-white leading-snug tracking-tight"
            >
              {currentStep.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentStep.description}
            </p>
          </div>

          {/* Optional Practical Tip */}
          {currentStep.tip && (
            <div className="pt-3 border-t border-[#15385F] flex items-start gap-2.5 text-xs text-slate-300">
              <Lightbulb className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
              <p className="leading-relaxed">{currentStep.tip}</p>
            </div>
          )}

          {/* Action Footer — Strictly 2 Buttons: Skip Tour & Lanjutkan */}
          <div className="pt-3 border-t border-[#15385F] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={skipTour}
              className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-[#071B35] hover:bg-[#102D50] border border-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              Skip Tour
            </button>

            <button
              type="button"
              onClick={nextStep}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] hover:from-[#22D3EE] hover:to-[#0EA5E9] shadow-md shadow-[#0EA5E9]/30 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <span>Lanjutkan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
