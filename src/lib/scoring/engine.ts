/**
 * Ticket Market Score Engine
 * 
 * Computes both long-term market score (economic factors only) and
 * near-term sellability score (economic + weather penalty).
 * 
 * Returns a full breakdown: raw value, normalized, weight, contribution.
 */

import { ScoringWeights, ScoreBreakdown, ScoreComponent, WeatherRiskSummary } from '@/lib/types/state';
import { normalize, computeRanges, METRIC_DIRECTIONS } from './normalize';
import { RawEconomicData } from '@/lib/data-sources/economics/seed-data';

export const DEFAULT_WEIGHTS: ScoringWeights = {
  population: 0.20,
  medianIncome: 0.20,
  unemploymentRate: 0.15,
  gdpGrowth: 0.15,
  discretionarySpend: 0.15,
  tourismIndex: 0.10,
  weatherPenalty: 0.05,
};

interface ScoreInput {
  economicData: RawEconomicData;
  weatherRisk: WeatherRiskSummary;
  allEconomicData: RawEconomicData[];
  weights: ScoringWeights;
  weatherPenaltyEnabled: boolean;
}

export function computeScore(input: ScoreInput): ScoreBreakdown {
  const { economicData, weatherRisk, allEconomicData, weights, weatherPenaltyEnabled } = input;

  const ranges = computeRanges(allEconomicData);

  const metricMap: Array<{
    key: keyof ScoringWeights;
    metricKey: string;
    rawValue: number;
    rangeKey: string;
    higherIsBetter: boolean;
    label: string;
  }> = [
    { key: 'population', metricKey: 'population', rawValue: economicData.population, rangeKey: 'population', higherIsBetter: true, label: 'Population' },
    { key: 'medianIncome', metricKey: 'medianIncome', rawValue: economicData.medianHouseholdIncome, rangeKey: 'medianHouseholdIncome', higherIsBetter: true, label: 'Median Household Income' },
    { key: 'unemploymentRate', metricKey: 'unemploymentRate', rawValue: economicData.unemploymentRate, rangeKey: 'unemploymentRate', higherIsBetter: false, label: 'Unemployment Rate' },
    { key: 'gdpGrowth', metricKey: 'gdpGrowth', rawValue: economicData.gdpGrowthRate, rangeKey: 'gdpGrowthRate', higherIsBetter: true, label: 'GDP Growth Rate' },
    { key: 'discretionarySpend', metricKey: 'discretionarySpend', rawValue: economicData.discretionarySpendIndex, rangeKey: 'discretionarySpendIndex', higherIsBetter: true, label: 'Discretionary Spending' },
    { key: 'tourismIndex', metricKey: 'tourismIndex', rawValue: economicData.tourismIndex, rangeKey: 'tourismIndex', higherIsBetter: true, label: 'Tourism Volume' },
  ];

  // Normalize weights to sum to 1 (excluding weather penalty for long-term score)
  const economicWeightSum = metricMap.reduce((sum, m) => sum + (weights[m.key] || 0), 0);

  const components: ScoreComponent[] = metricMap.map((m) => {
    const range = ranges[m.rangeKey];
    const normalizedValue = normalize(m.rawValue, range.min, range.max, m.higherIsBetter);
    const weight = (weights[m.key] || 0) / (economicWeightSum || 1);
    const contribution = normalizedValue * weight;

    return {
      metric: m.metricKey,
      label: m.label,
      rawValue: m.rawValue,
      normalizedValue: Math.round(normalizedValue * 10) / 10,
      weight: Math.round(weight * 1000) / 1000,
      contribution: Math.round(contribution * 10) / 10,
      higherIsBetter: m.higherIsBetter,
    };
  });

  const longTermScore = Math.round(
    components.reduce((sum, c) => sum + c.contribution, 0) * 10
  ) / 10;

  // Near-term: apply weather penalty
  let weatherPenaltyApplied = 0;
  if (weatherPenaltyEnabled && weatherRisk.weatherDisruptionScore > 0) {
    const penaltyWeight = weights.weatherPenalty || 0.05;
    weatherPenaltyApplied = Math.round(
      weatherRisk.weatherDisruptionScore * penaltyWeight * 100
    ) / 100;
  }

  const nearTermScore = Math.max(0, Math.round((longTermScore - weatherPenaltyApplied) * 10) / 10);

  return {
    longTermScore: Math.min(100, Math.max(0, longTermScore)),
    nearTermScore: Math.min(100, Math.max(0, nearTermScore)),
    components,
    weatherPenaltyApplied,
    weatherPenaltyEnabled,
  };
}

/**
 * Get the metric direction info for a given metric key.
 */
export function getMetricDirection(metricKey: string) {
  return METRIC_DIRECTIONS.find((d) => d.metric === metricKey);
}
