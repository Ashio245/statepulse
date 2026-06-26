import React from 'react';
import { WeatherAlert } from '@/lib/types/state';
import Badge from '@/components/ui/Badge';
import { formatCategory } from '@/lib/weather/risk-engine';
import styles from './AlertCard.module.css';

interface AlertCardProps {
  alert: WeatherAlert;
}

export default function AlertCard({ alert }: AlertCardProps) {
  const severityVariant = () => {
    switch (alert.severity) {
      case 'Extreme': return 'severe' as const;
      case 'Severe': return 'risk' as const;
      case 'Moderate': return 'caution' as const;
      default: return 'muted' as const;
    }
  };

  const formatDate = (iso: string) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <Badge label={alert.severity} variant={severityVariant()} />
        <Badge label={formatCategory(alert.category)} variant="muted" />
      </div>
      <h4 className={styles.headline}>{alert.headline}</h4>
      <p className={styles.description}>{alert.description}</p>
      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <span className={styles.metaLabel}>Onset</span>
          {formatDate(alert.onset)}
        </span>
        <span className={styles.metaItem}>
          <span className={styles.metaLabel}>Expires</span>
          {formatDate(alert.expires)}
        </span>
        <span className={styles.metaItem}>
          <span className={styles.metaLabel}>Source</span>
          {alert.source}
        </span>
      </div>
    </div>
  );
}
