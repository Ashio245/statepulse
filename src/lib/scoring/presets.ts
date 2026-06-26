/**
 * Preset scoring configurations for common ticket-selling strategies.
 */

import { Preset, ScoringWeights } from '@/lib/types/state';

export const PRESETS: Preset[] = [
  {
    id: 'premium-events',
    name: 'Best for Premium Events',
    description: 'Prioritizes high-income markets with strong discretionary spending. Population matters less than purchasing power.',
    weights: {
      population: 0.10,
      medianIncome: 0.30,
      unemploymentRate: 0.10,
      gdpGrowth: 0.15,
      discretionarySpend: 0.25,
      tourismIndex: 0.05,
      weatherPenalty: 0.05,
    } as ScoringWeights,
    filterWeatherSafe: false,
  },
  {
    id: 'mass-market',
    name: 'Best for Mass-Market Events',
    description: 'Maximizes addressable audience size. Population and tourism drive the score, with moderate income weighting.',
    weights: {
      population: 0.30,
      medianIncome: 0.10,
      unemploymentRate: 0.10,
      gdpGrowth: 0.15,
      discretionarySpend: 0.10,
      tourismIndex: 0.20,
      weatherPenalty: 0.05,
    } as ScoringWeights,
    filterWeatherSafe: false,
  },
  {
    id: 'cautious-expansion',
    name: 'Best for Cautious Expansion',
    description: 'Balanced approach emphasizing economic stability. Low unemployment and steady growth are weighted heavily.',
    weights: {
      population: 0.15,
      medianIncome: 0.15,
      unemploymentRate: 0.25,
      gdpGrowth: 0.20,
      discretionarySpend: 0.10,
      tourismIndex: 0.05,
      weatherPenalty: 0.10,
    } as ScoringWeights,
    filterWeatherSafe: false,
  },
  {
    id: 'weather-safe',
    name: 'Weather-Safe Markets',
    description: 'For near-term launches. Heavy weather penalty and filters to only show states with low weather risk.',
    weights: {
      population: 0.15,
      medianIncome: 0.15,
      unemploymentRate: 0.10,
      gdpGrowth: 0.15,
      discretionarySpend: 0.15,
      tourismIndex: 0.10,
      weatherPenalty: 0.20,
    } as ScoringWeights,
    filterWeatherSafe: true,
  },
];

export function getPresetById(id: string): Preset | undefined {
  return PRESETS.find((p) => p.id === id);
}
