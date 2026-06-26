import React from 'react';
import Link from 'next/link';
import { StateRecord } from '@/lib/types/state';
import Badge from '@/components/ui/Badge';
import styles from './WeatherWatchlist.module.css';

interface WeatherWatchlistProps {
  states: StateRecord[];
}

export default function WeatherWatchlist({ states }: WeatherWatchlistProps) {
  const affected = states
    .filter(s => s.weatherRisk.status !== 'clear')
    .sort((a, b) => b.weatherRisk.weatherDisruptionScore - a.weatherRisk.weatherDisruptionScore);

  if (affected.length === 0) {
    return (
      <div className={styles.container}>
        <h3 className={styles.title}>Weather Watchlist</h3>
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>✓</span>
          <p className={styles.emptyText}>No major active alerts across tracked states</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>
        Weather Watchlist
        <Badge label={`${affected.length} active`} variant="caution" />
      </h3>
      <div className={styles.list}>
        {affected.map(state => {
          const variant = state.weatherRisk.status === 'severe' ? 'severe'
            : state.weatherRisk.status === 'warning' ? 'risk'
            : 'caution';
          return (
            <Link
              key={state.abbreviation}
              href={`/states/${state.slug}`}
              className={styles.item}
            >
              <div className={styles.itemLeft}>
                <span className={styles.abbr}>{state.abbreviation}</span>
                <div>
                  <span className={styles.stateName}>{state.name}</span>
                  <span className={styles.alertType}>
                    {state.weatherRisk.highestSeverityAlert?.replace(/_/g, ' ') || 'Weather alert'}
                  </span>
                </div>
              </div>
              <Badge
                label={state.weatherRisk.status.charAt(0).toUpperCase() + state.weatherRisk.status.slice(1)}
                variant={variant}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
