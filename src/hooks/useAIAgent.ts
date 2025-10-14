import { useMemo } from 'react';
import { useAIContext } from '../contexts/AIContext';
import { useHunter } from '../contexts/HunterContext';
import { formatRelativeTime } from '../utils/dateUtils';

export function useAIAgent() {
  const { recommendations, isAnalyzing, refreshRecommendations } = useAIContext();
  const { profile } = useHunter();

  const enrichedRecommendations = useMemo(
    () =>
      recommendations.map((recommendation) => ({
        ...recommendation,
        relativeTime: formatRelativeTime(recommendation.createdAt)
      })),
    [recommendations]
  );

  return {
    recommendations: enrichedRecommendations,
    isAnalyzing,
    refreshRecommendations,
    profile
  };
}
