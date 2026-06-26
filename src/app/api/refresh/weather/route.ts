import { NextResponse } from 'next/server';
import { STATES } from '@/lib/utils/constants';
import { fetchNWSAlertsForStates } from '@/lib/data-sources/weather/nws-adapter';
import { computeWeatherRisk } from '@/lib/weather/risk-engine';

/**
 * GET /api/refresh/weather
 * Fetches live weather alerts from NWS API for all 50 states.
 * Designed to be called by Vercel Cron every 15 minutes.
 */
export async function GET() {
  try {
    const stateCodes = STATES.map(s => s.abbreviation);
    const alertsByState = await fetchNWSAlertsForStates(stateCodes);

    const results: Record<string, { alertCount: number; status: string }> = {};
    let totalAlerts = 0;

    for (const [code, alerts] of Object.entries(alertsByState)) {
      const risk = computeWeatherRisk(alerts);
      results[code] = {
        alertCount: alerts.length,
        status: risk.status,
      };
      totalAlerts += alerts.length;
    }

    const affectedCount = Object.values(results).filter(r => r.status !== 'clear').length;

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      summary: {
        totalAlerts,
        statesAffected: affectedCount,
        statesClear: 50 - affectedCount,
      },
      results,
    });
  } catch (error) {
    console.error('Weather refresh failed:', error);
    return NextResponse.json(
      { success: false, error: 'Weather refresh failed' },
      { status: 500 }
    );
  }
}
