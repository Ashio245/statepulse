import React from 'react';
import styles from './KPICard.module.css';

interface KPICardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'accent' | 'positive' | 'caution' | 'risk';
  id?: string;
}

export default function KPICard({
  label,
  value,
  subtitle,
  trend,
  trendValue,
  variant = 'default',
  id,
}: KPICardProps) {
  return (
    <div className={`${styles.card} ${styles[variant]}`} id={id}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
      {(subtitle || trend) && (
        <div className={styles.footer}>
          {trend && trendValue && (
            <span className={`${styles.trend} ${styles[`trend-${trend}`]}`}>
              {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '–'} {trendValue}
            </span>
          )}
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </div>
      )}
    </div>
  );
}
