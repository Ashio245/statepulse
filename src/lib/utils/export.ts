/**
 * Export utilities: CSV download and PDF print layout.
 */

import { StateRecord } from '@/lib/types/state';
import { formatCurrency, formatPercent, formatGDP } from '@/lib/utils/constants';

// ─── CSV Export ──────────────────────────────────────────────────────

export function generateCSV(states: StateRecord[], includeWeather: boolean = true): string {
  const headers = [
    'Rank',
    'State',
    'Abbreviation',
    'Region',
    'Near-Term Score',
    'Long-Term Score',
    'Population',
    'Median Income',
    'Unemployment Rate',
    'GDP (Billions)',
    'GDP Growth Rate',
    'Discretionary Spend Index',
    'Tourism Index',
  ];

  if (includeWeather) {
    headers.push(
      'Weather Status',
      'Active Alerts',
      'Weather Disruption Score',
      'Weather Recommendation'
    );
  }

  const rows = states.map((s) => {
    const row = [
      s.rank.toString(),
      `"${s.name}"`,
      s.abbreviation,
      s.region,
      s.nearTermSellabilityScore.toFixed(1),
      s.longTermMarketScore.toFixed(1),
      s.population.toString(),
      s.medianHouseholdIncome.toString(),
      s.unemploymentRate.toFixed(1),
      s.gdpBillions.toString(),
      s.gdpGrowthRate.toFixed(1),
      s.discretionarySpendIndex.toString(),
      s.tourismIndex.toString(),
    ];

    if (includeWeather) {
      row.push(
        s.weatherRisk.status,
        s.weatherRisk.activeAlertCount.toString(),
        s.weatherRisk.weatherDisruptionScore.toString(),
        `"${s.weatherRisk.recommendation}"`
      );
    }

    return row.join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function downloadCSV(states: StateRecord[], filename: string = 'statepulse-rankings.csv') {
  const csv = generateCSV(states);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

// ─── PDF Export ──────────────────────────────────────────────────────

export async function downloadPDF(
  states: StateRecord[],
  filename: string = 'statepulse-rankings.pdf'
) {
  // Dynamic import to keep bundle small
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');

  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  // Header
  doc.setFontSize(18);
  doc.setTextColor(30, 85, 92); // Deep teal
  doc.text('StatePulse — Ticket Market Rankings', 14, 20);

  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text(
    `Generated ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} · ${states.length} states`,
    14,
    27
  );

  // Table
  const tableData = states.map((s) => [
    s.rank.toString(),
    s.name,
    s.nearTermSellabilityScore.toFixed(1),
    s.longTermMarketScore.toFixed(1),
    formatPopulationShort(s.population),
    formatCurrency(s.medianHouseholdIncome),
    formatPercent(s.unemploymentRate),
    formatGDP(s.gdpBillions),
    s.weatherRisk.status.charAt(0).toUpperCase() + s.weatherRisk.status.slice(1),
  ]);

  autoTable(doc, {
    startY: 32,
    head: [['#', 'State', 'Near-Term', 'Long-Term', 'Pop.', 'Med. Income', 'Unemp.', 'GDP', 'Weather']],
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: [30, 85, 92],
      textColor: 255,
      fontSize: 8,
      fontStyle: 'bold',
    },
    bodyStyles: {
      fontSize: 7,
      textColor: 50,
    },
    alternateRowStyles: {
      fillColor: [245, 248, 249],
    },
    margin: { left: 14, right: 14 },
    styles: {
      cellPadding: 2,
      lineColor: [200, 210, 212],
      lineWidth: 0.2,
    },
  });

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `StatePulse · Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 7,
      { align: 'center' }
    );
  }

  doc.save(filename);
}

function formatPopulationShort(pop: number): string {
  if (pop >= 1_000_000) return `${(pop / 1_000_000).toFixed(1)}M`;
  if (pop >= 1_000) return `${(pop / 1_000).toFixed(0)}K`;
  return pop.toString();
}
