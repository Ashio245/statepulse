import React from 'react';
import styles from './ScoreBar.module.css';

interface ScoreBarProps {
  score: number;
  max?: number;
  height?: number;
  showLabel?: boolean;
}

export default function ScoreBar({ score, max = 100, height = 6, showLabel = false }: ScoreBarProps) {
  const pct = Math.min(100, Math.max(0, (score / max) * 100));
  const hue = Math.round((pct / 100) * 120 + 10); // 10 (red) to 130 (teal-green)

  return (
    <div className={styles.wrapper}>
      <div className={styles.track} style={{ height: `${height}px` }}>
        <div
          className={styles.fill}
          style={{
            width: `${pct}%`,
            background: `hsl(${hue}, 55%, 45%)`,
          }}
        />
      </div>
      {showLabel && <span className={styles.label}>{score.toFixed(1)}</span>}
    </div>
  );
}
