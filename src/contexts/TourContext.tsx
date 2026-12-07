/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FULL_APP_TOUR,
  PAGE_TOURS,
  TourStep,
  normalizeRouteKey,
} from '../data/guideData';

const STORAGE_KEY_COMPLETED = 'life_os_tour_completed_v1';
const STORAGE_KEY_AUTO_TOUR = 'life_os_auto_tour_enabled_v1';

interface TourContextValue {
  isActive: boolean;
  tourMode: 'full' | 'page';
  steps: TourStep[];
  currentStepIndex: number;
  currentStep: TourStep | null;
  completedTours: Record<string, boolean>;
  autoTourEnabled: boolean;
  startFullTour: () => void;
  startPageTour: (routeKey?: string) => void;
  nextStep: () => void;
  skipTour: () => void;
  setAutoTourEnabled: (enabled: boolean) => void;
  resetTourProgress: () => void;
}

const TourContext = createContext<TourContextValue | undefined>(undefined);

function readCompletedTours(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY_COMPLETED);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function readAutoTourSetting(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(STORAGE_KEY_AUTO_TOUR) === 'true';
  } catch {
    return false;
  }
}

export const TourProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [isActive, setIsActive] = useState(false);
  const [tourMode, setTourMode] = useState<'full' | 'page'>('page');
  const [activeTourKey, setActiveTourKey] = useState<string>('/');
  const [steps, setSteps] = useState<TourStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedTours, setCompletedTours] = useState<Record<string, boolean>>(readCompletedTours);
  const [autoTourEnabled, setAutoTourEnabledState] = useState<boolean>(readAutoTourSetting);

  const persistCompleted = useCallback((nextMap: Record<string, boolean>) => {
    setCompletedTours(nextMap);
    try {
      localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(nextMap));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const markTourCompleted = useCallback(
    (key: string) => {
      setCompletedTours((prev) => {
        if (prev[key]) return prev;
        const nextMap = { ...prev, [key]: true };
        try {
          localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(nextMap));
        } catch {
          // Ignore storage quota errors
        }
        return nextMap;
      });
    },
    []
  );

  const setAutoTourEnabled = useCallback((enabled: boolean) => {
    setAutoTourEnabledState(enabled);
    try {
      localStorage.setItem(STORAGE_KEY_AUTO_TOUR, enabled ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const startFullTour = useCallback(() => {
    const firstStep = FULL_APP_TOUR[0];
    setTourMode('full');
    setActiveTourKey('__full__');
    setSteps(FULL_APP_TOUR);
    setCurrentStepIndex(0);
    setIsActive(true);

    if (firstStep && location.pathname !== firstStep.route) {
      navigate(firstStep.route);
    }
  }, [location.pathname, navigate]);

  const startPageTour = useCallback(
    (routeKey?: string) => {
      const resolvedKey = normalizeRouteKey(routeKey ?? location.pathname);
      const pageSteps = PAGE_TOURS[resolvedKey] || PAGE_TOURS['/'];
      setTourMode('page');
      setActiveTourKey(resolvedKey);
      setSteps(pageSteps);
      setCurrentStepIndex(0);
      setIsActive(true);

      if (location.pathname !== resolvedKey) {
        navigate(resolvedKey);
      }
    },
    [location.pathname, navigate]
  );

  const nextStep = useCallback(() => {
    if (!isActive || steps.length === 0) return;

    const nextIdx = currentStepIndex + 1;
    if (nextIdx >= steps.length) {
      markTourCompleted(activeTourKey);
      setIsActive(false);
      setCurrentStepIndex(0);
      return;
    }

    const upcoming = steps[nextIdx];
    setCurrentStepIndex(nextIdx);

    if (upcoming && location.pathname !== upcoming.route) {
      navigate(upcoming.route);
    }
  }, [isActive, steps, currentStepIndex, activeTourKey, markTourCompleted, location.pathname, navigate]);

  const skipTour = useCallback(() => {
    if (activeTourKey) {
      markTourCompleted(activeTourKey);
    }
    setIsActive(false);
    setCurrentStepIndex(0);
  }, [activeTourKey, markTourCompleted]);

  const resetTourProgress = useCallback(() => {
    persistCompleted({});
  }, [persistCompleted]);

  // Optional auto-tour mode: when user explicitly opts in, entering a new menu launches that menu's tour once
  useEffect(() => {
    if (!autoTourEnabled || isActive) return;
    if (location.pathname === '/login') return;

    const key = normalizeRouteKey(location.pathname);
    if (completedTours[key]) return;
    if (!PAGE_TOURS[key]) return;

    const timer = setTimeout(() => {
      startPageTour(key);
    }, 450);

    return () => clearTimeout(timer);
  }, [autoTourEnabled, isActive, location.pathname, completedTours, startPageTour]);

  const currentStep = isActive && steps[currentStepIndex] ? steps[currentStepIndex] : null;

  return (
    <TourContext.Provider
      value={{
        isActive,
        tourMode,
        steps,
        currentStepIndex,
        currentStep,
        completedTours,
        autoTourEnabled,
        startFullTour,
        startPageTour,
        nextStep,
        skipTour,
        setAutoTourEnabled,
        resetTourProgress,
      }}
    >
      {children}
    </TourContext.Provider>
  );
};

export function useTour(): TourContextValue {
  const ctx = useContext(TourContext);
  if (!ctx) {
    throw new Error('useTour harus digunakan di dalam TourProvider');
  }
  return ctx;
}
