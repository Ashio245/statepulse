'use client';

import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { ScoreBreakdown } from '@/lib/types/state';

interface ScoreBreakdownChartProps {
  breakdown: ScoreBreakdown;
}

export default function ScoreBreakdownChart({ breakdown }: ScoreBreakdownChartProps) {
  const data = breakdown.components.map((c) => ({
    name: c.label.split(' ').slice(0, 2).join(' '),
    contribution: Math.round(c.contribution * 10) / 10,
    normalized: c.normalizedValue,
  }));

  const colors = [
    'hsl(192, 60%, 40%)',
    'hsl(175, 50%, 42%)',
    'hsl(158, 45%, 42%)',
    'hsl(45, 60%, 50%)',
    'hsl(210, 40%, 50%)',
    'hsl(260, 35%, 50%)',
  ];

  return (
    <div style={{ width: '100%', height: 220 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 20, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color-subtle)" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 'auto']}
            tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={100}
            tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--surface-1)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              fontSize: '12px',
              boxShadow: 'var(--shadow-md)',
            }}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={((value: any) => [`${Number(value).toFixed(1)} pts`, 'Contribution']) as any}
          />
          <Bar dataKey="contribution" radius={[0, 3, 3, 0]} maxBarSize={20}>
            {data.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
