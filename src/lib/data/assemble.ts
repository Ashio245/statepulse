/**
 * Data Assembly Layer
 *
 * Assembles complete StateRecord objects from economic data,
 * weather data, and scoring engine. This is the main entry
 * point for all components that need state data.
 */

import { StateRecord, ScoringWeights, WeatherRiskSummary } from '@/lib/types/state';
import { STATES } from '@/lib/utils/constants';
import { SEED_ECONOMIC_DATA, RawEconomicData, SEED_LAST_UPDATED } from '@/lib/data-sources/economics/seed-data';
import { SEED_WEATHER_ALERTS, SEED_WEATHER_LAST_CHECKED } from '@/lib/data-sources/weather/seed-alerts';
import { computeWeatherRisk } from '@/lib/weather/risk-engine';
import { computeScore, DEFAULT_WEIGHTS } from '@/lib/scoring/engine';

/**
 * Build all state records with scores, weather risk, and rankings.
 */
export function buildAllStateRecords(
  weights: ScoringWeights = DEFAULT_WEIGHTS,
  weatherPenaltyEnabled: boolean = true,
  useLiveWeather: boolean = false,
  liveWeatherData?: Record<string, WeatherRiskSummary>
): StateRecord[] {
  const economicMap = new Map<string, RawEconomicData>();
  for (const data of SEED_ECONOMIC_DATA) {
    economicMap.set(data.abbreviation, data);
  }

  // Build weather risk for each state
  const weatherMap = new Map<string, WeatherRiskSummary>();
  for (const state of STATES) {
    if (useLiveWeather && liveWeatherData && liveWeatherData[state.abbreviation]) {
      weatherMap.set(state.abbreviation, liveWeatherData[state.abbreviation]);
    } else {
      const seedAlerts = SEED_WEATHER_ALERTS[state.abbreviation] || [];
      weatherMap.set(state.abbreviation, computeWeatherRisk(seedAlerts));
    }
  }

  // Compute scores for all states
  const records: StateRecord[] = [];
  for (const state of STATES) {
    const econ = economicMap.get(state.abbreviation);
    if (!econ) continue;

    const weather = weatherMap.get(state.abbreviation)!;
    const breakdown = computeScore({
      economicData: econ,
      weatherRisk: weather,
      allEconomicData: SEED_ECONOMIC_DATA,
      weights,
      weatherPenaltyEnabled,
    });

    records.push({
      name: state.name,
      abbreviation: state.abbreviation,
      slug: state.slug,
      fips: state.fips,
      region: state.region,
      capital: state.capital,
      population: econ.population,
      medianHouseholdIncome: econ.medianHouseholdIncome,
      personalIncomePerCapita: econ.personalIncomePerCapita,
      unemploymentRate: econ.unemploymentRate,
      gdpBillions: econ.gdpBillions,
      gdpGrowthRate: econ.gdpGrowthRate,
      discretionarySpendIndex: econ.discretionarySpendIndex,
      tourismIndex: econ.tourismIndex,
      longTermMarketScore: breakdown.longTermScore,
      nearTermSellabilityScore: breakdown.nearTermScore,
      rank: 0, // Set after sorting
      previousRank: null,
      weatherRisk: weather,
      lastEconomicUpdate: SEED_LAST_UPDATED,
      lastWeatherUpdate: SEED_WEATHER_LAST_CHECKED,
      dataSourceMeta: {
        economicSource: 'Census / BLS / BEA (seed data)',
        economicPeriod: '2024–2025',
        weatherSource: 'NWS api.weather.gov (seed)',
      },
    });
  }

  // Sort by near-term score and assign ranks
  records.sort((a, b) => b.nearTermSellabilityScore - a.nearTermSellabilityScore);
  records.forEach((r, i) => {
    r.rank = i + 1;
  });

  return records;
}

/**
 * Get a single state record by slug.
 */
export function getStateRecordBySlug(
  slug: string,
  weights?: ScoringWeights,
  weatherPenaltyEnabled?: boolean
): StateRecord | undefined {
  const records = buildAllStateRecords(weights, weatherPenaltyEnabled);
  return records.find((r) => r.slug === slug);
}

/**
 * Get top N states by near-term score.
 */
export function getTopStates(
  n: number = 10,
  weights?: ScoringWeights,
  weatherPenaltyEnabled?: boolean
): StateRecord[] {
  return buildAllStateRecords(weights, weatherPenaltyEnabled).slice(0, n);
}

/**
 * Get states with active weather disruptions.
 */
export function getWeatherDisruptedStates(
  weights?: ScoringWeights,
  weatherPenaltyEnabled?: boolean
): StateRecord[] {
  return buildAllStateRecords(weights, weatherPenaltyEnabled).filter(
    (r) => r.weatherRisk.status !== 'clear'
  );
}
