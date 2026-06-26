'use client';

import React, { useMemo } from 'react';
import { useAppContext } from '@/lib/context/AppContext';
import { buildAllStateRecords } from '@/lib/data/assemble';
import StateTable from '@/components/table/StateTable';
import { downloadCSV } from '@/lib/utils/export';
import { PRESETS } from '@/lib/scoring/presets';
import styles from './page.module.css';

export default function StatesPage() {
  const { settings, setWeights, setActivePreset, toggleCompareState, setWeatherPenaltyEnabled } = useAppContext();

  const states = useMemo(
    () => buildAllStateRecords(settings.weights, settings.weatherPenaltyEnabled),
    [settings.weights, settings.weatherPenaltyEnabled]
  );

  // Apply filters
  const filtered = useMemo(() => {
    let result = states;
    const f = settings.filters;

    if (f.regions.length > 0) {
      result = result.filter(s => f.regions.includes(s.region));
    }
    if (f.populationMin != null) {
      result = result.filter(s => s.population >= f.populationMin!);
    }
    if (f.populationMax != null) {
      result = result.filter(s => s.population <= f.populationMax!);
    }
    if (f.scoreMin != null) {
      result = result.filter(s => s.nearTermSellabilityScore >= f.scoreMin!);
    }
    if (f.weatherSafeOnly) {
      result = result.filter(s => s.weatherRisk.status === 'clear');
    }
    return result;
  }, [states, settings.filters]);

  const handlePreset = (presetId: string) => {
    const preset = PRESETS.find(p => p.id === presetId);
    if (preset) {
      setWeights(preset.weights);
      setActivePreset(preset.id);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>State Rankings</h1>
          <p className={styles.subtitle}>
            {filtered.length} of {states.length} states · Sorted by near-term sellability score
          </p>
        </div>
        <div className={styles.controls}>
          <select
            className={styles.presetSelect}
            value={settings.activePreset || ''}
            onChange={(e) => handlePreset(e.target.value)}
            id="preset-selector"
          >
            <option value="">Custom weights</option>
            {PRESETS.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={settings.weatherPenaltyEnabled}
              onChange={(e) => setWeatherPenaltyEnabled(e.target.checked)}
            />
            <span>Weather penalty</span>
          </label>
          <button
            className={styles.exportBtn}
            onClick={() => downloadCSV(filtered)}
            id="export-csv"
          >
            Export CSV
          </button>
        </div>
      </div>

      <StateTable
        states={filtered}
        onToggleCompare={toggleCompareState}
        compareList={settings.compareStates}
      />

      {settings.compareStates.length > 0 && (
        <div className={styles.compareBar}>
          <span>{settings.compareStates.length} state{settings.compareStates.length > 1 ? 's' : ''} selected</span>
          <a href="/compare" className={styles.compareLink}>Compare →</a>
        </div>
      )}
    </div>
  );
}
