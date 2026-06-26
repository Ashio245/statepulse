'use client';

import React, { useState, useMemo } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { scaleLinear } from 'd3-scale';
import { StateRecord } from '@/lib/types/state';
import styles from './USMap.module.css';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// FIPS to abbreviation lookup
const FIPS_TO_ABBR: Record<string, string> = {
  '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA',
  '08': 'CO', '09': 'CT', '10': 'DE', '12': 'FL', '13': 'GA',
  '15': 'HI', '16': 'ID', '17': 'IL', '18': 'IN', '19': 'IA',
  '20': 'KS', '21': 'KY', '22': 'LA', '23': 'ME', '24': 'MD',
  '25': 'MA', '26': 'MI', '27': 'MN', '28': 'MS', '29': 'MO',
  '30': 'MT', '31': 'NE', '32': 'NV', '33': 'NH', '34': 'NJ',
  '35': 'NM', '36': 'NY', '37': 'NC', '38': 'ND', '39': 'OH',
  '40': 'OK', '41': 'OR', '42': 'PA', '44': 'RI', '45': 'SC',
  '46': 'SD', '47': 'TN', '48': 'TX', '49': 'UT', '50': 'VT',
  '51': 'VA', '53': 'WA', '54': 'WV', '55': 'WI', '56': 'WY',
};

interface USMapProps {
  states: StateRecord[];
  mode?: 'score' | 'weather';
  onStateClick?: (slug: string) => void;
}

export default function USMap({ states, mode = 'score', onStateClick }: USMapProps) {
  const [tooltip, setTooltip] = useState<{ name: string; score: number; x: number; y: number } | null>(null);

  const stateMap = useMemo(() => {
    const map = new Map<string, StateRecord>();
    states.forEach(s => map.set(s.abbreviation, s));
    return map;
  }, [states]);

  const colorScale = useMemo(() => {
    return scaleLinear<string>()
      .domain([0, 30, 50, 70, 100])
      .range(['hsl(0, 55%, 50%)', 'hsl(20, 60%, 55%)', 'hsl(45, 65%, 55%)', 'hsl(175, 45%, 48%)', 'hsl(168, 55%, 38%)']);
  }, []);

  const weatherColorScale = useMemo(() => {
    return (status: string) => {
      switch (status) {
        case 'severe': return 'hsl(0, 65%, 48%)';
        case 'warning': return 'hsl(25, 75%, 50%)';
        case 'watch': return 'hsl(45, 70%, 50%)';
        default: return 'hsl(168, 40%, 45%)';
      }
    };
  }, []);

  const getFill = (geoId: string) => {
    const abbr = FIPS_TO_ABBR[geoId];
    const state = abbr ? stateMap.get(abbr) : undefined;
    if (!state) return 'var(--surface-3)';

    if (mode === 'weather') {
      return weatherColorScale(state.weatherRisk.status);
    }
    return colorScale(state.nearTermSellabilityScore);
  };

  return (
    <div className={styles.container}>
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{ scale: 1000 }}
        className={styles.map}
        width={975}
        height={610}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const geoId = geo.id;
              const abbr = FIPS_TO_ABBR[geoId];
              const state = abbr ? stateMap.get(abbr) : undefined;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={getFill(geoId)}
                  stroke="var(--surface-1)"
                  strokeWidth={0.75}
                  style={{
                    default: { outline: 'none', cursor: state ? 'pointer' : 'default' },
                    hover: {
                      outline: 'none',
                      fill: state ? 'var(--accent)' : 'var(--surface-3)',
                      strokeWidth: 1.5,
                    },
                    pressed: { outline: 'none' },
                  }}
                  onMouseEnter={(evt) => {
                    if (state) {
                      const rect = (evt.target as SVGElement).closest('svg')?.getBoundingClientRect();
                      setTooltip({
                        name: state.name,
                        score: mode === 'weather' ? state.weatherRisk.weatherDisruptionScore : state.nearTermSellabilityScore,
                        x: evt.clientX - (rect?.left || 0),
                        y: evt.clientY - (rect?.top || 0),
                      });
                    }
                  }}
                  onMouseLeave={() => setTooltip(null)}
                  onClick={() => {
                    if (state && onStateClick) onStateClick(state.slug);
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {tooltip && (
        <div
          className={styles.tooltip}
          style={{ left: tooltip.x + 12, top: tooltip.y - 8 }}
        >
          <div className={styles.tooltipName}>{tooltip.name}</div>
          <div className={styles.tooltipScore}>
            {mode === 'weather' ? 'Disruption' : 'Score'}: {tooltip.score.toFixed(1)}
          </div>
        </div>
      )}

      <div className={styles.legend}>
        {mode === 'score' ? (
          <>
            <span className={styles.legendLabel}>Weak</span>
            <div className={styles.legendGradient} />
            <span className={styles.legendLabel}>Strong</span>
          </>
        ) : (
          <div className={styles.legendItems}>
            <span className={styles.legendDot} style={{ background: 'hsl(168, 40%, 45%)' }} /> Clear
            <span className={styles.legendDot} style={{ background: 'hsl(45, 70%, 50%)' }} /> Watch
            <span className={styles.legendDot} style={{ background: 'hsl(25, 75%, 50%)' }} /> Warning
            <span className={styles.legendDot} style={{ background: 'hsl(0, 65%, 48%)' }} /> Severe
          </div>
        )}
      </div>
    </div>
  );
}
