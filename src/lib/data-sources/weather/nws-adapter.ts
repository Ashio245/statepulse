/**
 * NWS Weather API Adapter
 *
 * Fetches active weather alerts from api.weather.gov for a given state.
 * No API key required. Must include User-Agent header.
 */

import { WeatherAlert } from '@/lib/types/state';
import { classifyEvent } from '@/lib/weather/risk-engine';

const NWS_BASE_URL = 'https://api.weather.gov';
const USER_AGENT = 'StatePulse/1.0 (ticket-market-intelligence; contact@statepulse.app)';

interface NWSAlertFeature {
  id: string;
  properties: {
    event: string;
    severity: string;
    urgency: string;
    certainty: string;
    headline: string;
    description: string;
    onset: string;
    expires: string;
    areaDesc: string;
    senderName: string;
  };
}

interface NWSAlertsResponse {
  features: NWSAlertFeature[];
}

/**
 * Fetch active alerts for a U.S. state from the NWS API.
 * @param stateCode Two-letter state abbreviation (e.g., "CA", "TX")
 */
export async function fetchNWSAlerts(stateCode: string): Promise<WeatherAlert[]> {
  try {
    const url = `${NWS_BASE_URL}/alerts/active?area=${stateCode}`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/geo+json',
      },
      next: { revalidate: 900 }, // 15-minute ISR cache
    });

    if (!response.ok) {
      console.warn(`NWS API returned ${response.status} for state ${stateCode}`);
      return [];
    }

    const data: NWSAlertsResponse = await response.json();

    return data.features.map((feature) => normalizeAlert(feature));
  } catch (error) {
    console.error(`Failed to fetch NWS alerts for ${stateCode}:`, error);
    return [];
  }
}

/**
 * Fetch active alerts for multiple states, with basic rate-limit protection.
 */
export async function fetchNWSAlertsForStates(
  stateCodes: string[]
): Promise<Record<string, WeatherAlert[]>> {
  const results: Record<string, WeatherAlert[]> = {};

  // Batch in groups of 10 with a small delay between batches
  const batchSize = 10;
  for (let i = 0; i < stateCodes.length; i += batchSize) {
    const batch = stateCodes.slice(i, i + batchSize);
    const promises = batch.map(async (code) => {
      const alerts = await fetchNWSAlerts(code);
      return { code, alerts };
    });

    const batchResults = await Promise.all(promises);
    for (const { code, alerts } of batchResults) {
      results[code] = alerts;
    }

    // Small delay between batches to respect rate limits
    if (i + batchSize < stateCodes.length) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  return results;
}

function normalizeAlert(feature: NWSAlertFeature): WeatherAlert {
  const props = feature.properties;
  return {
    id: feature.id,
    event: props.event,
    category: classifyEvent(props.event),
    severity: normalizeSeverity(props.severity),
    urgency: normalizeUrgency(props.urgency),
    certainty: normalizeCertainty(props.certainty),
    headline: props.headline || props.event,
    description: (props.description || '').slice(0, 500),
    onset: props.onset || '',
    expires: props.expires || '',
    affectedAreas: props.areaDesc ? props.areaDesc.split('; ') : [],
    source: props.senderName || 'National Weather Service',
  };
}

function normalizeSeverity(s: string): WeatherAlert['severity'] {
  const valid = ['Minor', 'Moderate', 'Severe', 'Extreme'];
  return valid.includes(s) ? (s as WeatherAlert['severity']) : 'Unknown';
}

function normalizeUrgency(u: string): WeatherAlert['urgency'] {
  const valid = ['Immediate', 'Expected', 'Future', 'Past'];
  return valid.includes(u) ? (u as WeatherAlert['urgency']) : 'Unknown';
}

function normalizeCertainty(c: string): WeatherAlert['certainty'] {
  const valid = ['Observed', 'Likely', 'Possible', 'Unlikely'];
  return valid.includes(c) ? (c as WeatherAlert['certainty']) : 'Unknown';
}
