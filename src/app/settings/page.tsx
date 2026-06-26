'use client';

import React from 'react';
import { useAppContext } from '@/lib/context/AppContext';
import { PRESETS } from '@/lib/scoring/presets';
import { DEFAULT_WEIGHTS } from '@/lib/scoring/engine';
import { ScoringWeights } from '@/lib/types/state';
import styles from './page.module.css';

const WEIGHT_LABELS: { key: keyof ScoringWeights; label: string }[] = [
  { key: 'population', label: 'Population / Market Size' },
  { key: 'medianIncome', label: 'Median Household Income' },
  { key: 'unemploymentRate', label: 'Unemployment Rate' },
  { key: 'gdpGrowth', label: 'GDP Growth Rate' },
  { key: 'discretionarySpend', label: 'Discretionary Spending' },
  { key: 'tourismIndex', label: 'Tourism Volume' },
  { key: 'weatherPenalty', label: 'Weather Disruption Penalty' },
];

export default function SettingsPage() {
  const {
    settings,
    setWeights,
    setActivePreset,
    setWeatherPenaltyEnabled,
    setTheme,
  } = useAppContext();

  const updateWeight = (key: keyof ScoringWeights, value: number) => {
    setWeights({ ...settings.weights, [key]: value });
  };

  const applyPreset = (presetId: string) => {
    const preset = PRESETS.find(p => p.id === presetId);
    if (preset) {
      setWeights(preset.weights);
      setActivePreset(preset.id);
      if (preset.filterWeatherSafe) {
        setWeatherPenaltyEnabled(true);
      }
    }
  };

  const resetWeights = () => {
    setWeights(DEFAULT_WEIGHTS);
    setActivePreset(null);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Settings</h1>
      <p className={styles.subtitle}>Adjust scoring weights, presets, and interface preferences.</p>

      {/* Theme */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Appearance</h2>
        <div className={styles.optionRow}>
          <label className={styles.label}>Theme</label>
          <div className={styles.themeButtons}>
            <button
              className={`${styles.themeBtn} ${settings.theme === 'light' ? styles.active : ''}`}
              onClick={() => setTheme('light')}
            >
              Light
            </button>
            <button
              className={`${styles.themeBtn} ${settings.theme === 'dark' ? styles.active : ''}`}
              onClick={() => setTheme('dark')}
            >
              Dark
            </button>
          </div>
        </div>
      </section>

      {/* Weather Penalty */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Weather Penalty</h2>
        <div className={styles.optionRow}>
          <div>
            <label className={styles.label}>Penalize weather risk in score</label>
            <p className={styles.hint}>When enabled, states with active severe weather alerts receive a lower near-term sellability score.</p>
          </div>
          <label className={styles.switch}>
            <input
              type="checkbox"
              checked={settings.weatherPenaltyEnabled}
              onChange={(e) => setWeatherPenaltyEnabled(e.target.checked)}
            />
            <span className={styles.slider}></span>
          </label>
        </div>
      </section>

      {/* Presets */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Scoring Presets</h2>
        <div className={styles.presetGrid}>
          {PRESETS.map(preset => (
            <button
              key={preset.id}
              className={`${styles.presetCard} ${settings.activePreset === preset.id ? styles.presetActive : ''}`}
              onClick={() => applyPreset(preset.id)}
            >
              <h3 className={styles.presetName}>{preset.name}</h3>
              <p className={styles.presetDesc}>{preset.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Weight Sliders */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Metric Weights</h2>
          <button className={styles.resetBtn} onClick={resetWeights}>Reset to defaults</button>
        </div>
        <div className={styles.sliders}>
          {WEIGHT_LABELS.map(({ key, label }) => (
            <div key={key} className={styles.sliderRow}>
              <label className={styles.sliderLabel}>{label}</label>
              <input
                type="range"
                min="0"
                max="0.5"
                step="0.01"
                value={settings.weights[key]}
                onChange={(e) => updateWeight(key, parseFloat(e.target.value))}
                className={styles.rangeInput}
              />
              <span className={styles.sliderValue}>
                {(settings.weights[key] * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Data Refresh */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data Refresh</h2>
        <div className={styles.refreshInfo}>
          <div className={styles.refreshRow}>
            <span className={styles.label}>Economic data</span>
            <span className={styles.refreshStatus}>Seed data — last updated Dec 2025</span>
          </div>
          <div className={styles.refreshRow}>
            <span className={styles.label}>Weather alerts</span>
            <span className={styles.refreshStatus}>Seed data — live NWS adapter available</span>
          </div>
          <p className={styles.hint}>
            Live data refresh will be activated when economic API adapters (BLS, BEA, Census) are configured.
            Weather data can be switched to live by enabling the NWS adapter.
          </p>
        </div>
      </section>
    </div>
  );
}
