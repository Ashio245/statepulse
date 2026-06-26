import { NextResponse } from 'next/server';
import { fetchAllEconomicData } from '@/lib/data-sources/economics/adapters';

/**
 * GET /api/refresh/economics
 * Refreshes economic data from BLS, BEA, Census adapters.
 * Currently returns seed data. When live adapters are implemented,
 * this will fetch, normalize, and cache fresh economic data.
 * 
 * Designed to be called by Vercel Cron weekly (Monday 6 AM UTC).
 */
export async function GET() {
  try {
    const { data, lastUpdated } = await fetchAllEconomicData();

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      summary: {
        statesUpdated: data.length,
        dataSource: 'seed',
        lastSourceUpdate: lastUpdated,
      },
      // TODO: When live adapters are active, also write to cache
    });
  } catch (error) {
    console.error('Economics refresh failed:', error);
    return NextResponse.json(
      { success: false, error: 'Economics refresh failed' },
      { status: 500 }
    );
  }
}
