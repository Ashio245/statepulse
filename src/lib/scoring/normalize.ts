/**
 * Scoring normalization engine.
 * Normalizes raw economic metrics to 0–100 scale using min-max normalization.
 * Documents whether higher or lower raw values are better for each metric.
 */

import { MetricDirection } from '@/lib/types/state';

export const METRIC_DIRECTIONS: MetricDirection[] = [
  {
    metric: 'population',
    higherIsBetter: true,
    label: 'Population',
    unit: 'people',
    description: 'Larger addressable market means more potential ticket buyers',
  },
  {
    metric: 'medianIncome',
    higherIsBetter: true,
    label: 'Median Household Income',
    unit: 'USD',
    description: 'Higher income correlates with greater willingness and ability to purchase tickets',
  },
  {
    metric: 'unemploymentRate',
    higherIsBetter: false,
    label: 'Unemployment Rate',
    unit: '%',
    description: 'Lower unemployment indicates a healthier consumer spending environment',
  },
  {
    metric: 'gdpGrowth',
    higherIsBetter: true,
    label: 'GDP Growth Rate',
    unit: '%',
    description: 'Faster economic growth signals expanding consumer confidence and spending power',
  },
  {
    metric: 'discretionarySpend',
    higherIsBetter: true,
    label: 'Discretionary Spending Index',
    unit: 'index',
    description: 'Higher discretionary spend indicates more budget available for entertainment and events',
  },
  {
    metric: 'tourismIndex',
    higherIsBetter: true,
    label: 'Tourism Volume Index',
    unit: 'index',
    description: 'States with higher tourism attract out-of-state visitors who also attend events',
  },
];

/**
 * Min-max normalize a value to 0–100.
 * If higherIsBetter is false, the scale is inverted.
 */
export function normalize(
  value: number,
  min: number,
  max: number,
  higherIsBetter: boolean
): number {
  if (max === min) return 50;
  const raw = ((value - min) / (max - min)) * 100;
  const clamped = Math.max(0, Math.min(100, raw));
  return higherIsBetter ? clamped : 100 - clamped;
}

/**
 * Compute min and max for each metric across all states.
 */
export function computeRanges(
  data: Array<{
    population: number;
    medianHouseholdIncome: number;
    unemploymentRate: number;
    gdpGrowthRate: number;
    discretionarySpendIndex: number;
    tourismIndex: number;
  }>
): Record<string, { min: number; max: number }> {
  const metrics = [
    'population',
    'medianHouseholdIncome',
    'unemploymentRate',
    'gdpGrowthRate',
    'discretionarySpendIndex',
    'tourismIndex',
  ] as const;

  const ranges: Record<string, { min: number; max: number }> = {};

  for (const metric of metrics) {
    const values = data.map((d) => d[metric]);
    ranges[metric] = {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  }

  return ranges;
}
