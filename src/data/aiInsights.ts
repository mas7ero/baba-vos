import { AIRecommendation } from '../types/ai';

export const aiInsights: AIRecommendation[] = [
  {
    id: 'ai-001',
    type: 'QUEST_SUGGESTION',
    message: 'Prioritize Shadow Assault Training today to capitalize on your current strength streak.',
    reasoning: 'Your recent success rate with combat quests is 90% and XP gains are accelerating.',
    questId: 'quest-001',
    priority: 'HIGH',
    createdAt: new Date().toISOString()
  },
  {
    id: 'ai-002',
    type: 'TIMING_OPTIMIZATION',
    message: 'Schedule Mana Meditation during your evening focus window.',
    reasoning: 'You complete mind quests 30% faster between 19:00 and 22:00.',
    priority: 'MEDIUM',
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'ai-003',
    type: 'STAT_FOCUS',
    message: 'Increase luck through consistent quest streaks this week.',
    reasoning: 'Luck growth unlocks rare quest modifiers and boosts drop rates.',
    priority: 'LOW',
    createdAt: new Date(Date.now() - 7200000).toISOString()
  }
];
