// ─── Core State Record ───────────────────────────────────────────────

export interface StateRecord {
  name: string;
  abbreviation: string;
  slug: string;
  fips: string;
  region: Region;
  capital: string;

  // Economic indicators
  population: number;
  medianHouseholdIncome: number;
  personalIncomePerCapita: number;
  unemploymentRate: number;
  gdpBillions: number;
  gdpGrowthRate: number;
  discretionarySpendIndex: number;  // 0–200 index, 100 = national avg
  tourismIndex: number;             // 0–200 index, 100 = national avg

  // Scoring
  longTermMarketScore: number;      // 0–100
  nearTermSellabilityScore: number; // 0–100
  rank: number;
  previousRank: number | null;

  // Weather
  weatherRisk: WeatherRiskSummary;

  // Metadata
  lastEconomicUpdate: string;       // ISO timestamp
  lastWeatherUpdate: string;        // ISO timestamp
  dataSourceMeta: DataSourceMeta;
}

// ─── Regions ─────────────────────────────────────────────────────────

export type Region =
  | 'Northeast'
  | 'Southeast'
  | 'Midwest'
  | 'Southwest'
  | 'West';

// ─── Weather Types ───────────────────────────────────────────────────

export type WeatherSeverityLevel = 'clear' | 'watch' | 'warning' | 'severe';

export type WeatherCategory =
  | 'hurricane'
  | 'tropical_storm'
  | 'tornado'
  | 'severe_thunderstorm'
  | 'winter_storm'
  | 'ice_storm'
  | 'blizzard'
  | 'flood'
  | 'flash_flood'
  | 'extreme_heat'
  | 'extreme_cold'
  | 'other';

export interface WeatherAlert {
  id: string;
  event: string;
  category: WeatherCategory;
  severity: 'Minor' | 'Moderate' | 'Severe' | 'Extreme' | 'Unknown';
  urgency: 'Immediate' | 'Expected' | 'Future' | 'Past' | 'Unknown';
  certainty: 'Observed' | 'Likely' | 'Possible' | 'Unlikely' | 'Unknown';
  headline: string;
  description: string;
  onset: string;
  expires: string;
  affectedAreas: string[];
  source: string;
}

export interface WeatherRiskSummary {
  status: WeatherSeverityLevel;
  activeAlertCount: number;
  highestSeverityAlert: WeatherCategory | null;
  weatherDisruptionScore: number; // 0–100
  alerts: WeatherAlert[];
  recommendation: string;
  lastChecked: string;
}

// ─── Scoring Types ───────────────────────────────────────────────────

export interface ScoringWeights {
  population: number;           // 0–1
  medianIncome: number;         // 0–1
  unemploymentRate: number;     // 0–1
  gdpGrowth: number;            // 0–1
  discretionarySpend: number;   // 0–1
  tourismIndex: number;         // 0–1
  weatherPenalty: number;       // 0–1
}

export interface MetricDirection {
  metric: string;
  higherIsBetter: boolean;
  label: string;
  unit: string;
  description: string;
}

export interface ScoreComponent {
  metric: string;
  label: string;
  rawValue: number;
  normalizedValue: number;  // 0–100
  weight: number;
  contribution: number;     // weighted normalized value
  higherIsBetter: boolean;
}

export interface ScoreBreakdown {
  longTermScore: number;
  nearTermScore: number;
  components: ScoreComponent[];
  weatherPenaltyApplied: number;
  weatherPenaltyEnabled: boolean;
}

// ─── Presets ─────────────────────────────────────────────────────────

export interface Preset {
  id: string;
  name: string;
  description: string;
  weights: ScoringWeights;
  filterWeatherSafe: boolean;
}

// ─── Filters ─────────────────────────────────────────────────────────

export interface FilterConfig {
  regions: Region[];
  populationMin: number | null;
  populationMax: number | null;
  incomeMin: number | null;
  incomeMax: number | null;
  unemploymentMin: number | null;
  unemploymentMax: number | null;
  gdpGrowthMin: number | null;
  gdpGrowthMax: number | null;
  scoreMin: number | null;
  weatherRiskStatus: WeatherSeverityLevel[];
  weatherSafeOnly: boolean;
}

// ─── Data Source Metadata ────────────────────────────────────────────

export interface DataSourceMeta {
  economicSource: string;
  economicPeriod: string;
  weatherSource: string;
}

// ─── App State ───────────────────────────────────────────────────────

export interface AppSettings {
  weights: ScoringWeights;
  activePreset: string | null;
  weatherPenaltyEnabled: boolean;
  theme: 'light' | 'dark';
  filters: FilterConfig;
  compareStates: string[];  // abbreviation codes
}
