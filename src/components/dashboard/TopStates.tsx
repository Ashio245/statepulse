import React from 'react';
import Link from 'next/link';
import { StateRecord } from '@/lib/types/state';
import ScoreBar from '@/components/ui/ScoreBar';
import Badge from '@/components/ui/Badge';
import { getScoreLabel } from '@/lib/utils/constants';
import styles from './TopStates.module.css';

interface TopStatesProps {
  states: StateRecord[];
  count?: number;
}

export default function TopStates({ states, count = 10 }: TopStatesProps) {
  const top = states.slice(0, count);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Top Markets</h3>
      <div className={styles.list}>
        {top.map((state) => (
          <Link
            key={state.abbreviation}
            href={`/states/${state.slug}`}
            className={styles.item}
          >
            <span className={styles.rank}>{state.rank}</span>
            <div className={styles.info}>
              <span className={styles.name}>{state.name}</span>
              <span className={styles.label}>{getScoreLabel(state.nearTermSellabilityScore)}</span>
            </div>
            <div className={styles.scoreWrap}>
              <ScoreBar score={state.nearTermSellabilityScore} showLabel height={5} />
            </div>
            {state.weatherRisk.status !== 'clear' && (
              <Badge
                label={state.weatherRisk.status === 'severe' ? '⚠' : '☁'}
                variant={state.weatherRisk.status === 'severe' ? 'severe' : state.weatherRisk.status === 'warning' ? 'risk' : 'caution'}
              />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
