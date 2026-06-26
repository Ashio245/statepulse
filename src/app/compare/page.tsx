'use client';

import React, { useMemo } from 'react';
import { useAppContext } from '@/lib/context/AppContext';
import { buildAllStateRecords } from '@/lib/data/assemble';
import Badge from '@/components/ui/Badge';
import ComparisonChart from '@/components/charts/ComparisonChart';
import RecommendationBlock from '@/components/dashboard/RecommendationBlock';
import { formatCurrency, formatPopulation, formatPercent, formatGDP } from '@/lib/utils/constants';
import styles from './page.module.css';

export default function ComparePage() {
  const { settings, toggleCompareState, clearCompareStates } = useAppContext();

  const allStates = useMemo(
    () => buildAllStateRecords(settings.weights, settings.weatherPenaltyEnabled),
    [settings.weights, settings.weatherPenaltyEnabled]
  );

  const selected = useMemo(
    () => settings.compareStates.map(abbr => allStates.find(s => s.abbreviation === abbr)).filter(Boolean) as typeof allStates,
    [settings.compareStates, allStates]
  );

  const available = allStates.filter(s => !settings.compareStates.includes(s.abbreviation));

  if (selected.length === 0) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Compare States</h1>
        <div className={styles.empty}>
          <p className={styles.emptyText}>Select states to compare from the rankings table or add them below.</p>
          <select
            className={styles.addSelect}
            onChange={(e) => { if (e.target.value) toggleCompareState(e.target.value); }}
            value=""
          >
            <option value="">+ Add a state...</option>
            {allStates.map(s => (
              <option key={s.abbreviation} value={s.abbreviation}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>
    );
  }

  const METRICS = [
    { label: 'Near-Term Score', key: 'nearTermSellabilityScore', format: (v: number) => v.toFixed(1), best: 'high' },
    { label: 'Long-Term Score', key: 'longTermMarketScore', format: (v: number) => v.toFixed(1), best: 'high' },
    { label: 'Population', key: 'population', format: formatPopulation, best: 'high' },
    { label: 'Median Income', key: 'medianHouseholdIncome', format: formatCurrency, best: 'high' },
    { label: 'Unemployment', key: 'unemploymentRate', format: (v: number) => formatPercent(v), best: 'low' },
    { label: 'GDP Growth', key: 'gdpGrowthRate', format: (v: number) => formatPercent(v), best: 'high' },
    { label: 'GDP', key: 'gdpBillions', format: formatGDP, best: 'high' },
    { label: 'Discretionary Spend', key: 'discretionarySpendIndex', format: (v: number) => v.toString(), best: 'high' },
    { label: 'Tourism Index', key: 'tourismIndex', format: (v: number) => v.toString(), best: 'high' },
    { label: 'Weather Disruption', key: 'weatherDisruption', format: (v: number) => v.toString(), best: 'low' },
  ] as const;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Compare States</h1>
          <p className={styles.subtitle}>{selected.length} states selected — side-by-side analysis</p>
        </div>
        <div className={styles.controls}>
          {settings.compareStates.length < 5 && (
            <select
              className={styles.addSelect}
              onChange={(e) => { if (e.target.value) toggleCompareState(e.target.value); }}
              value=""
            >
              <option value="">+ Add state</option>
              {available.map(s => (
                <option key={s.abbreviation} value={s.abbreviation}>{s.name}</option>
              ))}
            </select>
          )}
          <button className={styles.clearBtn} onClick={clearCompareStates}>Clear all</button>
        </div>
      </div>

      {/* Radar Chart */}
      <div className={styles.chartCard}>
        <ComparisonChart states={selected} />
      </div>

      {/* Comparison Table */}
      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.metricTh}>Metric</th>
              {selected.map(s => (
                <th key={s.abbreviation} className={styles.stateTh}>
                  <div className={styles.stateHeader}>
                    <span className={styles.stateAbbr}>{s.abbreviation}</span>
                    <span className={styles.stateNameCol}>{s.name}</span>
                    <button className={styles.removeBtn} onClick={() => toggleCompareState(s.abbreviation)}>×</button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {METRICS.map(({ label, key, format, best }) => {
              const values = selected.map(s => {
                if (key === 'weatherDisruption') return s.weatherRisk.weatherDisruptionScore;
                return s[key as keyof typeof s] as number;
              });
              const bestVal = best === 'high' ? Math.max(...values) : Math.min(...values);

              return (
                <tr key={key}>
                  <td className={styles.metricTd}>{label}</td>
                  {selected.map((s, i) => {
                    const val = values[i];
                    const isBest = val === bestVal && selected.length > 1;
                    return (
                      <td key={s.abbreviation} className={`${styles.valueTd} ${isBest ? styles.bestValue : ''}`}>
                        {format(val)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
            <tr>
              <td className={styles.metricTd}>Weather Status</td>
              {selected.map(s => (
                <td key={s.abbreviation} className={styles.valueTd}>
                  <Badge
                    label={s.weatherRisk.status.charAt(0).toUpperCase() + s.weatherRisk.status.slice(1)}
                    variant={s.weatherRisk.status === 'clear' ? 'positive' : s.weatherRisk.status === 'severe' ? 'severe' : s.weatherRisk.status === 'warning' ? 'risk' : 'caution'}
                  />
                </td>
              ))}
            </tr>
            <tr>
              <td className={styles.metricTd}>Rank</td>
              {selected.map(s => (
                <td key={s.abbreviation} className={styles.valueTd}>#{s.rank}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Recommendations */}
      <h2 className={styles.sectionTitle}>Recommendations</h2>
      <div className={styles.recGrid}>
        {selected.map(s => (
          <div key={s.abbreviation}>
            <h3 className={styles.recState}>{s.name}</h3>
            <RecommendationBlock state={s} />
          </div>
        ))}
      </div>
    </div>
  );
}
