/**
 * Seed weather alerts for demonstration.
 * These simulate a few states with active weather warnings
 * so the UI has data to show immediately.
 */

import { WeatherAlert } from '@/lib/types/state';

const now = new Date();
const inTwoHours = new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString();
const inSixHours = new Date(now.getTime() + 6 * 60 * 60 * 1000).toISOString();
const inTwelveHours = new Date(now.getTime() + 12 * 60 * 60 * 1000).toISOString();
const inTwoDays = new Date(now.getTime() + 48 * 60 * 60 * 1000).toISOString();

export const SEED_WEATHER_ALERTS: Record<string, WeatherAlert[]> = {
  FL: [
    {
      id: 'seed-fl-1',
      event: 'Hurricane Warning',
      category: 'hurricane',
      severity: 'Extreme',
      urgency: 'Immediate',
      certainty: 'Observed',
      headline: 'Hurricane Warning issued for coastal Florida',
      description: 'A Category 2 hurricane is expected to make landfall along the Gulf Coast within the next 24 hours. Significant wind damage, storm surge, and flooding are expected.',
      onset: now.toISOString(),
      expires: inTwoDays,
      affectedAreas: ['Miami-Dade County', 'Broward County', 'Palm Beach County', 'Lee County', 'Collier County'],
      source: 'NWS Miami',
    },
    {
      id: 'seed-fl-2',
      event: 'Storm Surge Warning',
      category: 'hurricane',
      severity: 'Extreme',
      urgency: 'Immediate',
      certainty: 'Likely',
      headline: 'Storm Surge Warning for southwest Florida coast',
      description: 'Storm surge of 4 to 7 feet expected along the southwest Florida coast.',
      onset: now.toISOString(),
      expires: inTwoDays,
      affectedAreas: ['Lee County', 'Collier County', 'Charlotte County'],
      source: 'NWS Tampa Bay',
    },
  ],
  TX: [
    {
      id: 'seed-tx-1',
      event: 'Severe Thunderstorm Warning',
      category: 'severe_thunderstorm',
      severity: 'Severe',
      urgency: 'Immediate',
      certainty: 'Observed',
      headline: 'Severe Thunderstorm Warning for North Texas',
      description: 'Severe thunderstorms capable of producing large hail and damaging winds are moving through the Dallas-Fort Worth metropolitan area.',
      onset: now.toISOString(),
      expires: inTwoHours,
      affectedAreas: ['Dallas County', 'Tarrant County', 'Collin County'],
      source: 'NWS Fort Worth',
    },
  ],
  LA: [
    {
      id: 'seed-la-1',
      event: 'Tropical Storm Watch',
      category: 'tropical_storm',
      severity: 'Moderate',
      urgency: 'Expected',
      certainty: 'Possible',
      headline: 'Tropical Storm Watch for Louisiana coast',
      description: 'Tropical storm conditions are possible within the next 48 hours along the Louisiana coastline.',
      onset: inSixHours,
      expires: inTwoDays,
      affectedAreas: ['Orleans Parish', 'Jefferson Parish', 'St. Bernard Parish', 'Plaquemines Parish'],
      source: 'NWS New Orleans',
    },
  ],
  OK: [
    {
      id: 'seed-ok-1',
      event: 'Tornado Watch',
      category: 'tornado',
      severity: 'Moderate',
      urgency: 'Expected',
      certainty: 'Possible',
      headline: 'Tornado Watch for central Oklahoma',
      description: 'Conditions are favorable for tornado development across central Oklahoma through this evening.',
      onset: now.toISOString(),
      expires: inSixHours,
      affectedAreas: ['Oklahoma County', 'Cleveland County', 'Canadian County'],
      source: 'NWS Norman',
    },
  ],
  MN: [
    {
      id: 'seed-mn-1',
      event: 'Winter Storm Warning',
      category: 'winter_storm',
      severity: 'Severe',
      urgency: 'Expected',
      certainty: 'Likely',
      headline: 'Winter Storm Warning for northern Minnesota',
      description: 'Heavy snow expected with accumulations of 8 to 14 inches. Travel will become very difficult.',
      onset: inSixHours,
      expires: inTwoDays,
      affectedAreas: ['St. Louis County', 'Lake County', 'Cook County'],
      source: 'NWS Duluth',
    },
  ],
  AZ: [
    {
      id: 'seed-az-1',
      event: 'Excessive Heat Warning',
      category: 'extreme_heat',
      severity: 'Moderate',
      urgency: 'Expected',
      certainty: 'Likely',
      headline: 'Excessive Heat Warning for Phoenix metro area',
      description: 'Dangerously hot conditions with temperatures up to 115°F expected. Outdoor events should be avoided during peak afternoon hours.',
      onset: now.toISOString(),
      expires: inTwelveHours,
      affectedAreas: ['Maricopa County', 'Pinal County'],
      source: 'NWS Phoenix',
    },
  ],
};

export const SEED_WEATHER_LAST_CHECKED = now.toISOString();
