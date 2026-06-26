import { Region } from '@/lib/types/state';

// ─── State Metadata ──────────────────────────────────────────────────

export interface StateMeta {
  name: string;
  abbreviation: string;
  slug: string;
  fips: string;
  region: Region;
  capital: string;
}

export const STATES: StateMeta[] = [
  { name: 'Alabama', abbreviation: 'AL', slug: 'alabama', fips: '01', region: 'Southeast', capital: 'Montgomery' },
  { name: 'Alaska', abbreviation: 'AK', slug: 'alaska', fips: '02', region: 'West', capital: 'Juneau' },
  { name: 'Arizona', abbreviation: 'AZ', slug: 'arizona', fips: '04', region: 'Southwest', capital: 'Phoenix' },
  { name: 'Arkansas', abbreviation: 'AR', slug: 'arkansas', fips: '05', region: 'Southeast', capital: 'Little Rock' },
  { name: 'California', abbreviation: 'CA', slug: 'california', fips: '06', region: 'West', capital: 'Sacramento' },
  { name: 'Colorado', abbreviation: 'CO', slug: 'colorado', fips: '08', region: 'West', capital: 'Denver' },
  { name: 'Connecticut', abbreviation: 'CT', slug: 'connecticut', fips: '09', region: 'Northeast', capital: 'Hartford' },
  { name: 'Delaware', abbreviation: 'DE', slug: 'delaware', fips: '10', region: 'Northeast', capital: 'Dover' },
  { name: 'Florida', abbreviation: 'FL', slug: 'florida', fips: '12', region: 'Southeast', capital: 'Tallahassee' },
  { name: 'Georgia', abbreviation: 'GA', slug: 'georgia', fips: '13', region: 'Southeast', capital: 'Atlanta' },
  { name: 'Hawaii', abbreviation: 'HI', slug: 'hawaii', fips: '15', region: 'West', capital: 'Honolulu' },
  { name: 'Idaho', abbreviation: 'ID', slug: 'idaho', fips: '16', region: 'West', capital: 'Boise' },
  { name: 'Illinois', abbreviation: 'IL', slug: 'illinois', fips: '17', region: 'Midwest', capital: 'Springfield' },
  { name: 'Indiana', abbreviation: 'IN', slug: 'indiana', fips: '18', region: 'Midwest', capital: 'Indianapolis' },
  { name: 'Iowa', abbreviation: 'IA', slug: 'iowa', fips: '19', region: 'Midwest', capital: 'Des Moines' },
  { name: 'Kansas', abbreviation: 'KS', slug: 'kansas', fips: '20', region: 'Midwest', capital: 'Topeka' },
  { name: 'Kentucky', abbreviation: 'KY', slug: 'kentucky', fips: '21', region: 'Southeast', capital: 'Frankfort' },
  { name: 'Louisiana', abbreviation: 'LA', slug: 'louisiana', fips: '22', region: 'Southeast', capital: 'Baton Rouge' },
  { name: 'Maine', abbreviation: 'ME', slug: 'maine', fips: '23', region: 'Northeast', capital: 'Augusta' },
  { name: 'Maryland', abbreviation: 'MD', slug: 'maryland', fips: '24', region: 'Northeast', capital: 'Annapolis' },
  { name: 'Massachusetts', abbreviation: 'MA', slug: 'massachusetts', fips: '25', region: 'Northeast', capital: 'Boston' },
  { name: 'Michigan', abbreviation: 'MI', slug: 'michigan', fips: '26', region: 'Midwest', capital: 'Lansing' },
  { name: 'Minnesota', abbreviation: 'MN', slug: 'minnesota', fips: '27', region: 'Midwest', capital: 'Saint Paul' },
  { name: 'Mississippi', abbreviation: 'MS', slug: 'mississippi', fips: '28', region: 'Southeast', capital: 'Jackson' },
  { name: 'Missouri', abbreviation: 'MO', slug: 'missouri', fips: '29', region: 'Midwest', capital: 'Jefferson City' },
  { name: 'Montana', abbreviation: 'MT', slug: 'montana', fips: '30', region: 'West', capital: 'Helena' },
  { name: 'Nebraska', abbreviation: 'NE', slug: 'nebraska', fips: '31', region: 'Midwest', capital: 'Lincoln' },
  { name: 'Nevada', abbreviation: 'NV', slug: 'nevada', fips: '32', region: 'West', capital: 'Carson City' },
  { name: 'New Hampshire', abbreviation: 'NH', slug: 'new-hampshire', fips: '33', region: 'Northeast', capital: 'Concord' },
  { name: 'New Jersey', abbreviation: 'NJ', slug: 'new-jersey', fips: '34', region: 'Northeast', capital: 'Trenton' },
  { name: 'New Mexico', abbreviation: 'NM', slug: 'new-mexico', fips: '35', region: 'Southwest', capital: 'Santa Fe' },
  { name: 'New York', abbreviation: 'NY', slug: 'new-york', fips: '36', region: 'Northeast', capital: 'Albany' },
  { name: 'North Carolina', abbreviation: 'NC', slug: 'north-carolina', fips: '37', region: 'Southeast', capital: 'Raleigh' },
  { name: 'North Dakota', abbreviation: 'ND', slug: 'north-dakota', fips: '38', region: 'Midwest', capital: 'Bismarck' },
  { name: 'Ohio', abbreviation: 'OH', slug: 'ohio', fips: '39', region: 'Midwest', capital: 'Columbus' },
  { name: 'Oklahoma', abbreviation: 'OK', slug: 'oklahoma', fips: '40', region: 'Southwest', capital: 'Oklahoma City' },
  { name: 'Oregon', abbreviation: 'OR', slug: 'oregon', fips: '41', region: 'West', capital: 'Salem' },
  { name: 'Pennsylvania', abbreviation: 'PA', slug: 'pennsylvania', fips: '42', region: 'Northeast', capital: 'Harrisburg' },
  { name: 'Rhode Island', abbreviation: 'RI', slug: 'rhode-island', fips: '44', region: 'Northeast', capital: 'Providence' },
  { name: 'South Carolina', abbreviation: 'SC', slug: 'south-carolina', fips: '45', region: 'Southeast', capital: 'Columbia' },
  { name: 'South Dakota', abbreviation: 'SD', slug: 'south-dakota', fips: '46', region: 'Midwest', capital: 'Pierre' },
  { name: 'Tennessee', abbreviation: 'TN', slug: 'tennessee', fips: '47', region: 'Southeast', capital: 'Nashville' },
  { name: 'Texas', abbreviation: 'TX', slug: 'texas', fips: '48', region: 'Southwest', capital: 'Austin' },
  { name: 'Utah', abbreviation: 'UT', slug: 'utah', fips: '49', region: 'West', capital: 'Salt Lake City' },
  { name: 'Vermont', abbreviation: 'VT', slug: 'vermont', fips: '50', region: 'Northeast', capital: 'Montpelier' },
  { name: 'Virginia', abbreviation: 'VA', slug: 'virginia', fips: '51', region: 'Southeast', capital: 'Richmond' },
  { name: 'Washington', abbreviation: 'WA', slug: 'washington', fips: '53', region: 'West', capital: 'Olympia' },
  { name: 'West Virginia', abbreviation: 'WV', slug: 'west-virginia', fips: '54', region: 'Southeast', capital: 'Charleston' },
  { name: 'Wisconsin', abbreviation: 'WI', slug: 'wisconsin', fips: '55', region: 'Midwest', capital: 'Madison' },
  { name: 'Wyoming', abbreviation: 'WY', slug: 'wyoming', fips: '56', region: 'West', capital: 'Cheyenne' },
];

