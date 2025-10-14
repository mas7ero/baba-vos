export type AIRecommendationType = 'QUEST_SUGGESTION' | 'TIMING_OPTIMIZATION' | 'STAT_FOCUS';
export type AIRecommendationPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface AIRecommendation {
  id: string;
  type: AIRecommendationType;
  message: string;
  reasoning: string;
  questId?: string;
  priority: AIRecommendationPriority;
  createdAt: string;
}
