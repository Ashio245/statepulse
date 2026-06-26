/**
 * Weather Risk Engine
 *
 * Maps NWS alert severity and event types into business-relevant
 * risk levels for ticket-selling decisions.
 */

import { WeatherAlert, WeatherCategory, WeatherRiskSummary, WeatherSeverityLevel } from '@/lib/types/state';

// ─── Event Classification ────────────────────────────────────────────

const EVENT_CATEGORY_MAP: Record<string, WeatherCategory> = {
  'Hurricane Warning': 'hurricane',
  'Hurricane Watch': 'hurricane',
  'Hurricane Force Wind Warning': 'hurricane',
  'Tropical Storm Warning': 'tropical_storm',
  'Tropical Storm Watch': 'tropical_storm',
  'Tornado Warning': 'tornado',
  'Tornado Watch': 'tornado',
  'Severe Thunderstorm Warning': 'severe_thunderstorm',
  'Severe Thunderstorm Watch': 'severe_thunderstorm',
  'Winter Storm Warning': 'winter_storm',
  'Winter Storm Watch': 'winter_storm',
  'Winter Weather Advisory': 'winter_storm',
  'Ice Storm Warning': 'ice_storm',
  'Blizzard Warning': 'blizzard',
  'Blizzard Watch': 'blizzard',
  'Flood Warning': 'flood',
  'Flood Watch': 'flood',
  'Flood Advisory': 'flood',
  'Flash Flood Warning': 'flash_flood',
  'Flash Flood Watch': 'flash_flood',
  'Excessive Heat Warning': 'extreme_heat',
  'Excessive Heat Watch': 'extreme_heat',
  'Heat Advisory': 'extreme_heat',
  'Extreme Cold Warning': 'extreme_cold',
  'Extreme Cold Watch': 'extreme_cold',
  'Wind Chill Warning': 'extreme_cold',
  'Wind Chill Watch': 'extreme_cold',
  'Wind Chill Advisory': 'extreme_cold',
};

export function classifyEvent(eventName: string): WeatherCategory {
  // Exact match first
  if (EVENT_CATEGORY_MAP[eventName]) return EVENT_CATEGORY_MAP[eventName];

  // Fuzzy keyword match
  const lower = eventName.toLowerCase();
  if (lower.includes('hurricane')) return 'hurricane';
  if (lower.includes('tropical')) return 'tropical_storm';
  if (lower.includes('tornado')) return 'tornado';
  if (lower.includes('thunderstorm')) return 'severe_thunderstorm';
  if (lower.includes('blizzard')) return 'blizzard';
  if (lower.includes('ice storm')) return 'ice_storm';
  if (lower.includes('winter') || lower.includes('snow')) return 'winter_storm';
  if (lower.includes('flash flood')) return 'flash_flood';
  if (lower.includes('flood')) return 'flood';
  if (lower.includes('heat') || lower.includes('hot')) return 'extreme_heat';
  if (lower.includes('cold') || lower.includes('freeze') || lower.includes('frost') || lower.includes('chill')) return 'extreme_cold';

  return 'other';
}

// ─── Severity Scoring ────────────────────────────────────────────────

const SEVERITY_WEIGHTS: Record<string, number> = {
  Extreme: 1.0,
  Severe: 0.8,
  Moderate: 0.5,
  Minor: 0.2,
  Unknown: 0.3,
};

const URGENCY_WEIGHTS: Record<string, number> = {
  Immediate: 1.0,
  Expected: 0.7,
  Future: 0.4,
  Past: 0.1,
  Unknown: 0.3,
};

const CATEGORY_IMPACT: Record<WeatherCategory, number> = {
  hurricane: 1.0,
  tropical_storm: 0.85,
  tornado: 0.9,
  blizzard: 0.85,
  ice_storm: 0.8,
  severe_thunderstorm: 0.6,
  winter_storm: 0.65,
  flash_flood: 0.75,
  flood: 0.65,
  extreme_heat: 0.5,
  extreme_cold: 0.55,
  other: 0.3,
};

/**
 * Compute the disruption score for a single alert (0–100).
 */
function alertDisruptionScore(alert: WeatherAlert): number {
  const severity = SEVERITY_WEIGHTS[alert.severity] || 0.3;
  const urgency = URGENCY_WEIGHTS[alert.urgency] || 0.3;
  const impact = CATEGORY_IMPACT[alert.category] || 0.3;

  return Math.round(severity * urgency * impact * 100);
}

// ─── Risk Summary ────────────────────────────────────────────────────

/**
 * Compute the overall weather risk summary for a state given its alerts.
 */
export function computeWeatherRisk(alerts: WeatherAlert[]): WeatherRiskSummary {
  if (alerts.length === 0) {
    return {
      status: 'clear',
      activeAlertCount: 0,
      highestSeverityAlert: null,
      weatherDisruptionScore: 0,
      alerts: [],
      recommendation: 'No major statewide alert — conditions are favorable for near-term ticket launches.',
      lastChecked: new Date().toISOString(),
    };
  }

  // Score each alert and take the max disruption
  const scoredAlerts = alerts.map((a) => ({
    alert: a,
    score: alertDisruptionScore(a),
  }));

  const maxScore = Math.max(...scoredAlerts.map((s) => s.score));
  // Aggregate: max single alert score + small bonus per additional alert (cap at 100)
  const aggregateScore = Math.min(100, maxScore + (alerts.length - 1) * 3);

  const highestAlert = scoredAlerts.sort((a, b) => b.score - a.score)[0];

  const status = deriveStatus(aggregateScore);
  const recommendation = deriveRecommendation(status, highestAlert.alert.category, alerts.length);

  return {
    status,
    activeAlertCount: alerts.length,
    highestSeverityAlert: highestAlert.alert.category,
    weatherDisruptionScore: aggregateScore,
    alerts,
    recommendation,
    lastChecked: new Date().toISOString(),
  };
}

function deriveStatus(score: number): WeatherSeverityLevel {
  if (score >= 70) return 'severe';
  if (score >= 40) return 'warning';
  if (score >= 15) return 'watch';
  return 'clear';
}

function deriveRecommendation(
  status: WeatherSeverityLevel,
  category: WeatherCategory | null,
  alertCount: number
): string {
  const categoryLabel = category ? formatCategory(category) : '';

  switch (status) {
    case 'severe':
      return `Avoid near-term launch — ${categoryLabel} creating significant disruption risk across the state. ${alertCount} active alert${alertCount > 1 ? 's' : ''}.`;
    case 'warning':
      return `Proceed with caution — ${categoryLabel} activity detected. Monitor conditions before committing to event dates. ${alertCount} active alert${alertCount > 1 ? 's' : ''}.`;
    case 'watch':
      return `Low-level weather activity detected — ${categoryLabel}. Minimal risk to event operations but worth monitoring.`;
    default:
      return 'No major statewide alert — conditions are favorable for near-term ticket launches.';
  }
}

export function formatCategory(category: WeatherCategory): string {
  const labels: Record<WeatherCategory, string> = {
    hurricane: 'Hurricane',
    tropical_storm: 'Tropical storm',
    tornado: 'Tornado',
    severe_thunderstorm: 'Severe thunderstorm',
    winter_storm: 'Winter storm',
    ice_storm: 'Ice storm',
    blizzard: 'Blizzard',
    flood: 'Flood',
    flash_flood: 'Flash flood',
    extreme_heat: 'Extreme heat',
    extreme_cold: 'Extreme cold',
    other: 'Weather',
  };
  return labels[category] || 'Weather';
}