export const REGIONS: Region[] = ['Northeast', 'Southeast', 'Midwest', 'Southwest', 'West'];

export function getStateBySlug(slug: string): StateMeta | undefined {
  return STATES.find(s => s.slug === slug);
}

export function getStateByAbbreviation(abbr: string): StateMeta | undefined {
  return STATES.find(s => s.abbreviation === abbr);
}

export function getStateByFips(fips: string): StateMeta | undefined {
  return STATES.find(s => s.fips === fips);
}

// ─── Color Scales ────────────────────────────────────────────────────

export const SCORE_COLORS = {
  excellent: 'hsl(168, 55%, 38%)',   // deep teal-green
  good: 'hsl(175, 45%, 48%)',        // teal
  moderate: 'hsl(45, 65%, 55%)',     // warm amber
  low: 'hsl(20, 60%, 55%)',          // orange
  poor: 'hsl(5, 55%, 50%)',          // coral-red
} as const;

export const WEATHER_COLORS = {
  clear: 'hsl(168, 40%, 45%)',
  watch: 'hsl(45, 70%, 50%)',
  warning: 'hsl(25, 75%, 50%)',
  severe: 'hsl(0, 65%, 48%)',
} as const;

export const REGION_COLORS: Record<Region, string> = {
  Northeast: 'hsl(210, 40%, 55%)',
  Southeast: 'hsl(150, 35%, 50%)',
  Midwest: 'hsl(35, 50%, 55%)',
  Southwest: 'hsl(15, 55%, 55%)',
  West: 'hsl(260, 35%, 55%)',
};

// ─── Score Tiers ─────────────────────────────────────────────────────

export function getScoreTier(score: number): 'excellent' | 'good' | 'moderate' | 'low' | 'poor' {
  if (score >= 80) return 'excellent';
  if (score >= 65) return 'good';
  if (score >= 50) return 'moderate';
  if (score >= 35) return 'low';
  return 'poor';
}

export function getScoreLabel(score: number): string {
  const tier = getScoreTier(score);
  const labels = {
    excellent: 'Strong Market',
    good: 'Good Market',
    moderate: 'Moderate Market',
    low: 'Below Average',
    poor: 'Weak Market',
  };
  return labels[tier];
}

export function getWeatherLabel(status: string): string {
  const labels: Record<string, string> = {
    clear: 'No major alerts',
    watch: 'Weather watch active',
    warning: 'Weather warning active',
    severe: 'Severe disruption',
  };
  return labels[status] || 'Unknown';
}

// ─── Formatting ──────────────────────────────────────────────────────

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatPopulation(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}K`;
  return value.toString();
}

export function formatGDP(billions: number): string {
  if (billions >= 1000) return `$${(billions / 1000).toFixed(2)}T`;
  return `$${billions.toFixed(0)}B`;
}
