'use client';

import React, { useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useAppContext } from '@/lib/context/AppContext';
import { buildAllStateRecords } from '@/lib/data/assemble';
import { computeScore } from '@/lib/scoring/engine';
import { SEED_ECONOMIC_DATA } from '@/lib/data-sources/economics/seed-data';
import KPICard from '@/components/ui/KPICard';
import Badge from '@/components/ui/Badge';
import WeatherBanner from '@/components/weather/WeatherBanner';
import AlertCard from '@/components/weather/AlertCard';
import ScoreBreakdownChart from '@/components/charts/ScoreBreakdownChart';
import ScoreExplainer from '@/components/dashboard/ScoreExplainer';
import RecommendationBlock from '@/components/dashboard/RecommendationBlock';
import { formatCurrency, formatPopulation, formatPercent, formatGDP } from '@/lib/utils/constants';
import styles from './page.module.css';

export default function StateDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { settings } = useAppContext();

  const states = useMemo(
    () => buildAllStateRecords(settings.weights, settings.weatherPenaltyEnabled),
    [settings.weights, settings.weatherPenaltyEnabled]
  );

  const state = states.find(s => s.slug === slug);

  if (!state) {
    return (
      <div className={styles.notFound}>
        <h1>State not found</h1>
        <p>No data available for &quot;{slug}&quot;.</p>
        <Link href="/states">← Back to rankings</Link>
      </div>
    );
  }

  const econData = SEED_ECONOMIC_DATA.find(e => e.abbreviation === state.abbreviation)!;
  const breakdown = computeScore({
    economicData: econData,
    weatherRisk: state.weatherRisk,
    allEconomicData: SEED_ECONOMIC_DATA,
    weights: settings.weights,
    weatherPenaltyEnabled: settings.weatherPenaltyEnabled,
  });

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb}>
        <Link href="/states">Rankings</Link>
        <span className={styles.sep}>/</span>
        <span>{state.name}</span>
      </nav>

      {/* Weather Banner */}
      <WeatherBanner stateName={state.name} weather={state.weatherRisk} />

      {/* Header */}
      <div className={styles.stateHeader}>
        <div>
          <div className={styles.nameRow}>
            <h1 className={styles.stateName}>{state.name}</h1>
            <Badge label={state.abbreviation} variant="muted" size="md" />
            <Badge label={state.region} variant="accent" size="md" />
          </div>
          <p className={styles.meta}>
            Rank #{state.rank} of 50 · Capital: {state.capital} · Last updated: {new Date(state.lastEconomicUpdate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </p>
        </div>
        <div className={styles.scoreCards}>
          <div className={styles.scoreCard}>
            <span className={styles.scoreLabel}>Near-Term</span>
            <span className={styles.scoreVal}>{state.nearTermSellabilityScore.toFixed(1)}</span>
          </div>
          <div className={styles.scoreCard}>
            <span className={styles.scoreLabel}>Long-Term</span>
            <span className={styles.scoreVal}>{state.longTermMarketScore.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Economic Snapshot */}
      <h2 className={styles.sectionTitle}>Economic Snapshot</h2>
      <div className={styles.kpiGrid}>
        <KPICard label="Population" value={formatPopulation(state.population)} subtitle="Addressable market" />
        <KPICard label="Median Income" value={formatCurrency(state.medianHouseholdIncome)} subtitle="Household" />
        <KPICard label="Unemployment" value={formatPercent(state.unemploymentRate)} subtitle="Current rate" variant={state.unemploymentRate > 4 ? 'caution' : 'default'} />
        <KPICard label="GDP" value={formatGDP(state.gdpBillions)} subtitle={`Growth: ${formatPercent(state.gdpGrowthRate)}`} variant={state.gdpGrowthRate > 3 ? 'positive' : 'default'} />
        <KPICard label="Discretionary Spend" value={state.discretionarySpendIndex.toString()} subtitle="Index (100 = avg)" />
        <KPICard label="Tourism" value={state.tourismIndex.toString()} subtitle="Index (100 = avg)" />
      </div>

      {/* Score Breakdown */}
      <div className={styles.twoCol}>
        <div>
          <h2 className={styles.sectionTitle}>Score Breakdown</h2>
          <ScoreBreakdownChart breakdown={breakdown} />
        </div>
        <div>
          <ScoreExplainer breakdown={breakdown} stateName={state.name} />
        </div>
      </div>

      {/* Weather Alerts */}
      {state.weatherRisk.alerts.length > 0 && (
        <>
          <h2 className={styles.sectionTitle}>Active Weather Alerts</h2>
          <div className={styles.alertList}>
            {state.weatherRisk.alerts.map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </>
      )}

      {/* Recommendation */}
      <h2 className={styles.sectionTitle}>Market Recommendation</h2>
      <RecommendationBlock state={state} />
    </div>
  );
}
