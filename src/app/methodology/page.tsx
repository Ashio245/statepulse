import React from 'react';
import styles from './page.module.css';

export default function MethodologyPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Methodology</h1>
      <p className={styles.subtitle}>
        How StatePulse computes the Ticket Market Score — formula, sources, logic, and limitations.
      </p>

      {/* Scoring Formula */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Scoring Formula</h2>
        <div className={styles.formula}>
          <code>Ticket Market Score = Σ (Normalized Metric × Weight)</code>
        </div>
        <p className={styles.text}>
          Each state receives a composite score from 0 to 100 based on weighted, normalized economic metrics.
          All metrics are min-max normalized across the 50-state dataset so that the strongest state on each
          factor receives 100 and the weakest receives 0. Weights are then applied and the contributions summed.
        </p>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Factor</th>
              <th>Default Weight</th>
              <th>Direction</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Population</td><td>20%</td><td>↑ Higher is better</td><td>Census / BEA</td></tr>
            <tr><td>Median Household Income</td><td>20%</td><td>↑ Higher is better</td><td>Census ACS</td></tr>
            <tr><td>Unemployment Rate</td><td>15%</td><td>↓ Lower is better</td><td>BLS</td></tr>
            <tr><td>GDP Growth Rate</td><td>15%</td><td>↑ Higher is better</td><td>BEA</td></tr>
            <tr><td>Discretionary Spending Index</td><td>15%</td><td>↑ Higher is better</td><td>BEA / FRED</td></tr>
            <tr><td>Tourism Volume Index</td><td>10%</td><td>↑ Higher is better</td><td>Various</td></tr>
            <tr><td>Weather Penalty</td><td>5%</td><td>Penalty reduces score</td><td>NWS api.weather.gov</td></tr>
          </tbody>
        </table>
      </section>

      {/* Two Score Types */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Long-Term vs. Near-Term Scores</h2>
        <div className={styles.twoCol}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Long-Term Market Score</h3>
            <p className={styles.text}>
              Reflects structural economic opportunity for ticket sales — population size, income,
              economic growth, spending patterns. Weather is excluded. Use this when planning market
              expansion over months or years.
            </p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Near-Term Sellability Score</h3>
            <p className={styles.text}>
              Includes weather disruption penalty. If a state is under a hurricane warning or major
              storm system, this score drops. Use this for deciding whether to launch ticket sales
              in the next days or weeks.
            </p>
          </div>
        </div>
      </section>

      {/* Weather Penalty */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Weather Penalty Logic</h2>
        <p className={styles.text}>
          The weather disruption score (0–100) is computed from active NWS alerts using three factors:
        </p>
        <ul className={styles.list}>
          <li><strong>Alert severity</strong> — Extreme (1.0), Severe (0.8), Moderate (0.5), Minor (0.2)</li>
          <li><strong>Alert urgency</strong> — Immediate (1.0), Expected (0.7), Future (0.4), Past (0.1)</li>
          <li><strong>Category impact</strong> — Hurricane (1.0), Tornado (0.9), Blizzard (0.85), Flood (0.65), Heat (0.5)</li>
        </ul>
        <p className={styles.text}>
          The disruption score is: <code>severity × urgency × category impact × 100</code>.
          When multiple alerts exist, the highest single alert score is taken as the base, with a small
          additive penalty per additional alert (capped at 100).
        </p>
        <p className={styles.text}>
          The weather penalty reduces the near-term score by: <code>disruption score × weather weight</code>.
          Major storm alerts create a meaningful penalty but do not fully erase a state&#39;s long-term attractiveness.
        </p>
      </section>

      {/* Data Sources */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data Sources</h2>
        <table className={styles.table}>
          <thead>
            <tr><th>Data</th><th>Source</th><th>Update Frequency</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><td>Population, Median Income</td><td>U.S. Census Bureau ACS</td><td>Annual</td><td>Seed data (adapter ready)</td></tr>
            <tr><td>Unemployment Rate</td><td>Bureau of Labor Statistics</td><td>Monthly</td><td>Seed data (adapter ready)</td></tr>
            <tr><td>GDP, GDP Growth</td><td>Bureau of Economic Analysis</td><td>Quarterly</td><td>Seed data (adapter ready)</td></tr>
            <tr><td>Personal Income</td><td>BEA Regional</td><td>Quarterly</td><td>Seed data (adapter ready)</td></tr>
            <tr><td>Weather Alerts</td><td>NWS api.weather.gov</td><td>Real-time (15 min cache)</td><td>Live adapter implemented</td></tr>
          </tbody>
        </table>
      </section>

      {/* Refresh Cadence */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Update Frequency</h2>
        <ul className={styles.list}>
          <li><strong>Weather alerts:</strong> Every 15 minutes via ISR or on-demand API</li>
          <li><strong>Economic data:</strong> Weekly refresh checks for new releases from BLS, BEA, Census</li>
          <li><strong>Manual refresh:</strong> Available via Settings page or TopBar button</li>
          <li><strong>Scoring:</strong> Recomputed on each page load with current weights and data</li>
        </ul>
      </section>

      {/* Limitations */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Limitations & Caveats</h2>
        <ul className={styles.list}>
          <li>State-level aggregation masks significant regional variation within large states.</li>
          <li>The scoring model is a first-pass heuristic, not a predictive model with backtested accuracy.</li>
          <li>Weather alerts reflect the current moment — they change rapidly and may not persist.</li>
          <li>Discretionary spending and tourism indices are proxy indicators, not precise measurements.</li>
          <li>The model does not account for event-specific factors: genre, artist, venue capacity, competition.</li>
          <li>Historical trend data is not yet included — scores represent a snapshot, not a trajectory.</li>
          <li>Rankings may shift meaningfully when weights are adjusted; no single ranking is canonical.</li>
        </ul>
      </section>
    </div>
  );
}
