import { HunterProfile } from '../types/hunter';
import { AIRecommendation } from '../types/ai';
import { Quest } from '../types/quest';
import { questTemplates } from '../data/questTemplates';

interface BehaviorMetrics {
  completionRate: number;
  preferredDifficulty: number;
  activeHours: number[];
}

export function analyzeBehavior(questsCompleted: number, questsAttempted: number, timestamps: number[]): BehaviorMetrics {
  const completionRate = questsAttempted === 0 ? 0 : questsCompleted / questsAttempted;
  const preferredDifficulty = Math.random();
  const activeHours = timestamps.map((stamp) => new Date(stamp).getHours());

  return { completionRate, preferredDifficulty, activeHours };
}

export function generateAIRecommendations(hunter: HunterProfile): AIRecommendation[] {
  const now = Date.now();
  const metrics = analyzeBehavior(25, 30, [now - 3600000, now - 7200000, now - 10800000]);

  return questTemplates.slice(0, 3).map((quest, index) => ({
    id: `ai-rec-${index}`,
    type: quest.category === 'BODY' ? 'QUEST_SUGGESTION' : 'STAT_FOCUS',
    message: `Recommended quest: ${quest.name}`,
    reasoning: `Completion rate ${(metrics.completionRate * 100).toFixed(0)}% with similar quests.`,
    questId: quest.id,
    priority: quest.difficulty === 'S' || quest.difficulty === 'A' ? 'HIGH' : 'MEDIUM',
    createdAt: new Date(now - index * 600000).toISOString()
  }));
}
