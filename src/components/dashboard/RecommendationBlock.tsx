import React from 'react';
import { StateRecord } from '@/lib/types/state';
import { getScoreTier } from '@/lib/utils/constants';
import styles from './RecommendationBlock.module.css';

interface RecommendationBlockProps {
  state: StateRecord;
}

export default function RecommendationBlock({ state }: RecommendationBlockProps) {
  const tier = getScoreTier(state.nearTermSellabilityScore);
  const hasWeatherRisk = state.weatherRisk.status !== 'clear';

  const recommendation = (() => {
    if (tier === 'excellent' && !hasWeatherRisk) {
      return {
        headline: 'Strong market — prioritize for ticket sales',
        body: `${state.name} presents excellent structural conditions for event ticket sales. High income, strong economic growth, and no active weather disruptions make this a top-tier market for both near-term launches and long-term expansion.`,
        signal: 'strong',
      };
    }
    if (tier === 'good' && !hasWeatherRisk) {
      return {
        headline: 'Good market — favorable conditions',
        body: `${state.name} shows solid economic fundamentals for ticket sales. Consider this market for upcoming campaigns with standard launch planning.`,
        signal: 'good',
      };
    }
    if (hasWeatherRisk && state.weatherRisk.status === 'severe') {
      return {
        headline: 'High opportunity, elevated near-term risk',
        body: `${state.name} has strong long-term fundamentals but is currently experiencing severe weather disruption. Avoid near-term launches. Re-evaluate when conditions stabilize.`,
        signal: 'caution',
      };
    }
    if (hasWeatherRisk) {
      return {
        headline: 'Proceed with caution — weather activity detected',
        body: `${state.name} shows ${tier === 'excellent' || tier === 'good' ? 'good' : 'moderate'} economic conditions but has active weather advisories. Monitor conditions before committing to event dates.`,
        signal: 'caution',
      };
    }
    if (tier === 'moderate') {
      return {
        headline: 'Moderate market — selective opportunities',
        body: `${state.name} presents average conditions for ticket sales. Best suited for niche events or cautious expansion. Consider pairing with stronger anchor markets.`,
        signal: 'moderate',
      };
    }
    return {
      headline: 'Below-average market — approach with strategy',
      body: `${state.name} faces headwinds from weaker economic indicators. Focus on highly targeted campaigns or regional events with strong local demand.`,
      signal: 'weak',
    };
  })();

  return (
    <div className={`${styles.block} ${styles[recommendation.signal]}`}>
      <div className={styles.signal}>
        {recommendation.signal === 'strong' && '●'}
        {recommendation.signal === 'good' && '●'}
        {recommendation.signal === 'caution' && '◐'}
        {recommendation.signal === 'moderate' && '◐'}
        {recommendation.signal === 'weak' && '○'}
      </div>
      <div className={styles.content}>
        <h4 className={styles.headline}>{recommendation.headline}</h4>
        <p className={styles.body}>{recommendation.body}</p>
      </div>
    </div>
  );
}
