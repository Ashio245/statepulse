import React from 'react';
import { WeatherRiskSummary } from '@/lib/types/state';
import Badge from '@/components/ui/Badge';
import styles from './WeatherBanner.module.css';

interface WeatherBannerProps {
  stateName: string;
  weather: WeatherRiskSummary;
}

export default function WeatherBanner({ stateName, weather }: WeatherBannerProps) {
  if (weather.status === 'clear') return null;

  const variant = weather.status === 'severe' ? 'severe'
    : weather.status === 'warning' ? 'warning'
    : 'watch';

  return (
    <div className={`${styles.banner} ${styles[variant]}`} id="weather-banner">
      <div className={styles.icon}>
        {weather.status === 'severe' ? '⚠' : weather.status === 'warning' ? '⚡' : '☁'}
      </div>
      <div className={styles.content}>
        <div className={styles.title}>
          Weather disruption in effect — {stateName}
          <Badge
            label={weather.status.charAt(0).toUpperCase() + weather.status.slice(1)}
            variant={weather.status === 'severe' ? 'severe' : weather.status === 'warning' ? 'risk' : 'caution'}
            size="md"
          />
        </div>
        <p className={styles.recommendation}>{weather.recommendation}</p>
        <div className={styles.meta}>
          {weather.activeAlertCount} active alert{weather.activeAlertCount !== 1 ? 's' : ''} ·
          Disruption score: {weather.weatherDisruptionScore}/100 ·
          Last checked: {new Date(weather.lastChecked).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
