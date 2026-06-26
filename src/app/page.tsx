'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppContext } from '@/lib/context/AppContext';
import { buildAllStateRecords } from '@/lib/data/assemble';
import KPICard from '@/components/ui/KPICard';
import USMap from '@/components/map/USMap';
import TopStates from '@/components/dashboard/TopStates';
import WeatherWatchlist from '@/components/weather/WeatherWatchlist';
import { formatPopulation } from '@/lib/utils/constants';
import styles from './page.module.css';

export default function DashboardPage() {
  const router = useRouter();
  const { settings } = useAppContext();

  const states = buildAllStateRecords(
    settings.weights,
    settings.weatherPenaltyEnabled
  );

  const topState = states[0];
  const weatherDisrupted = states.filter(s => s.weatherRisk.status !== 'clear');
  const safestState = states.find(s => s.weatherRisk.status === 'clear');
  const totalPopCovered = states.slice(0, 10).reduce((sum, s) => sum + s.population, 0);

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.headline}>Best current markets for ticket sales</h1>
          <p className={styles.subtitle}>
            50 states ranked by composite Ticket Market Score — economic strength weighted
            against weather disruption risk.
          </p>
        </div>
        <div className={styles.actions}>
          <Link href="/compare" className={styles.cta} id="cta-compare">
            Compare States
          </Link>
          <Link href="/states" className={styles.ctaSecondary} id="cta-rankings">
            Full Rankings →
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <div className={styles.kpiRow}>
        <KPICard
          label="Strongest Market"
          value={topState?.name || '—'}
          subtitle={`Score: ${topState?.nearTermSellabilityScore.toFixed(1)}`}
          variant="accent"
          id="kpi-strongest"
        />
        <KPICard
          label="Safest Market"
          value={safestState?.name || '—'}
          subtitle="No active weather alerts"
          variant="positive"
          id="kpi-safest"
        />
        <KPICard
          label="Weather Disrupted"
          value={`${weatherDisrupted.length} states`}
          subtitle={weatherDisrupted.length > 0 ? 'Active alerts detected' : 'All clear'}
          variant={weatherDisrupted.length > 0 ? 'risk' : 'default'}
          id="kpi-disrupted"
        />
        <KPICard
          label="Top 10 Reach"
          value={formatPopulation(totalPopCovered)}
          subtitle="Combined population"
          id="kpi-reach"
        />
      </div>

      {/* Main Grid */}
      <div className={styles.grid}>
        <div className={styles.mapCol}>
          <USMap
            states={states}
            onStateClick={(slug) => router.push(`/states/${slug}`)}
          />
        </div>

        <div className={styles.sideCol}>
          <TopStates states={states} count={10} />
          <WeatherWatchlist states={states} />
        </div>
      </div>
    </div>
  );
}
