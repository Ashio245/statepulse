'use client';

/**
 * Global application state context.
 * Manages weights, filters, compare list, theme, and weather penalty toggle.
 */

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { AppSettings, ScoringWeights, FilterConfig } from '@/lib/types/state';
import { DEFAULT_WEIGHTS } from '@/lib/scoring/engine';

const DEFAULT_FILTERS: FilterConfig = {
  regions: [],
  populationMin: null,
  populationMax: null,
  incomeMin: null,
  incomeMax: null,
  unemploymentMin: null,
  unemploymentMax: null,
  gdpGrowthMin: null,
  gdpGrowthMax: null,
  scoreMin: null,
  weatherRiskStatus: [],
  weatherSafeOnly: false,
};

const DEFAULT_SETTINGS: AppSettings = {
  weights: DEFAULT_WEIGHTS,
  activePreset: null,
  weatherPenaltyEnabled: true,
  theme: 'light',
  filters: DEFAULT_FILTERS,
  compareStates: [],
};

interface AppContextType {
  settings: AppSettings;
  setWeights: (weights: ScoringWeights) => void;
  setActivePreset: (presetId: string | null) => void;
  setWeatherPenaltyEnabled: (enabled: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setFilters: (filters: FilterConfig) => void;
  toggleCompareState: (abbreviation: string) => void;
  clearCompareStates: () => void;
  isInCompare: (abbreviation: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  // Initialize theme from system preference
  useEffect(() => {
    const stored = localStorage.getItem('statepulse-theme') as 'light' | 'dark' | null;
    let theme: 'light' | 'dark' = 'light';
    if (stored) {
      theme = stored;
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      theme = prefersDark ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(prev => ({ ...prev, theme }));
  }, []);

  const setWeights = useCallback((weights: ScoringWeights) => {
    setSettings(prev => ({ ...prev, weights, activePreset: null }));
  }, []);

  const setActivePreset = useCallback((presetId: string | null) => {
    setSettings(prev => ({ ...prev, activePreset: presetId }));
  }, []);

  const setWeatherPenaltyEnabled = useCallback((enabled: boolean) => {
    setSettings(prev => ({ ...prev, weatherPenaltyEnabled: enabled }));
  }, []);

  const setTheme = useCallback((theme: 'light' | 'dark') => {
    setSettings(prev => ({ ...prev, theme }));
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('statepulse-theme', theme);
  }, []);

  const setFilters = useCallback((filters: FilterConfig) => {
    setSettings(prev => ({ ...prev, filters }));
  }, []);

  const toggleCompareState = useCallback((abbreviation: string) => {
    setSettings(prev => {
      const current = prev.compareStates;
      if (current.includes(abbreviation)) {
        return { ...prev, compareStates: current.filter(a => a !== abbreviation) };
      }
      if (current.length >= 5) return prev; // Max 5
      return { ...prev, compareStates: [...current, abbreviation] };
    });
  }, []);

  const clearCompareStates = useCallback(() => {
    setSettings(prev => ({ ...prev, compareStates: [] }));
  }, []);

  const isInCompare = useCallback((abbreviation: string) => {
    return settings.compareStates.includes(abbreviation);
  }, [settings.compareStates]);

  return (
    <AppContext.Provider
      value={{
        settings,
        setWeights,
        setActivePreset,
        setWeatherPenaltyEnabled,
        setTheme,
        setFilters,
        toggleCompareState,
        clearCompareStates,
        isInCompare,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
