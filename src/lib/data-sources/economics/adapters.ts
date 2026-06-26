/**
 * Economic data adapter stubs.
 * Structured for future live integration with BLS, BEA, Census, and FRED APIs.
 * Currently returns seed data.
 */

import { SEED_ECONOMIC_DATA, RawEconomicData, SEED_LAST_UPDATED } from './seed-data';

// ─── BLS Unemployment ────────────────────────────────────────────────

/**
 * Fetch unemployment data from BLS API v2.
 * TODO: Implement live integration.
 * API: https://api.bls.gov/publicAPI/v2/timeseries/data/
 * Series IDs: LASST{FIPS}0000000000003 (state unemployment rate)
 * Rate limit: 25 queries per day without registration, 500 with API key.
 * Update frequency: Monthly (usually first Friday).
 */
export async function fetchBLSUnemployment(): Promise<Record<string, number>> {
  // Return seed data for now
  const result: Record<string, number> = {};
  for (const state of SEED_ECONOMIC_DATA) {
    result[state.abbreviation] = state.unemploymentRate;
  }
  return result;
}

// ─── BEA GDP ─────────────────────────────────────────────────────────

/**
 * Fetch state GDP data from BEA API.
 * TODO: Implement live integration.
 * API: https://apps.bea.gov/api/data
 * Dataset: Regional, Table: SQGDP2 (GDP by state, quarterly)
 * Requires free API key from BEA.
 * Update frequency: Quarterly.
 */
export async function fetchBEAGDP(): Promise<Record<string, { gdpBillions: number; gdpGrowthRate: number }>> {
  const result: Record<string, { gdpBillions: number; gdpGrowthRate: number }> = {};
  for (const state of SEED_ECONOMIC_DATA) {
    result[state.abbreviation] = {
      gdpBillions: state.gdpBillions,
      gdpGrowthRate: state.gdpGrowthRate,
    };
  }
  return result;
}

// ─── Census / BEA Income ─────────────────────────────────────────────

/**
 * Fetch state income and population data.
 * TODO: Implement live integration with Census API or BEA Regional data.
 * Census API: https://api.census.gov/data
 * Dataset: ACS 5-Year, variables B19013_001E (median income), B01001_001E (population)
 * Update frequency: Annual (ACS released each September).
 */
export async function fetchCensusIncome(): Promise<
  Record<string, { population: number; medianHouseholdIncome: number; personalIncomePerCapita: number }>
> {
  const result: Record<string, { population: number; medianHouseholdIncome: number; personalIncomePerCapita: number }> = {};
  for (const state of SEED_ECONOMIC_DATA) {
    result[state.abbreviation] = {
      population: state.population,
      medianHouseholdIncome: state.medianHouseholdIncome,
      personalIncomePerCapita: state.personalIncomePerCapita,
    };
  }
  return result;
}

// ─── Combined Fetch ──────────────────────────────────────────────────

/**
 * Fetch all economic data. Currently returns seed data.
 * When live adapters are implemented, this orchestrates all fetches
 * and merges results.
 */
export async function fetchAllEconomicData(): Promise<{
  data: RawEconomicData[];
  lastUpdated: string;
}> {
  // In production, this would:
  // 1. Check cache freshness
  // 2. Fetch from live APIs if stale
  // 3. Merge and normalize
  // 4. Write to cache
  // 5. Return fresh data
  return {
    data: SEED_ECONOMIC_DATA,
    lastUpdated: SEED_LAST_UPDATED,
  };
}
