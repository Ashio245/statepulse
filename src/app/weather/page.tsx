'use client';

import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/context/AppContext';
import { buildAllStateRecords } from '@/lib/data/assemble';
import KPICard from '@/components/ui/KPICard';
import USMap from '@/components/map/USMap';
import Badge from '@/components/ui/Badge';
import AlertCard from '@/components/weather/AlertCard';
import styles from './page.module.css';

export default function WeatherPage() {
  const router = useRouter();
  const { settings } = useAppContext();

  const states = useMemo(
    () => buildAllStateRecords(settings.weights, settings.weatherPenaltyEnabled),
    [settings.weights, settings.weatherPenaltyEnabled]
  );

  const affected = states.filter(s => s.weatherRisk.status !== 'clear');
  const severe = affected.filter(s => s.weatherRisk.status === 'severe');
  const warning = affected.filter(s => s.weatherRisk.status === 'warning');
  const watch = affected.filter(s => s.weatherRisk.status === 'watch');
  const totalAlerts = affected.reduce((sum, s) => sum + s.weatherRisk.activeAlertCount, 0);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>National Weather Risk</h1>
      <p className={styles.subtitle}>
        Active severe weather alerts affecting ticket market conditions across the United States.
      </p>

      <div className={styles.kpiRow}>
        <KPICard
          label="States Affected"
          value={affected.length}
          subtitle={`of 50 states`}
          variant={affected.length > 0 ? 'caution' : 'positive'}
        />
        <KPICard
          label="Active Alerts"
          value={totalAlerts}
          subtitle="Across all states"
          variant={totalAlerts > 5 ? 'risk' : 'default'}
        />
        <KPICard
          label="Severe Disruption"
          value={severe.length}
          subtitle="States at highest risk"
          variant={severe.length > 0 ? 'risk' : 'positive'}
        />
        <KPICard
          label="Clear States"
          value={50 - affected.length}
          subtitle="No active alerts"
          variant="positive"
        />
      </div>

      <div className={styles.grid}>
        <div className={styles.mapCol}>
          <h2 className={styles.sectionTitle}>Weather Disruption Map</h2>
          <USMap
            states={states}
            mode="weather"
            onStateClick={(slug) => router.push(`/states/${slug}`)}
          />
        </div>

        <div className={styles.sideCol}>
          <h2 className={styles.sectionTitle}>Affected States</h2>
          {affected.length === 0 ? (
            <div className={styles.clearState}>
              <span className={styles.clearIcon}>✓</span>
              <p>No active weather disruptions nationwide. All markets are currently operational.</p>
            </div>
          ) : (
            <div className={styles.stateList}>
              {[...severe, ...warning, ...watch].map(state => (
                <div key={state.abbreviation} className={styles.stateItem} onClick={() => router.push(`/states/${state.slug}`)}>
                  <div className={styles.stateInfo}>
                    <span className={styles.abbr}>{state.abbreviation}</span>
                    <div>
                      <span className={styles.stateName}>{state.name}</span>
                      <span className={styles.alertSummary}>
                        {state.weatherRisk.activeAlertCount} alert{state.weatherRisk.activeAlertCount > 1 ? 's' : ''} · Score impact: -{state.weatherRisk.weatherDisruptionScore}
                      </span>
                    </div>
                  </div>
                  <Badge
                    label={state.weatherRisk.status}
                    variant={state.weatherRisk.status === 'severe' ? 'severe' : state.weatherRisk.status === 'warning' ? 'risk' : 'caution'}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* All active alerts */}
      {affected.length > 0 && (
        <>
          <h2 className={styles.sectionTitle}>All Active Alerts</h2>
          <div className={styles.alertGrid}>
            {affected.flatMap(state =>
              state.weatherRisk.alerts.map(alert => (
                <div key={alert.id}>
                  <div className={styles.alertStateName}>{state.name}</div>
                  <AlertCard alert={alert} />
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
