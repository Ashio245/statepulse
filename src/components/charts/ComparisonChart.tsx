'use client';

import React from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip, Legend,
} from 'recharts';
import { StateRecord } from '@/lib/types/state';

interface ComparisonChartProps {
  states: StateRecord[];
}

const METRICS = [
  { key: 'population', label: 'Population', max: 40000000 },
  { key: 'medianHouseholdIncome', label: 'Income', max: 100000 },
  { key: 'gdpGrowthRate', label: 'GDP Growth', max: 5 },
  { key: 'tourismIndex', label: 'Tourism', max: 200 },
  { key: 'discretionarySpendIndex', label: 'Spending', max: 200 },
] as const;

const COLORS = [
  'hsl(192, 60%, 45%)',
  'hsl(340, 55%, 55%)',
  'hsl(45, 65%, 50%)',
  'hsl(158, 50%, 45%)',
  'hsl(260, 40%, 55%)',
];

export default function ComparisonChart({ states }: ComparisonChartProps) {
  const data = METRICS.map(({ key, label, max }) => {
    const point: Record<string, string | number> = { metric: label };
    states.forEach((s) => {
      const raw = s[key] as number;
      point[s.abbreviation] = Math.round((raw / max) * 100);
    });
    return point;
  });

  // Add unemployment (inverted) and weather
  data.push({
    metric: 'Low Unemp.',
    ...Object.fromEntries(states.map(s => [s.abbreviation, Math.round((1 - s.unemploymentRate / 6) * 100)])),
  });
  data.push({
    metric: 'Weather Safe',
    ...Object.fromEntries(states.map(s => [s.abbreviation, 100 - s.weatherRisk.weatherDisruptionScore])),
  });

  return (
    <div style={{ width: '100%', height: 350 }}>
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="70%">
          <PolarGrid stroke="var(--border-color)" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          {states.map((s, i) => (
            <Radar
              key={s.abbreviation}
              name={s.name}
              dataKey={s.abbreviation}
              stroke={COLORS[i % COLORS.length]}
              fill={COLORS[i % COLORS.length]}
              fillOpacity={0.12}
              strokeWidth={2}
            />
          ))}
          <Legend
            wrapperStyle={{ fontSize: '11px' }}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--surface-1)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              fontSize: '11px',
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
