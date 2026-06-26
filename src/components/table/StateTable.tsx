'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { StateRecord } from '@/lib/types/state';
import Badge from '@/components/ui/Badge';
import ScoreBar from '@/components/ui/ScoreBar';
import { formatCurrency, formatPopulation, formatPercent } from '@/lib/utils/constants';
import styles from './StateTable.module.css';

type SortKey = 'rank' | 'name' | 'nearTermSellabilityScore' | 'longTermMarketScore' | 'population' | 'medianHouseholdIncome' | 'unemploymentRate' | 'gdpGrowthRate' | 'weatherRisk';

interface StateTableProps {
  states: StateRecord[];
  onToggleCompare?: (abbreviation: string) => void;
  compareList?: string[];
}

export default function StateTable({ states, onToggleCompare, compareList = [] }: StateTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('rank');
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = useMemo(() => {
    const copy = [...states];
    copy.sort((a, b) => {
      let va: number | string, vb: number | string;
      switch (sortKey) {
        case 'name': va = a.name; vb = b.name; break;
        case 'weatherRisk': va = a.weatherRisk.weatherDisruptionScore; vb = b.weatherRisk.weatherDisruptionScore; break;
        default: va = a[sortKey] as number; vb = b[sortKey] as number;
      }
      if (typeof va === 'string') return sortAsc ? va.localeCompare(vb as string) : (vb as string).localeCompare(va);
      return sortAsc ? (va as number) - (vb as number) : (vb as number) - (va as number);
    });
    return copy;
  }, [states, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'rank' || key === 'name');
    }
  };

  const weatherBadge = (status: string) => {
    switch (status) {
      case 'severe': return <Badge label="Severe" variant="severe" />;
      case 'warning': return <Badge label="Warning" variant="risk" />;
      case 'watch': return <Badge label="Watch" variant="caution" />;
      default: return <Badge label="Clear" variant="positive" />;
    }
  };

  return (
    <div className={styles.wrapper} id="state-rankings-table">
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {onToggleCompare && <th className={styles.thCheck}></th>}
              <SortHeader label="#" colKey="rank" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="State" colKey="name" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="Near-Term Score" colKey="nearTermSellabilityScore" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="Long-Term Score" colKey="longTermMarketScore" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="Population" colKey="population" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="Median Income" colKey="medianHouseholdIncome" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="Unemployment" colKey="unemploymentRate" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="GDP Growth" colKey="gdpGrowthRate" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
              <SortHeader label="Weather" colKey="weatherRisk" sortKey={sortKey} sortAsc={sortAsc} onSort={handleSort} />
            </tr>
          </thead>
          <tbody>
            {sorted.map((state) => (
              <tr key={state.abbreviation} className={styles.row}>
                {onToggleCompare && (
                  <td className={styles.tdCheck}>
                    <input
                      type="checkbox"
                      checked={compareList.includes(state.abbreviation)}
                      onChange={() => onToggleCompare(state.abbreviation)}
                      className={styles.checkbox}
                      aria-label={`Compare ${state.name}`}
                    />
                  </td>
                )}
                <td className={styles.tdRank}>{state.rank}</td>
                <td className={styles.tdName}>
                  <Link href={`/states/${state.slug}`} className={styles.stateLink}>
                    <span className={styles.abbr}>{state.abbreviation}</span>
                    <span>{state.name}</span>
                  </Link>
                </td>
                <td className={styles.tdScore}>
                  <ScoreBar score={state.nearTermSellabilityScore} showLabel />
                </td>
                <td className={styles.tdScore}>
                  <ScoreBar score={state.longTermMarketScore} showLabel />
                </td>
                <td className={styles.tdNum}>{formatPopulation(state.population)}</td>
                <td className={styles.tdNum}>{formatCurrency(state.medianHouseholdIncome)}</td>
                <td className={styles.tdNum}>{formatPercent(state.unemploymentRate)}</td>
                <td className={styles.tdNum}>{formatPercent(state.gdpGrowthRate)}</td>
                <td className={styles.tdWeather}>{weatherBadge(state.weatherRisk.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface SortHeaderProps {
  label: string;
  colKey: SortKey;
  sortKey: SortKey;
  sortAsc: boolean;
  onSort: (key: SortKey) => void;
}

function SortHeader({ label, colKey, sortKey, sortAsc, onSort }: SortHeaderProps) {
  return (
    <th className={styles.th} onClick={() => onSort(colKey)}>
      <span className={styles.thContent}>
        {label}
        {sortKey === colKey && (
          <span className={styles.sortIcon}>{sortAsc ? '↑' : '↓'}</span>
        )}
      </span>
    </th>
  );
}

