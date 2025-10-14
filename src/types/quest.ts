export type QuestCategory = 'BODY' | 'MIND';
export type QuestDifficulty = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

export interface StatRewards {
  strength?: number;
  agility?: number;
  intelligence?: number;
  vitality?: number;
  sense?: number;
  luck?: number;
}

export interface Quest {
  id: string;
  name: string;
  description: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  timeRequirement: number;
  experienceReward: number;
  statRewards: StatRewards;
  aiOptimized: boolean;
  successProbability?: number;
}
