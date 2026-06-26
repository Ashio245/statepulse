'use client';

import React from 'react';
import { ScoreBreakdown } from '@/lib/types/state';
import styles from './ScoreExplainer.module.css';

interface ScoreExplainerProps {
  breakdown: ScoreBreakdown;
  stateName: string;
}

export default function ScoreExplainer({ breakdown, stateName }: ScoreExplainerProps) {
  const { components, longTermScore, nearTermScore, weatherPenaltyApplied, weatherPenaltyEnabled } = breakdown;

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Why this score? — {stateName}</h3>
      <p className={styles.subtitle}>
        Score driven by income, market size, labor stability, and current weather conditions.
      </p>

      <div className={styles.scores}>
        <div className={styles.scoreBox}>
          <span className={styles.scoreLabel}>Long-Term</span>
          <span className={styles.scoreValue}>{longTermScore.toFixed(1)}</span>
        </div>
        <div className={styles.scoreBox}>
          <span className={styles.scoreLabel}>Near-Term</span>
          <span className={styles.scoreValue}>{nearTermScore.toFixed(1)}</span>
        </div>
        {weatherPenaltyEnabled && weatherPenaltyApplied > 0 && (
          <div className={`${styles.scoreBox} ${styles.penaltyBox}`}>
            <span className={styles.scoreLabel}>Weather Penalty</span>
            <span className={styles.penaltyValue}>-{weatherPenaltyApplied.toFixed(1)}</span>
          </div>
        )}
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Factor</th>
            <th className={styles.th}>Raw Value</th>
            <th className={styles.th}>Normalized</th>
            <th className={styles.th}>Weight</th>
            <th className={styles.th}>Contribution</th>
            <th className={styles.th}>Direction</th>
          </tr>
        </thead>
        <tbody>
          {components.map((c) => (
            <tr key={c.metric} className={styles.row}>
              <td className={styles.tdLabel}>{c.label}</td>
              <td className={styles.tdNum}>{formatRawValue(c.metric, c.rawValue)}</td>
              <td className={styles.tdNum}>{c.normalizedValue.toFixed(1)}</td>
              <td className={styles.tdNum}>{(c.weight * 100).toFixed(0)}%</td>
              <td className={styles.tdNum}>
                <span className={styles.contribution}>{c.contribution.toFixed(1)}</span>
              </td>
              <td className={styles.tdDir}>
                <span className={c.higherIsBetter ? styles.dirUp : styles.dirDown}>
                  {c.higherIsBetter ? '↑ Higher is better' : '↓ Lower is better'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatRawValue(metric: string, value: number): string {
  switch (metric) {
    case 'population':
      return value >= 1_000_000 ? `${(value / 1_000_000).toFixed(1)}M` : `${(value / 1_000).toFixed(0)}K`;
    case 'medianIncome':
      return `$${(value / 1000).toFixed(1)}K`;
    case 'unemploymentRate':
    case 'gdpGrowth':
      return `${value.toFixed(1)}%`;
    default:
      return value.toFixed(0);
  }
}
